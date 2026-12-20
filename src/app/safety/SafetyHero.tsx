import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "Emergency guidance",
    description: "See what to do if you need urgent help during a trip.",
    image: "/images/safety/akigo-emergency.webp",
    crop: "object-[57%_40%] max-[375px]:object-[68%_40%]",
    href: "/safety-center#emergency-guidance",
  },
  {
    title: "Share your trip",
    description: "When sharing is available, let someone you trust follow your trip.",
    image: "/images/safety/akigo-sharing.webp",
    crop: "object-[62%_40%]",
    href: "/safety-center#journey-sharing",
  },
  {
    title: "Report a concern",
    description: "Tell us about a non-emergency safety issue with a ride or delivery.",
    image: "/images/safety/akigo-report.webp",
    crop: "object-[45%_40%]",
    href: "#safety-concern",
  },
  {
    title: "Get support",
    description: "Ask AkiGO for help with a ride, delivery, or account.",
    image: "/images/safety/akigo-support.webp",
    crop: "object-[65%_40%]",
    href: "/help#support-request",
  },
];

export function SafetyHero() {
  return (
    <section aria-labelledby="akigo-safety-heading" className="border-b border-white/10 bg-[#050705] pt-[88px]">
      <div className="relative mx-auto max-w-[1920px] overflow-hidden">
        <div className="relative aspect-[1.8] md:absolute md:inset-y-0 md:right-0 md:w-[58%] md:aspect-auto lg:w-[61%] lg:max-w-[1080px]">
          <Image
            src="/images/safety/akigo-passenger.webp"
            alt="A passenger wearing a seat belt checks her phone in the back seat."
            width={1536}
            height={1024}
            priority
            unoptimized
            className="absolute inset-0 size-full object-cover object-[center_10%] md:object-[55%_14%]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#050705,transparent_28%)] md:bg-[linear-gradient(90deg,#050705_0%,rgba(5,7,5,.9)_7%,rgba(5,7,5,.46)_20%,transparent_38%)]" />
        </div>
        <div className="site-container relative md:flex md:min-h-[454px] md:items-center lg:min-h-[clamp(480px,37vw,650px)]">
          <div className="px-1 pb-8 pt-3 sm:pb-10 md:w-[48%] md:px-0 md:py-10 lg:w-[46%]">
            <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#96ed08]">
              <ShieldCheck size={21} aria-hidden="true" /> Safety first
            </p>
            <h1 id="akigo-safety-heading" className="font-display mt-4 text-[clamp(2.65rem,12.5vw,4.25rem)] font-extrabold leading-[1.03] tracking-[-0.055em] text-white md:text-[clamp(3rem,5.5vw,5.25rem)]">
              Your journey. <span className="block text-[#96ed08]">Our priority.</span>
            </h1>
            <p className="mt-5 max-w-[29rem] text-base leading-relaxed text-white/80 xl:text-lg xl:leading-relaxed">
              Learn how to share your trip, get help with a delivery, or report a safety concern.
            </p>
            <p className="mt-5 flex max-w-[29rem] items-start gap-2.5 text-sm leading-6 text-white/85">
              <PhoneCall size={17} className="mt-0.5 shrink-0 text-[#96ed08]" aria-hidden="true" />
              <span className="text-balance"><strong className="text-white">In an emergency,</strong> contact local emergency services.</span>
            </p>
            <div className="mt-6 flex flex-col gap-3 min-[390px]:flex-row min-[390px]:flex-wrap lg:mt-8">
              <a href="#safety-concern" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#96ed08] px-4 py-3 text-sm font-extrabold text-black hover:bg-[#b3ff40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:min-h-14 lg:px-6 lg:text-base">
                Report a concern <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href="#safety-pillars" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/60 px-4 py-3 text-sm font-bold text-white hover:border-[#96ed08] hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] lg:min-h-14 lg:px-6 lg:text-base">
                Safety at AkiGO <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav aria-label="Safety resources" className="border-t border-white/10 bg-[#070807]">
        <div className="site-container grid gap-4 py-7 sm:grid-cols-2 sm:py-8 lg:grid-cols-4 xl:gap-5">
          {features.map(({ title, description, image, crop, href }) => (
            <Link
              key={title}
              href={href}
              className="group grid grid-cols-[31%_1fr] overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0e100e] transition-colors hover:border-[#96ed08]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:block"
            >
              <div className="relative min-h-[110px] overflow-hidden sm:aspect-[1.88]">
                <Image
                  src={image}
                  alt=""
                  width={720}
                  height={480}
                  unoptimized
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover ${crop} sm:object-[center_40%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]`}
                />
              </div>
              <div className="self-center p-4 xl:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold leading-tight tracking-[-0.025em] text-white xl:text-lg">{title}</h2>
                  <ArrowRight size={18} className="shrink-0 text-[#96ed08]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-[1.5] text-white/75">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}
