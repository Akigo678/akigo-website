"use client";

import { useRef } from "react";
import { ArrowRight, CarFront, Smartphone, X } from "lucide-react";

const apps = [
  {
    label: "AkiGO Rider",
    description: "Book rides and get moving.",
    href: "https://apps.apple.com/us/app/akigo/id6802560351",
    Icon: CarFront,
  },
  {
    label: "AkiGO Driver",
    description: "Drive and manage your trips.",
    href: "https://apps.apple.com/us/app/akigo-driver/id6802773874",
    Icon: Smartphone,
  },
];

export function DownloadAppChooser({
  className,
  label = "Download AkiGO",
}: {
  className: string;
  label?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" className={className} onClick={() => dialogRef.current?.showModal()}>
        {label} <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Choose your AkiGO app"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-[440px] rounded-[1.75rem] border border-[#96ed08]/30 bg-[#0b1009] p-5 text-white shadow-2xl backdrop:bg-black/80 sm:p-7"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#96ed08]">Download AkiGO</p>
            <h2 className="mt-2 text-2xl font-extrabold">Which app do you need?</h2>
            <p className="mt-2 text-sm text-white/65">Choose your app to open its App Store page.</p>
          </div>
          <button type="button" aria-label="Close download options" onClick={() => dialogRef.current?.close()} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white hover:bg-white/10">
            <X size={20} />
          </button>
        </div>
        <div className="mt-6 grid gap-3">
          {apps.map(({ label: appLabel, description, href, Icon }) => (
            <a
              key={appLabel}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => dialogRef.current?.close()}
              className="flex min-h-20 items-center gap-4 rounded-2xl border border-white/15 bg-white/[.05] p-4 transition hover:border-[#96ed08] hover:bg-[#96ed08]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#96ed08]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#96ed08] text-black"><Icon size={24} /></span>
              <span className="min-w-0 flex-1"><span className="block font-extrabold">{appLabel}</span><span className="mt-1 block text-sm text-white/60">{description}</span></span>
              <ArrowRight size={19} className="shrink-0 text-[#96ed08]" />
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
