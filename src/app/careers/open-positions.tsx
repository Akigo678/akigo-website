import { applicationFormSettings } from "@/lib/careers-application-form";

type Listing = {
  id: string;
  title: string;
  type: string;
  location: string;
  workMode: string;
  description: string;
  pay: string;
  applyHref: string;
};

const feedPath = "/api/careers/openings";
const studio = "https://akigo-website-admin--akigo-9ad3b.us-east4.hosted.app";

function validJob(value: unknown): value is Listing {
  if (!value || typeof value !== "object") return false;
  const job = value as Record<string, unknown>;
  const lengths = { id: 20, title: 120, type: 30, location: 120, workMode: 30, description: 4500, pay: 160, applyHref: 1000 };
  for (const [key, max] of Object.entries(lengths)) {
    if (typeof job[key] !== "string" || job[key].length > max || (key !== "pay" && !job[key].trim())) return false;
  }
  if (!/^[A-Za-z0-9]{20}$/.test(String(job.id))) return false;
  const href = String(job.applyHref);
  if (/^mailto:[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}\?subject=/i.test(href)) {
    return href === href.split("?")[0] + "?subject=" + encodeURIComponent("AkiGO application: " + String(job.title));
  }
  try {
    const url = new URL(href);
    return /^https:\/\//i.test(href) && !/[\s\x00-\x1f\x7f]/u.test(href) &&
      url.protocol === "https:" && !url.username && !url.password && url.hostname.includes(".");
  } catch { return false; }
}

export async function loadJobs(): Promise<Listing[] | null> {
  const origin = process.env.NODE_ENV === "development" ? "http://127.0.0.1:3005" : studio;
  try {
    const response = await fetch(origin + feedPath, {
      cache: "no-store", signal: AbortSignal.timeout(2500), redirect: "error",
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("jobs" in data) || !Array.isArray(data.jobs)) return null;
    return data.jobs.slice(0, 100).filter(validJob);
  } catch { return null; }
}

export default async function AkiGoOpenPositions() {
  const jobs = await loadJobs();
  return (
    <section id="open-positions" aria-labelledby="open-positions-heading" className="scroll-mt-28 border-t border-white/10 py-16 sm:py-20">
      <div className="site-container">
        <h2 id="open-positions-heading" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Open positions</h2>
        {jobs === null ? (
          <p className="mt-4 text-white/70">Job listings are temporarily unavailable. Please check back.</p>
        ) : jobs.length === 0 ? (
          <p className="mt-4 text-white/70">There are no open positions posted right now.</p>
        ) : (
          <div className="mt-7 grid max-w-xl items-start gap-4 lg:max-w-[73rem] lg:grid-cols-2">
            {jobs.map(job => (
              <article key={job.id} aria-labelledby={`opening-${job.id}`}
                className="min-w-0 rounded-xl border border-white/15 bg-white/[0.045] px-3.5 py-3 sm:px-4">
                <div className="grid min-w-0 gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-3">
                  <div className="min-w-0">
                    <h3 id={`opening-${job.id}`} className="break-words text-lg font-bold leading-snug text-white sm:text-xl">{job.title}</h3>
                    <p className="mt-1 break-words text-sm leading-snug text-white/75">{[job.type, job.location, job.workMode].join(" · ")}</p>
                    {job.pay && <p className="mt-1 break-words text-sm leading-relaxed text-white/75">{job.pay}</p>}
                  </div>
                  <a className="inline-flex min-h-11 items-center justify-center justify-self-end whitespace-nowrap rounded-full bg-[#96ed08] px-4 py-2 font-bold text-black hover:bg-[#b4ff46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]"
                    href={applicationFormSettings().linkToForm ? "/careers/apply/" + job.id : job.applyHref} aria-label={"Apply now: " + job.title}>Apply now</a>
                </div>
                <details className="group mt-0.5">
                  <summary className="w-fit cursor-pointer rounded text-sm font-semibold leading-[2.75rem] text-white/85 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96ed08]">
                    <span className="group-open:hidden">View job details</span>
                    <span className="hidden group-open:inline">Hide job details</span>
                  </summary>
                  <p className="mt-1 max-w-prose whitespace-pre-wrap break-words border-t border-white/10 pt-4 text-sm leading-relaxed text-white/80">{job.description}</p>
                </details>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
