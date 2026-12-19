import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { applicationFormSettings } from "@/lib/careers-application-form";
import { loadJobs } from "../../open-positions";
import ApplicationForm from "./application-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Apply for a role | AkiGO Careers", robots: { index: false, follow: true } };

export default async function CareerApplicationPage({ params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const preview = jobId === "preview" && process.env.NODE_ENV === "development";
  if (!preview && !/^[A-Za-z0-9]{20}$/.test(jobId)) notFound();
  const jobs = preview ? null : await loadJobs();
  const job = preview ? {
    title: "Business Development Manager", type: "Contract",
    location: "Orlando, FL", workMode: "Hybrid", applyHref: "/careers#open-positions",
  } : jobs?.find(row => row.id === jobId);
  if (jobs && !job) notFound();
  const settings = applicationFormSettings();

  return (
    <main className="min-h-[65vh] bg-[#080a07] py-12 text-white sm:py-20">
      <div className="site-container">
        <div className="mx-auto max-w-xl">
          <a href="/careers#open-positions" className="inline-flex min-h-11 items-center text-sm font-semibold text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#96ed08]">
            ← Back to open positions
          </a>
          {!job ? <h1 className="mt-5 text-2xl font-bold">Job details are temporarily unavailable.</h1> : (
            <>
              <p className="mt-5 text-sm font-semibold text-[#96ed08]">Apply for this role</p>
              <h1 className="mt-2 break-words text-3xl font-extrabold tracking-tight sm:text-4xl">{job.title}</h1>
              <p className="mt-2 text-white/70">{[job.type, job.location, job.workMode].join(" · ")}</p>
              {settings.linkToForm ? <ApplicationForm jobId={jobId} endpoint={settings.endpoint} siteKey={settings.siteKey} /> : (
                <a href={job.applyHref} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#96ed08] px-5 font-bold text-black">Apply using the listed contact</a>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
