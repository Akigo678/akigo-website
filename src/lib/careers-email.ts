import { createTransport } from "nodemailer";

export const CAREERS_INBOX = "akigo678@gmail.com";
export const PDF_LIMIT = 5 * 1024 * 1024;
const BODY_LIMIT = PDF_LIMIT + 32 * 1024;
const MAILBOX = /^(?=.{3,254}$)[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const ACTION = "careers_apply";
const ID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const origins = new Set(["https://akigo.org", "https://www.akigo.org"]);

export class ApplicationError extends Error {
  constructor(message: string, readonly status = 400) { super(message); }
}

export function applicationEmailSettings() {
  const siteKey = process.env.CAREERS_TURNSTILE_SITE_KEY?.trim() ?? "";
  const secret = process.env.CAREERS_TURNSTILE_SECRET?.trim() ?? "";
  const sender = process.env.CAREERS_GMAIL_SENDER?.trim().toLowerCase() || CAREERS_INBOX;
  const appPassword = (process.env.CAREERS_GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");
  const enabled = process.env.NODE_ENV === "production" && process.env.CAREERS_FORM_ENABLED === "true" &&
    /^[A-Za-z0-9_-]{10,100}$/.test(siteKey) && !!secret &&
    /^[a-z0-9][a-z0-9.]{0,62}@gmail\.com$/.test(sender) && /^[a-z]{16}$/.test(appPassword);
  return { siteKey, secret, sender, appPassword, enabled };
}

export function allowedApplicationOrigin(origin: string) {
  return origins.has(origin);
}

async function boundedForm(request: Request): Promise<FormData> {
  const type = request.headers.get("content-type") ?? "";
  if (!/^multipart\/form-data\s*;/i.test(type)) throw new ApplicationError("Use the application form.", 415);
  const size = request.headers.get("content-length");
  if (size && (!/^\d+$/.test(size) || Number(size) > BODY_LIMIT)) throw new ApplicationError("Choose a PDF, 5 MB or smaller.", 413);
  const reader = request.body?.getReader();
  if (!reader) throw new ApplicationError("The form was empty.");
  const chunks: Uint8Array[] = [];
  let seen = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      seen += value.length;
      if (seen > BODY_LIMIT) {
        void reader.cancel().catch(() => {});
        throw new ApplicationError("Choose a PDF, 5 MB or smaller.", 413);
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const buffer = new Uint8Array(seen);
  let offset = 0;
  for (const chunk of chunks) { buffer.set(chunk, offset); offset += chunk.length; }
  try { return await new Response(buffer, { headers: { "Content-Type": type } }).formData(); }
  catch { throw new ApplicationError("We couldn’t read the upload. Choose your file and try again."); }
}

function text(form: FormData, name: string, cap: number) {
  const values = form.getAll(name);
  if (values.length !== 1 || typeof values[0] !== "string") throw new ApplicationError("Complete the required fields.");
  const value = values[0].trim();
  if (!value || value.length > cap || /[\r\n\0]/.test(value)) throw new ApplicationError("Check the required fields.");
  return value;
}

export async function readApplication(request: Request) {
  const form = await boundedForm(request);
  const name = text(form, "name", 120);
  const email = text(form, "email", 254);
  const roleId = text(form, "jobId", 20);
  const submissionId = text(form, "submissionId", 36);
  const token = text(form, "verification", 2048);
  if (!MAILBOX.test(email)) throw new ApplicationError("Enter a valid email address.");
  if (!/^[A-Za-z0-9]{20}$/.test(roleId) || !ID.test(submissionId)) throw new ApplicationError("Reopen the job and try again.");
  const files = form.getAll("resume");
  const file = files[0];
  if (files.length !== 1 || typeof file === "string" || !file ||
      !file.name.toLowerCase().endsWith(".pdf") || (file.type !== "application/pdf" && file.type !== "") ||
      !file.size || file.size > PDF_LIMIT) throw new ApplicationError("Choose one PDF résumé, 5 MB or smaller.");
  const pdf = Buffer.from(await file.arrayBuffer());
  if (!/^%PDF-[12]\.\d/.test(pdf.subarray(0, 8).toString("ascii")) ||
      !/%%EOF[\s\0]*$/.test(pdf.subarray(-128).toString("ascii"))) {
    throw new ApplicationError("That file does not look like a PDF résumé.");
  }
  return { name, email, roleId, submissionId, token, pdf };
}

export async function verifyApplicant(token: string, origin: string, secret: string) {
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(4500), redirect: "error", cache: "no-store",
  });
  if (!response.ok) throw Error("Verification unavailable");
  const data = await response.json();
  return data?.success === true && data.action === ACTION && data.hostname === new URL(origin).hostname;
}

export async function emailApplication(
  settings: ReturnType<typeof applicationEmailSettings>,
  data: Awaited<ReturnType<typeof readApplication>>,
  roleTitle: string,
) {
  const title = roleTitle.replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 120);
  const mail = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    tls: { rejectUnauthorized: true, minVersion: "TLSv1.2" },
    auth: { user: settings.sender, pass: settings.appPassword },
    disableFileAccess: true,
    disableUrlAccess: true,
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 12_000,
    dnsTimeout: 5_000,
    logger: false,
    debug: false,
  });
  const receipt = await mail.sendMail({
    from: { name: "AkiGO Careers", address: settings.sender },
    to: CAREERS_INBOX,
    // Envelope addresses cannot come from applicant input.
    envelope: { from: settings.sender, to: [CAREERS_INBOX] },
    // Useful when investigating retries. SMTP does not guarantee deduplication.
    messageId: `<careers.${data.submissionId}@akigo.org>`,
    subject: "AkiGO Careers application: " + title,
    text: `Role: ${title}\nName: ${data.name}\nEmail: ${data.email}\n\nRésumé is attached as a PDF.`,
    attachments: [{ filename: "resume.pdf", content: data.pdf, contentType: "application/pdf" }],
  });
  if (!receipt.accepted.includes(CAREERS_INBOX)) throw Error("Gmail did not accept the application");
}
