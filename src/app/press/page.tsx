import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Building2, CarFront, Mail, MapPinned } from "lucide-react";
import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";
import { pressMaterials } from "@/lib/press-resources";

const PRESS_EMAIL = "akigo678@gmail.com";
const pressForm = "/contact?inquiry=media#contact-form";
const facts = [
  { label: "Company name", value: "AkiGO Technologies LLC", icon: Building2 },
  { label: "Primary market focus", value: "Orlando, Florida", icon: MapPinned },
  { label: "Platform focus", value: "Rides and local delivery", icon: CarFront },
];

const eyebrow = "flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.16em] text-[#96ed08]";
const sectionTitle = "font-display mt-3 text-balance text-[2rem] leading-[1.07] font-extrabold tracking-[-.045em] text-white sm:text-[2.625rem] lg:text-[2.875rem]";
const focus = " focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]";
const motion = " motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export default function PressPage() {
  return (
    <MarketingLayout>
      <div className="bg-[#050505] text-white">
        <section aria-labelledby="press-title" className="bg-[#0a0b09] pt-[88px]">
          <div className="relative isolate mx-auto max-w-[2200px]">
            <div className="relative aspect-[1.95] overflow-hidden sm:aspect-[2.55] lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src="/images/press/akigo-press-hero-v2.png"
                alt="AkiGO press folder, camera and laptop overlooking Lake Eola in Orlando."
                fill
                preload
                sizes="100vw"
                className="object-cover object-[right_62%] max-sm:scale-[1.27] max-sm:origin-right lg:object-[center_58%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#0a0b09,transparent_23%)] lg:bg-[linear-gradient(90deg,rgba(5,6,5,.92),rgba(5,6,5,.81)_30%,rgba(5,6,5,.54)_44%,transparent_69%)]"
              />
            </div>
            <div className="site-container relative flex items-center pt-4 pb-11 sm:pb-14 lg:min-h-[clamp(29rem,40vw,44rem)] lg:py-16">
              <div className="min-w-0 lg:max-w-[48%]">
                <p className={eyebrow}>
                  <span className="h-0.5 w-7 bg-current" aria-hidden="true" /> AkiGO Press Center
                </p>
                <h1 id="press-title" className="font-display mt-5 text-[clamp(2.6rem,12vw,4.6rem)] leading-[.99] font-extrabold tracking-[-.057em] lg:text-[min(6.2vw,5.25rem)]">
                  AkiGO media{" "}
                  <span className="block text-[#96ed08]">resources.</span>
                </h1>
                <p className="mt-5 max-w-[30rem] text-pretty text-base leading-[1.65] text-white/85 sm:text-lg">
                  Company information, brand materials, and a direct contact for journalists and media professionals.
                </p>
                <div className="mt-7 flex flex-col gap-3 min-[31rem]:flex-row">
                  <a href="#media-resources" className={primaryButton + motion}>
                    Explore resources <ArrowDown size={18} aria-hidden="true" />
                  </a>
                  <Link href={pressForm} className={secondaryButton + " border-white/30 bg-black/40" + motion}>
                    Contact press <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="media-resources" aria-labelledby="materials-title" className="scroll-mt-[88px] border-t border-white/10 py-12 sm:py-16 lg:py-20">
          <div className="site-container">
            <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-12">
              <div>
                <p className={eyebrow}>
                  <span className="h-0.5 w-7 bg-current" aria-hidden="true" /> Media requests
                </p>
                <h2 id="materials-title" className={sectionTitle}>Request AkiGO materials</h2>
              </div>
              <p className="max-w-[37rem] text-base leading-7 text-[#c6ceca]">
                Contact AkiGO for current materials. Availability and permission to use individual assets are confirmed when we respond.
              </p>
            </div>
            <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-6">
              {pressMaterials.map(({ id, title, text }) => {
                const wide = id === "leadership" || id === "company";
                return (
                  <Link
                    key={id}
                    href={"/contact?inquiry=media&resource=" + id + "#contact-form"}
                    className={"group flex min-w-0 flex-col overflow-hidden rounded-[1.35rem] border border-white/[.13] bg-[#101411] hover:border-[#96ed08]/65 focus-visible:border-[#96ed08] motion-safe:transition-colors " +
                      (wide ? "lg:col-span-3" : "lg:col-span-2") +
                      (id === "company" ? " sm:max-lg:col-span-2 sm:max-lg:grid sm:max-lg:grid-cols-2" : "") + focus}
                  >
                    <div className={"relative aspect-[2] overflow-hidden bg-[#151a17]" +
                      (wide ? " lg:aspect-[2.32]" : "") +
                      (id === "company" ? " sm:max-lg:aspect-auto sm:max-lg:min-h-[13rem]" : "")}>
                      <Image
                        src={"/images/press/materials/" + id + ".webp"}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover object-[center_36%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col px-5 pt-5 pb-4 xl:px-6 xl:pt-6">
                      <h3 className="font-display text-[1.375rem] leading-tight font-bold tracking-[-.025em] sm:text-2xl">{title}</h3>
                      <p className="mt-2 max-w-[31rem] flex-1 text-base leading-[1.6] text-[#c3cac6]">{text}</p>
                      <span className="mt-4 inline-flex min-h-11 items-center justify-between gap-2 border-t border-white/10 pt-3 text-[.9375rem] font-bold text-[#96ed08]">
                        Request information
                        <ArrowRight size={19} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="facts-title" className="border-t border-white/10 bg-[#090d0a] py-12 sm:py-16 lg:py-20">
          <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 xl:gap-24">
            <div>
              <p className={eyebrow}>
                <span className="h-0.5 w-7 bg-current" aria-hidden="true" /> Company facts
              </p>
              <h2 id="facts-title" className={sectionTitle}>AkiGO at a glance</h2>
              <dl className="mt-7 divide-y divide-white/[.13] border-y border-white/[.13]">
                {facts.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="grid gap-x-3 gap-y-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                    <dt className="flex items-center gap-3 text-sm text-[#c0cac3]">
                      <Icon aria-hidden="true" size={19} className="shrink-0 text-[#96ed08]" />
                      {label}
                    </dt>
                    <dd className="pl-[31px] text-base font-bold tracking-[-.015em] sm:pl-0 sm:text-right xl:text-lg">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/about" className={"mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-[#96ed08] underline-offset-4 hover:underline" + focus}>
                About AkiGO <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div id="press-contact" className="min-w-0 scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-[#96ed08]/25 bg-[#111a10]">
              <Image
                src="/images/press/materials/contact.webp"
                width={1008}
                height={504}
                alt=""
                unoptimized
                className="aspect-[2.45] w-full object-cover object-[center_45%] sm:aspect-[3.1]"
              />
              <div className="p-5 sm:p-7">
                <h2 className="font-display text-3xl font-bold tracking-[-.035em]">Press contact</h2>
                <p className="mt-3 text-base leading-[1.65] text-[#d0d9d0]">
                  For interviews, company facts, image permissions, or publication questions, include your organization, topic, and deadline in your request.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={pressForm} className={primaryButton + " max-sm:w-full" + motion}>
                    Contact AkiGO <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <a href={"mailto:" + PRESS_EMAIL + "?subject=AkiGO%20Press%20Inquiry"} className={"inline-flex min-h-11 items-center gap-2 text-[.9375rem] font-semibold text-[#d8e0d7] underline-offset-4 hover:underline max-sm:mx-auto" + focus}>
                    <Mail size={17} aria-hidden="true" className="shrink-0 text-[#96ed08]" /> {PRESS_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MarketingLayout>
  );
}
