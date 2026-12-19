import { NextResponse } from "next/server";
import { allowedApplicationOrigin, ApplicationError, applicationEmailSettings, emailApplication, readApplication, verifyApplicant } from "@/lib/careers-email";
import { loadJobs } from "../../../careers/open-positions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const reply = (body: object, status: number) => NextResponse.json(body, {
  status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
});

export async function POST(request: Request) {
  const origin = request.headers.get("origin") ?? "";
  if (!allowedApplicationOrigin(origin)) return reply({ error: "Open the form on AkiGO Careers." }, 403);
  const settings = applicationEmailSettings();
  if (!settings.enabled) return reply({ error: "Online applications are temporarily unavailable." }, 503);
  try {
    const application = await readApplication(request);
    if (!await verifyApplicant(application.token, origin, settings.secret)) {
      return reply({ error: "Complete the verification again and resubmit." }, 400);
    }
    const jobs = await loadJobs();
    if (jobs === null) return reply({ error: "We couldn’t verify this job right now. Please try again." }, 503);
    const job = jobs.find(row => row.id === application.roleId);
    if (!job) return reply({ error: "This position is no longer accepting applications." }, 410);
    await emailApplication(settings, application, job.title);
    return reply({ accepted: true }, 202);
  } catch (error) {
    if (error instanceof ApplicationError) return reply({ error: error.message }, error.status);
    // Never include applicant data, PDF contents, or provider responses in logs or error messages.
    return reply({ error: "We couldn’t confirm that your application was sent. Please try again." }, 503);
  }
}
