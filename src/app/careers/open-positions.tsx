import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Laptop, MapPin } from "lucide-react";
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
    <section id="open-positions" aria-labelledby="open-positions-heading" className="ak-jobs ak-band">
      <div className="site-container">
        <div className="ak-jobs-head">
          <h2 id="open-positions-heading">Open positions</h2>
          {jobs && jobs.length > 0 && <span className="ak-count">{jobs.length} {jobs.length === 1 ? "role" : "roles"}</span>}
        </div>
        {jobs === null ? (
          <p className="ak-empty">Job listings are temporarily unavailable. Please check back.</p>
        ) : jobs.length === 0 ? (
          <p className="ak-empty">There are no open positions posted right now. <a href="#career-interest">Share your interest in future opportunities</a></p>
        ) : (
          <div className="ak-job-list">
            {jobs.map((job) => (
              <article className="ak-role" key={job.id}>
                <div className="ak-role-info">
                  <h3>{job.title}</h3>
                  <ul className="ak-meta">
                    <li><BriefcaseBusiness size={16} aria-hidden="true" />{job.type}</li>
                    <li><MapPin size={16} aria-hidden="true" />{job.location}</li>
                    <li><Laptop size={16} aria-hidden="true" />{job.workMode}</li>
                  </ul>
                  {job.pay && <p className="ak-pay">{job.pay}</p>}
                </div>
                <a className="ak-cta" href={applicationFormSettings().linkToForm ? "/careers/apply/" + job.id : job.applyHref} aria-label={"Apply now for " + job.title}>
                  Apply now <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <details>
                  <summary><span>View job details</span><span>Hide job details</span><ChevronDown size={17} aria-hidden="true" /></summary>
                  <p>{job.description}</p>
                </details>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
