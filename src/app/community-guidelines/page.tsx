import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Ban, BookOpen, CalendarDays,
  CarFront, Check, ChevronDown, List, PackageCheck, ShieldCheck, Store, UserCheck,
} from "lucide-react";

import { MarketingLayout, primaryButton, secondaryButton } from "@/components/marketing";

const safetyContact = "/contact?inquiry=safety#contact-form";
const eyebrow = "flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#96ed08]";
const heading = "font-display mt-3 text-balance text-3xl font-extrabold leading-[1.07] tracking-[-.045em] text-white sm:text-4xl lg:text-[2.8rem]";
const focus = " focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08]";
const grid = "mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4";
const cardTitle = "font-display text-[1.275rem] leading-tight font-bold tracking-[-.025em] text-white";
const cardCopy = "mt-2 text-[.975rem] leading-6 text-[#c3cac7]";

const EFFECTIVE_DATE = "July 31, 2026";
const LAST_UPDATED = "July 31, 2026";
const CONTACT_EMAIL = "akigo678@gmail.com";

const tableOfContents = [
  { id: "purpose", label: "1. Purpose and Scope" },
  { id: "respect", label: "2. Respectful Conduct" },
  { id: "discrimination", label: "3. No Discrimination" },
  { id: "safety", label: "4. Safety First" },
  { id: "violence", label: "5. Violence, Threats, and Harassment" },
  { id: "sexual-misconduct", label: "6. Sexual Misconduct" },
  { id: "rider-rules", label: "7. Rider Responsibilities" },
  { id: "driver-rules", label: "8. Driver and Courier Responsibilities" },
  { id: "delivery-rules", label: "9. Delivery Standards" },
  { id: "business-rules", label: "10. Business and Merchant Conduct" },
  { id: "fraud", label: "11. Fraud and Platform Manipulation" },
  { id: "property", label: "12. Property, Cleanliness, and Damage" },
  { id: "privacy", label: "13. Privacy and Personal Information" },
  { id: "communications", label: "14. Communications and Content" },
  { id: "accessibility", label: "15. Accessibility and Service Animals" },
  { id: "substances", label: "16. Alcohol, Drugs, and Impairment" },
  { id: "weapons", label: "17. Weapons and Dangerous Items" },
  { id: "prohibited-items", label: "18. Prohibited Delivery Items" },
  { id: "children", label: "19. Minors and Family Safety" },
  { id: "emergencies", label: "20. Emergencies and Incident Reporting" },
  { id: "enforcement", label: "21. Enforcement and Account Action" },
  { id: "appeals", label: "22. Reviews and Appeals" },
  { id: "changes", label: "23. Updates to These Guidelines" },
  { id: "contact", label: "24. Contact AkiGO" },
];

const corePrinciples = [
  {
    image: "respect.webp",
    topic: "respect",
    title: "Treat people with respect",
    text: "Harassment, discrimination, intimidation, retaliation, and abusive behavior are not acceptable.",
  },
  {
    image: "protect.webp",
    topic: "safety",
    title: "Protect safety",
    text: "Follow the law, avoid dangerous conduct, and use safety tools when a journey needs attention.",
  },
  {
    image: "honesty.webp",
    topic: "fraud",
    title: "Act honestly",
    text: "Use accurate information and do not manipulate accounts, payments, ratings, location, or dispatch.",
  },
  {
    image: "privacy.webp",
    topic: "privacy",
    title: "Respect privacy",
    text: "Use personal, trip, delivery, and business information only for authorized purposes.",
  },
];

const prohibitedConduct = [
  { text: "Violence, threats, intimidation, stalking, or retaliation", topic: "violence" },
  { text: "Harassment, bullying, hate speech, or discriminatory conduct", topic: "discrimination" },
  { text: "Sexual comments, unwanted contact, exposure, or sexual activity", topic: "sexual-misconduct" },
  { text: "Driving or providing services while impaired or dangerously fatigued", topic: "substances" },
  { text: "Fraud, identity misuse, false documents, payment abuse, or account sharing", topic: "fraud" },
  { text: "Location spoofing, dispatch manipulation, or incentive abuse", topic: "fraud" },
  { text: "Unauthorized recording, surveillance, or disclosure of private information", topic: "privacy" },
  { text: "Transporting or delivering illegal, dangerous, or prohibited items", topic: "prohibited-items" },
];

const enforcementLevels = [
  {
    number: "01",
    image: "warning.webp",
    title: "Education or warning",
    text: "Minor or first-time concerns may be addressed with guidance, reminders, or a formal warning.",
  },
  {
    number: "02",
    image: "restriction.webp",
    title: "Temporary restriction",
    text: "AkiGO may limit features, pause access, or require updated information while a concern is reviewed.",
  },
  {
    number: "03",
    image: "review.webp",
    title: "Suspension or investigation",
    text: "Serious, repeated, safety-related, fraud-related, or legally significant concerns may result in suspension.",
  },
  {
    number: "04",
    image: "removal.webp",
    title: "Permanent removal",
    text: "Severe misconduct, violence, fraud, identity misuse, or repeated violations may lead to permanent deactivation.",
  },
];

const reportingSteps = [
  {
    image: "emergency.webp",
    title: "Address immediate danger",
    text: "Contact the appropriate local emergency service when immediate help is required.",
  },
  {
    image: "document.webp",
    title: "Document the concern",
    text: "Record accurate trip, delivery, account, location, message, and incident details.",
  },
  {
    image: "report.webp",
    title: "Report through AkiGO",
    text: "Use the available in-app safety, support, or reporting workflow.",
  },
  {
    image: "follow-up.webp",
    title: "Cooperate with review",
    text: "Provide requested information and preserve relevant evidence during follow-up.",
  },
];

function Illustration({ file, className }: { file: string; className: string }) {
  return (
    <Image
      src={"/images/community/guide/" + file}
      width={756}
      height={504}
      unoptimized
      alt=""
      className={className}
    />
  );
}

function Contents() {
  return (
    <nav aria-label="Community Guidelines sections" className="space-y-0.5 py-2">
      {tableOfContents.map(({ id, label }) => (
        <a
          key={id}
          href={"#" + id}
          className="group flex min-h-11 items-baseline gap-2.5 rounded-lg px-3 py-2.5 text-sm leading-5 text-[#d2d7d4] hover:bg-[#96ed08]/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#96ed08] lg:min-h-10"
        >
          <span className="w-5 shrink-0 text-right text-[.8rem] font-bold tabular-nums text-[#96ed08]">
            {label.split(" ")[0]}
          </span>
          <span>{label.slice(label.indexOf(" ") + 1)}</span>
        </a>
      ))}
    </nav>
  );
}

function GuidelineSection({
  id, number, title, children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={"chapter-" + id + "-title"}
      className="group/chapter scroll-mt-[100px] border-b border-white/10 py-8 last:border-0 last:pb-0 sm:py-10"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-[.6rem] bg-[#96ed08]/10 text-sm font-extrabold tabular-nums text-[#96ed08] group-target/chapter:bg-[#96ed08] group-target/chapter:text-black sm:size-10">
          {number}
        </span>
        <h2
          id={"chapter-" + id + "-title"}
          className="font-display flex-1 self-center text-[1.35rem] leading-tight font-bold tracking-[-.035em] text-white sm:text-[1.75rem]"
        >
          {title}
        </h2>
        <a
          className={"inline-flex size-11 shrink-0 items-center justify-center gap-1.5 self-center rounded-full border border-white/20 text-xs font-semibold text-[#d3dad6] hover:border-[#96ed08] hover:text-[#96ed08] sm:w-auto sm:px-3 lg:hidden" + focus}
          aria-label="Back to contents"
          title="Back to contents"
          href="#contents"
        >
          <ArrowUp aria-hidden="true" size={16} />
          <span className="hidden sm:inline">Contents</span>
        </a>
      </div>
      <div className="mt-4 space-y-4 text-base leading-7 text-[#ced3d0] sm:ml-14 sm:mt-5 sm:leading-[1.8]">
        {children}
      </div>
    </section>
  );
}

function GuidelineList({ children }: { children: React.ReactNode }) {
  return <ul className="space-y-3">{children}</ul>;
}

function GuidelineItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Check size={17} aria-hidden="true" strokeWidth={2.5} className="mt-1.5 shrink-0 text-[#96ed08]" />
      <span>{children}</span>
    </li>
  );
}

export default function CommunityGuidelinesPage() {
  return (
    // Clip overflow without creating a scroll container around the sticky contents.
    <div className="[&>main]:overflow-clip">
      <MarketingLayout>
        <div id="community-guidelines" className="bg-[#050505]">
          {/* HERO */}
          <section aria-labelledby="community-title" className="bg-[#070a08] pt-[88px]">
            <div className="relative isolate mx-auto max-w-[2200px]">
              <div className="relative aspect-[1672/941] w-full overflow-hidden sm:aspect-[2.2] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] lg:aspect-auto">
                <Image
                  src="/images/community/akigo-community-respect.png"
                  alt="An AkiGO driver greets a rider while a courier collects a delivery beside an Orlando lake."
                  width={1672}
                  height={941}
                  preload
                  sizes="(min-width: 2200px) 1276px, (min-width: 1024px) 65vw, 100vw"
                  className="block h-full w-full object-cover object-[center_48%] lg:object-[73%_center]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#070a08,transparent_18%)] lg:bg-[linear-gradient(90deg,#070a08_0%,rgba(7,10,8,.9)_6%,transparent_24%)]"
                />
              </div>
              <div className="site-container relative lg:flex lg:min-h-[min(34vw,44rem)] lg:items-center">
                <div className="min-w-0 pt-4 pb-8 sm:pb-10 lg:w-[43.5%] lg:py-7 xl:py-10">
                  <p className={eyebrow + " tracking-[.12em]"}>
                    <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-current" />
                    AkiGO Community Guidelines
                  </p>
                  <h1
                    id="community-title"
                    className="font-display mt-5 text-[clamp(2rem,10.95vw,4rem)] leading-[1.01] font-extrabold tracking-[-.055em] lg:text-[min(5.2vw,4rem)]"
                  >
                    Respect and{" "}
                    <span className="block">safety for</span>{" "}
                    <span className="block text-[#96ed08]">every interaction.</span>
                  </h1>
                  <p className="mt-5 max-w-[39rem] text-pretty text-base leading-[1.6] text-[#d1d7d2] lg:max-w-[98%] xl:text-[1.0625rem]">
                    These Guidelines explain the conduct expected from riders,
                    drivers, couriers, customers, businesses, merchants, and anyone
                    using the AkiGO platform.
                  </p>
                  <div className="mt-6 flex flex-col flex-wrap gap-3 min-[32rem]:flex-row">
                    <a href="#purpose" className={primaryButton + " lg:px-4 lg:text-sm xl:px-6 xl:text-base motion-reduce:transition-none motion-reduce:hover:translate-y-0"}>
                      Read the Guidelines
                      <ArrowDown aria-hidden="true" size={18} />
                    </a>
                    <Link href="/safety-center" className={secondaryButton + " border-white/35 lg:px-4 lg:text-sm xl:px-6 xl:text-base motion-reduce:transition-none motion-reduce:hover:translate-y-0"}>
                      <ShieldCheck aria-hidden="true" size={18} className="text-[#96ed08]" />
                      Safety Center
                    </Link>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[.8125rem] leading-5 text-[#bdc6c1]">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays aria-hidden="true" size={15} className="text-[#96ed08]" />
                      Effective: {EFFECTIVE_DATE}
                    </span>
                    <span className="pl-[23px] min-[26rem]:border-l min-[26rem]:border-white/25 min-[26rem]:pl-4">
                      Last updated: {LAST_UPDATED}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-y border-white/10 bg-[#0c100d]">
              <nav aria-label="Guidelines by role" className="site-container grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
                {[
                  { icon: CarFront, label: "Riders", href: "#rider-rules" },
                  { icon: UserCheck, label: "Drivers", href: "#driver-rules" },
                  { icon: PackageCheck, label: "Couriers", href: "#delivery-rules" },
                  { icon: Store, label: "Businesses", href: "#business-rules" },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="group relative flex min-w-0 items-center gap-2 bg-[#0c100d] px-2 py-5 text-sm font-bold hover:bg-[#171f12] focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#96ed08] sm:gap-3 sm:px-5 sm:py-6 sm:text-base"
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-[#96ed08] sm:size-6" />
                    {label}
                    <ArrowDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#9ba29e] group-hover:text-[#96ed08] motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
                  </a>
                ))}
              </nav>
            </div>
          </section>

          {/* CORE PRINCIPLES */}
          <section aria-labelledby="principles-title" className="py-14 sm:py-20">
            <div className="site-container">
              <div className="mx-auto max-w-[48rem] text-center">
                <p className={eyebrow + " justify-center"}>
                  <span aria-hidden="true" className="h-px w-7 bg-current" />
                  Core principles
                  <span aria-hidden="true" className="h-px w-7 bg-current" />
                </p>
                <h2 id="principles-title" className={heading}>The standard for every AkiGO interaction.</h2>
              </div>
              <div className={grid}>
                {corePrinciples.map(({ image, title, text, topic }) => (
                  <a
                    key={title}
                    href={"#" + topic}
                    className={"group flex flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0e110f] hover:border-[#96ed08]/70 motion-safe:transition-colors" + focus}
                  >
                    <Illustration file={image} className="aspect-[3/2] w-full object-cover" />
                    <div className="flex flex-1 flex-col p-5 lg:max-xl:p-4">
                      <h3 className={cardTitle}>{title}</h3>
                      <p className={cardCopy + " flex-1"}>{text}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#96ed08]">
                        Read the rule
                        <ArrowDown aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* GUIDELINES CONTENT */}
          <div id="guidelines" className="scroll-mt-28 border-y border-white/10 bg-[#0a0c0b] py-10 sm:py-16">
            <div className="site-container grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-9 xl:gap-14">
              <aside id="contents" className="min-w-0 scroll-mt-28 rounded-2xl border border-white/10 bg-[#111512] lg:sticky lg:top-[104px]">
                <details className="group lg:hidden">
                  <summary className={"flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 font-bold [&::-webkit-details-marker]:hidden" + focus}>
                    <List aria-hidden="true" size={20} className="shrink-0 text-[#96ed08]" />
                    Contents
                    <span className="text-sm font-normal text-[#c0c9c1]">{tableOfContents.length} sections</span>
                    <ChevronDown aria-hidden="true" size={18} className="ml-auto text-[#96ed08] group-open:rotate-180" />
                  </summary>
                  <Contents />
                </details>
                <div className="hidden lg:flex lg:max-h-[calc(100dvh-7.5rem)] lg:flex-col">
                  <div className="flex shrink-0 items-center gap-3 border-b border-white/10 px-4 py-4">
                    <BookOpen size={21} className="text-[#96ed08]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[.15em] text-[#96ed08]">Contents</p>
                      <p className="mt-1 text-base font-bold">Community Guidelines</p>
                    </div>
                  </div>
                  <div className="min-h-0 overflow-y-auto p-1 [scrollbar-color:#698554_#111512] [scrollbar-width:thin]">
                    <Contents />
                  </div>
                </div>
              </aside>
              <article className="min-w-0">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111512] min-[34rem]:grid min-[34rem]:grid-cols-[27%_1fr]">
                  <Illustration file="handbook.webp" className="aspect-[2.6] h-full w-full object-cover min-[34rem]:aspect-auto" />
                  <div className="space-y-3 p-5 text-[.9375rem] leading-6 text-[#e6eae7] sm:p-6">
                    <p>
                      These Guidelines supplement the <Link href="/terms" className="font-semibold text-[#96ed08] underline-offset-4 hover:underline">Terms of Service</Link> and other
                      role-specific or market-specific policies.
                    </p>
                    <p>
                      By using AkiGO, you agree to follow these Guidelines, the Terms
                      of Service, applicable law, safety instructions, and any
                      additional rules that apply to your role or service.
                    </p>
                  </div>
                </div>

              <GuidelineSection id="purpose" number="1" title="Purpose and Scope">
                <p>
                  These Community Guidelines establish minimum standards of
                  conduct across the AkiGO Platform. They apply to riders,
                  drivers, couriers, customers, merchants, businesses, account
                  holders, guests, employees of participating businesses, and
                  anyone interacting through AkiGO.
                </p>

                <p>
                  The Guidelines apply during rides, deliveries, pickups,
                  drop-offs, business transactions, support contacts, account
                  onboarding, communications, and other Platform-related
                  interactions, including conduct outside the Platform when it
                  creates a meaningful safety or trust risk.
                </p>
              </GuidelineSection>

              <GuidelineSection id="respect" number="2" title="Respectful Conduct">
                <p>
                  Treat every person with dignity, patience, and respect. Do not
                  insult, humiliate, threaten, intimidate, retaliate against, or
                  intentionally provoke another person.
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Use professional and appropriate language.
                  </GuidelineItem>
                  <GuidelineItem>
                    Respect personal boundaries and reasonable requests.
                  </GuidelineItem>
                  <GuidelineItem>
                    Avoid aggressive arguments and escalating conflict.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not retaliate against someone for reporting a concern or
                    exercising a legal right.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="discrimination"
                number="3"
                title="No Discrimination"
              >
                <p>
                  AkiGO does not permit discrimination based on race, color,
                  ethnicity, national origin, ancestry, religion, sex, gender,
                  gender identity, gender expression, sexual orientation,
                  pregnancy, age, disability, medical condition, marital or
                  family status, military or veteran status, genetic
                  information, citizenship, or any other characteristic
                  protected by law.
                </p>

                <p>
                  Drivers and couriers may not decline, cancel, avoid, delay, or
                  provide inferior service because of a protected
                  characteristic. Riders and customers may not request or reject
                  a service provider for a discriminatory reason.
                </p>

                <p>
                  Legitimate safety, vehicle-capacity, service-eligibility, or
                  legal concerns must be based on actual circumstances and not
                  stereotypes or prejudice.
                </p>
              </GuidelineSection>

              <GuidelineSection id="safety" number="4" title="Safety First">
                <p>
                  Everyone must act in a manner that supports safe rides,
                  deliveries, pickups, drop-offs, and interactions.
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Follow traffic, parking, seat-belt, child-restraint,
                    accessibility, delivery, and other applicable laws.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not pressure a driver or courier to speed, drive
                    dangerously, use an illegal route, or violate the law.
                  </GuidelineItem>
                  <GuidelineItem>
                    Keep entrances, exits, loading areas, and pickup points
                    reasonably safe and accessible.
                  </GuidelineItem>
                  <GuidelineItem>
                    Report accidents, emergencies, threats, suspected
                    impairment, and serious safety incidents promptly.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="violence"
                number="5"
                title="Violence, Threats, and Harassment"
              >
                <p>
                  Violence, attempted violence, threats, stalking, intimidation,
                  coercion, harassment, bullying, and retaliation are
                  prohibited.
                </p>

                <p>
                  This includes physical assault, threatening gestures, credible
                  threats of harm, blocking someone from leaving, following
                  someone after a journey, attempting to locate someone outside
                  the service, or using personal information to intimidate or
                  harass.
                </p>

                <p>
                  Weapons or objects used to threaten another person may result
                  in immediate removal and referral to law enforcement.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="sexual-misconduct"
                number="6"
                title="Sexual Misconduct"
              >
                <p>
                  Sexual assault, sexual contact without consent, exposure,
                  sexual activity during a ride or delivery, sexual harassment,
                  unwanted flirting, explicit comments, requests for sexual
                  contact, displaying sexual content, or asking intrusive
                  questions about another person’s body or relationships are
                  prohibited.
                </p>

                <p>
                  Consent must be voluntary, informed, specific, and ongoing.
                  Silence, intoxication, fear, or inability to respond is not
                  consent.
                </p>

                <p>
                  A service request, tip, rating, payment, or personal
                  conversation never creates an obligation for romantic or
                  sexual interaction.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="rider-rules"
                number="7"
                title="Rider Responsibilities"
              >
                <GuidelineList>
                  <GuidelineItem>
                    Provide accurate pickup, destination, passenger, luggage,
                    accessibility, pet, and special-request information.
                  </GuidelineItem>
                  <GuidelineItem>
                    Request a vehicle type that can safely and legally
                    accommodate the trip.
                  </GuidelineItem>
                  <GuidelineItem>
                    Be ready at the pickup location and avoid unreasonable
                    delays.
                  </GuidelineItem>
                  <GuidelineItem>
                    Wear seat belts and properly secure children as required by
                    law.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not distract, touch, threaten, harass, or interfere with
                    the driver.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not smoke, vape, consume prohibited substances, or damage
                    the vehicle.
                  </GuidelineItem>
                  <GuidelineItem>
                    Take personal belongings when leaving the vehicle.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="driver-rules"
                number="8"
                title="Driver and Courier Responsibilities"
              >
                <GuidelineList>
                  <GuidelineItem>
                    Use only your approved account, identity, vehicle, and
                    device.
                  </GuidelineItem>
                  <GuidelineItem>
                    Maintain required licenses, documents, insurance, vehicle
                    condition, and eligibility.
                  </GuidelineItem>
                  <GuidelineItem>
                    Drive safely, follow the law, and remain free from
                    impairment and dangerous distraction.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not discriminate, retaliate, pressure, harass, or make
                    inappropriate comments.
                  </GuidelineItem>
                  <GuidelineItem>
                    Protect rider, customer, merchant, and delivery information.
                  </GuidelineItem>
                  <GuidelineItem>
                    Follow pickup, navigation, waiting, delivery, completion,
                    and support procedures.
                  </GuidelineItem>
                  <GuidelineItem>
                    Report accidents, unsafe conditions, account compromise, and
                    serious incidents promptly.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="delivery-rules"
                number="9"
                title="Delivery Standards"
              >
                <p>
                  Customers, merchants, businesses, and couriers must provide
                  accurate item descriptions, pickup and drop-off information,
                  handling instructions, access details, and recipient
                  information.
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Items must be lawfully eligible, properly packaged, and safe
                    to transport.
                  </GuidelineItem>
                  <GuidelineItem>
                    Couriers must not open, consume, replace, tamper with, or
                    misuse delivery contents.
                  </GuidelineItem>
                  <GuidelineItem>
                    Customers and merchants must not conceal dangerous,
                    regulated, illegal, or restricted items.
                  </GuidelineItem>
                  <GuidelineItem>
                    Completion evidence must be accurate and must not be
                    fabricated.
                  </GuidelineItem>
                  <GuidelineItem>
                    Missing, damaged, unsafe, inaccessible, or undeliverable
                    items should be reported through the approved workflow.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="business-rules"
                number="10"
                title="Business and Merchant Conduct"
              >
                <p>
                  Businesses and merchants must provide accurate product,
                  service, inventory, menu, pricing, preparation, pickup,
                  delivery, location, licensing, and account information.
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Treat customers, drivers, couriers, and AkiGO personnel
                    respectfully.
                  </GuidelineItem>
                  <GuidelineItem>
                    Maintain safe, lawful, and reasonably accessible pickup
                    locations.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not falsify preparation, order, delivery, inventory, or
                    completion information.
                  </GuidelineItem>
                  <GuidelineItem>
                    Control team access and remove unauthorized users promptly.
                  </GuidelineItem>
                  <GuidelineItem>
                    Comply with food safety, consumer protection, privacy,
                    accessibility, healthcare, and industry-specific laws.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="fraud"
                number="11"
                title="Fraud and Platform Manipulation"
              >
                <p>
                  Fraud, deception, account misuse, and manipulation of Platform
                  systems are prohibited.
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Do not create fake accounts, use another person’s identity,
                    or share an account.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not submit false documents, insurance, tax information,
                    photographs, completion records, or incident reports.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not use stolen payment methods, chargeback abuse, fake
                    refunds, payout fraud, or wallet manipulation.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not spoof location, manipulate dispatch, coordinate fake
                    trips, abuse promotions, or generate artificial activity.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not move AkiGO-arranged activity off-platform to avoid
                    fees, records, payment protections, or safety controls.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="property"
                number="12"
                title="Property, Cleanliness, and Damage"
              >
                <p>
                  Respect vehicles, packages, food, merchandise, homes,
                  businesses, pickup locations, devices, and other property.
                </p>

                <p>
                  Users may be responsible for documented damage, excessive
                  cleaning, unauthorized use, theft, tampering, or loss caused
                  by their conduct, subject to review and applicable law.
                </p>

                <p>
                  Drivers and couriers must keep approved vehicles and equipment
                  reasonably clean, safe, and suitable for service.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="privacy"
                number="13"
                title="Privacy and Personal Information"
              >
                <p>
                  Personal, trip, delivery, payment, location, business, and
                  contact information may be used only for authorized Platform,
                  safety, legal, or support purposes.
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Do not post, sell, expose, or share another person’s
                    information without authorization.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not contact someone after a journey for an unrelated or
                    unwanted purpose.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not photograph, record, track, or surveil another person
                    unlawfully or without required notice.
                  </GuidelineItem>
                  <GuidelineItem>
                    Do not use addresses, phone numbers, routes, or account
                    details to harass, locate, or retaliate against someone.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="communications"
                number="14"
                title="Communications and Content"
              >
                <p>
                  Messages, calls, reviews, ratings, photographs, instructions,
                  and other content must be accurate, relevant, and respectful.
                </p>

                <p>
                  Do not submit fraudulent, retaliatory, discriminatory,
                  threatening, sexually explicit, defamatory, misleading, or
                  privacy-invasive content.
                </p>

                <p>
                  Honest feedback and lawful opinions are permitted. Ratings and
                  reviews should reflect genuine experiences and should not be
                  used to pressure, punish, or extort another user.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="accessibility"
                number="15"
                title="Accessibility and Service Animals"
              >
                <p>
                  Users must comply with applicable disability-access and
                  service-animal laws. Drivers and businesses may not
                  discriminate against a person because of a disability,
                  mobility device, service animal, or reasonable
                  accommodation request.
                </p>

                <p>
                  Service animals are not pets. A pet fee, pet ride option, or
                  pet restriction must not be applied to a legally protected
                  service animal.
                </p>

                <p>
                  Riders should provide relevant accessibility information when
                  it is reasonably necessary for safe and suitable service.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="substances"
                number="16"
                title="Alcohol, Drugs, and Impairment"
              >
                <p>
                  Drivers and couriers must never provide services while
                  impaired by alcohol, cannabis, illegal drugs, prescription
                  medication, fatigue, illness, or any condition that makes
                  operation unsafe.
                </p>

                <p>
                  Riders and customers may not use illegal drugs, smoke, vape,
                  possess open containers where unlawful, or behave in a manner
                  that creates a safety risk.
                </p>

                <p>
                  If impairment is suspected and safety is at risk, end the
                  interaction when safely possible and contact emergency
                  services or AkiGO support as appropriate.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="weapons"
                number="17"
                title="Weapons and Dangerous Items"
              >
                <p>
                  Users must comply with all laws governing weapons. Threatening
                  another person with a weapon or using any object to intimidate
                  or harm someone is prohibited.
                </p>

                <p>
                  Firearms, explosives, hazardous chemicals, and other dangerous
                  items may not be transported or delivered through AkiGO unless
                  a future specialized service expressly authorizes them and all
                  legal, licensing, safety, and insurance requirements are met.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="prohibited-items"
                number="18"
                title="Prohibited Delivery Items"
              >
                <p>
                  Unless AkiGO expressly approves a lawful specialized service,
                  prohibited or restricted delivery items may include:
                </p>

                <GuidelineList>
                  <GuidelineItem>
                    Illegal drugs, controlled substances, stolen property, and
                    counterfeit goods.
                  </GuidelineItem>
                  <GuidelineItem>
                    Firearms, ammunition, explosives, incendiary devices, and
                    regulated weapons.
                  </GuidelineItem>
                  <GuidelineItem>
                    Hazardous chemicals, biological materials, radioactive
                    materials, and unsafe batteries.
                  </GuidelineItem>
                  <GuidelineItem>
                    Alcohol, tobacco, nicotine, cannabis, prescription
                    medication, or age-restricted products without an approved
                    compliant program.
                  </GuidelineItem>
                  <GuidelineItem>
                    Cash, negotiable instruments, extremely high-value items,
                    live animals, human remains, or other items AkiGO determines
                    are unsuitable.
                  </GuidelineItem>
                </GuidelineList>
              </GuidelineSection>

              <GuidelineSection
                id="children"
                number="19"
                title="Minors and Family Safety"
              >
                <p>
                  Adults are responsible for minors traveling with them and must
                  comply with child-supervision and child-restraint laws.
                </p>

                <p>
                  Children may not be left unattended where doing so would be
                  unsafe or unlawful. AkiGO may require an adult account holder
                  or authorized program for trips involving unaccompanied
                  minors.
                </p>

                <p>
                  Car-seat requests do not remove the responsible adult’s duty to
                  ensure that a child is correctly secured and that the selected
                  restraint is appropriate.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="emergencies"
                number="20"
                title="Emergencies and Incident Reporting"
              >
                <p>
                  AkiGO is not an emergency-response provider. Contact the
                  appropriate local police, fire, ambulance, or emergency
                  service when immediate help is required.
                </p>

                <p>
                  After addressing immediate danger, report relevant
                  Platform-related concerns through AkiGO safety or support
                  channels. Provide accurate details and preserve messages,
                  photographs, receipts, location information, and other
                  evidence.
                </p>

                <p>
                  Knowingly submitting a false emergency, fraud, safety, or
                  misconduct report is prohibited.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="enforcement"
                number="21"
                title="Enforcement and Account Action"
              >
                <p>
                  AkiGO may review reports, account activity, trip and delivery
                  records, communications, payment information, documents,
                  device information, location information, ratings, support
                  history, and other relevant evidence.
                </p>

                <p>
                  Possible actions include education, warning, feature
                  restriction, document re-verification, payment or payout hold,
                  temporary suspension, permanent deactivation, referral to
                  insurers, referral to law enforcement, or other appropriate
                  action.
                </p>

                <p>
                  AkiGO considers available information, severity, repetition,
                  intent, safety risk, credibility, legal requirements, and
                  account history. Immediate action may be taken when necessary
                  to protect safety, prevent fraud, or comply with law.
                </p>
              </GuidelineSection>

              <GuidelineSection id="appeals" number="22" title="Reviews and Appeals">
                <p>
                  Where appropriate and legally required, a user may request
                  review of an account decision by providing relevant
                  information through the designated support or appeal process.
                </p>

                <p>
                  An appeal does not guarantee reinstatement. AkiGO may maintain
                  restrictions when evidence supports the action, when required
                  by law, or when the risk cannot be resolved.
                </p>

                <p>
                  AkiGO may decline repeated, abusive, fraudulent, or unsupported
                  appeals.
                </p>
              </GuidelineSection>

              <GuidelineSection
                id="changes"
                number="23"
                title="Updates to These Guidelines"
              >
                <p>
                  AkiGO may update these Guidelines to reflect changes in
                  services, safety practices, legal requirements, technology,
                  markets, and operations.
                </p>

                <p>
                  Updated Guidelines will display a revised “Last Updated” date.
                  Additional notice or consent will be provided where required.
                </p>
              </GuidelineSection>

              <GuidelineSection id="contact" number="24" title="Contact AkiGO">
                <p>
                  Questions, non-emergency reports, and requests for review may
                  be directed to:
                </p>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101411] sm:grid sm:grid-cols-[minmax(0,1fr)_32%]">
                  <div className="min-w-0 p-4 text-[.9375rem] break-words [overflow-wrap:anywhere] sm:p-5">
                    <p className="font-bold text-white">
                      AkiGO Technologies LLC
                    </p>

                    <p className="mt-2">
                      Email:{" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=AkiGO%20Community%20Guidelines`}
                        className="font-semibold text-[#96ed08] hover:underline"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </p>

                    <p className="mt-2">
                      Contact page:{" "}
                      <Link
                        href="/contact#contact-form"
                        className="font-semibold text-[#96ed08] hover:underline"
                      >
                        /contact
                      </Link>
                    </p>

                    <p className="mt-2">
                      Safety Center:{" "}
                      <Link
                        href="/safety-center"
                        className="font-semibold text-[#96ed08] hover:underline"
                      >
                        /safety-center
                      </Link>
                    </p>
                  </div>
                  <Illustration file="orlando.webp" className="aspect-[2.25] h-full w-full object-cover sm:aspect-auto" />
                </div>
              </GuidelineSection>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm font-bold">
                  <a href="#guidelines" className={"inline-flex min-h-11 items-center gap-2 text-[#d4ded7] hover:text-white" + focus}>
                    <ArrowUp aria-hidden="true" size={15} /> Back to contents
                  </a>
                  <a href="#reporting" className={"inline-flex min-h-11 items-center gap-2 text-[#96ed08]" + focus}>
                    Reporting concerns <ArrowDown aria-hidden="true" size={15} />
                  </a>
                </div>
              </article>
            </div>
          </div>

          {/* PROHIBITED CONDUCT */}
          <section id="never-acceptable" aria-labelledby="conduct-title" className="scroll-mt-28 py-14 sm:py-20">
            <div className="site-container grid items-center gap-8 lg:grid-cols-[.86fr_1.14fr] lg:gap-14 xl:gap-20">
              <div>
                <p className={eyebrow}>
                  <span aria-hidden="true" className="h-0.5 w-7 bg-current" />
                  Never acceptable
                </p>
                <h2 id="conduct-title" className={heading}>Conduct that can result in immediate action.</h2>
                <p className="mt-5 max-w-xl leading-7 text-[#c3cac7]">
                  AkiGO may suspend access while investigating serious safety,
                  identity, fraud, violence, harassment, or illegal-conduct
                  reports.
                </p>
                <Illustration file="prohibited.webp" className="mt-6 aspect-[3/2] w-full max-w-[32rem] rounded-[1.25rem] object-cover" />
              </div>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {prohibitedConduct.map(({ text, topic }) => (
                  <li key={text}>
                    <a
                      href={"#" + topic}
                      className={"group flex min-h-14 items-center gap-3 py-4 text-[.975rem] leading-6 font-semibold text-[#e7ebe9] hover:text-white sm:gap-4 sm:text-base" + focus}
                    >
                      <Ban size={18} aria-hidden="true" className="shrink-0 text-[#96ed08]" />
                      <span>{text}</span>
                      <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-[#96a49b] group-hover:text-[#96ed08]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* REPORTING */}
          <section id="reporting" aria-labelledby="report-title" className="scroll-mt-[88px] border-y border-white/10 bg-[#0b100d] py-14 sm:py-20">
            <div className="site-container">
              <div className="mx-auto max-w-4xl text-center">
                <p className={eyebrow + " justify-center"}>
                  <span aria-hidden="true" className="h-px w-7 bg-current" />
                  Reporting concerns
                  <span aria-hidden="true" className="h-px w-7 bg-current" />
                </p>
                <h2 id="report-title" className={heading}>Report accurately and act quickly.</h2>
              </div>
              <ol className={grid}>
                {reportingSteps.map(({ image, title, text }, index) => (
                  <li key={title} className="min-w-0 pb-3">
                    <Illustration file={image} className="aspect-[3/2] w-full rounded-[1.2rem] object-cover" />
                    <div className="relative -mt-5 ml-4 grid size-11 place-items-center rounded-full border-4 border-[#0b100d] bg-[#96ed08] text-sm font-extrabold text-black" aria-hidden="true">
                      {index + 1}
                    </div>
                    <h3 className={cardTitle + " mt-3"}>{title}</h3>
                    <p className={cardCopy}>{text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex justify-center">
                <Link href={safetyContact} className={"inline-flex min-h-11 items-center gap-2 rounded-full border border-[#96ed08]/40 px-5 py-3 text-sm font-bold text-[#96ed08] hover:bg-[#96ed08]/10 sm:text-base" + focus}>
                  Contact safety support <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* ENFORCEMENT */}
          <section id="account-enforcement" aria-labelledby="enforcement-title" className="scroll-mt-24 py-14 sm:py-20">
            <div className="site-container">
              <div className="grid items-end gap-5 lg:grid-cols-[1.36fr_1fr] lg:gap-12">
                <div>
                  <p className={eyebrow}>
                    <span aria-hidden="true" className="h-0.5 w-7 bg-current" />
                    Account enforcement
                  </p>
                  <h2 id="enforcement-title" className={heading}>
                    Responses should match the seriousness of the concern.
                  </h2>
                </div>
                <p className="max-w-xl text-base leading-7 text-[#c3cac7]">
                  AkiGO may take immediate action when necessary for safety, fraud
                  prevention, legal compliance, or protection of the Platform.
                </p>
              </div>
              <div className={grid}>
                {enforcementLevels.map(({ image, number, title, text }) => (
                  <article key={number} className="grid min-w-0 grid-cols-[27%_1fr] items-start gap-4 overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0e110f] p-3.5 sm:block sm:p-0">
                    <Illustration file={image} className="aspect-square w-full rounded-xl object-cover sm:aspect-[3/2] sm:rounded-none" />
                    <div className="min-w-0 sm:p-5 lg:max-xl:p-4">
                      <span className="block text-sm font-extrabold tracking-widest text-[#96ed08]">{number}</span>
                      <h3 className={cardTitle + " mt-2"}>{title}</h3>
                      <p className={cardCopy}>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <a href="#appeals" className={"mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-[#96ed08] hover:underline" + focus}>
                Reviews and appeals <ArrowUp size={16} aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* FINAL CTA */}
          <section aria-labelledby="support-title" className="site-container pb-14 sm:pb-20">
            <div className="grid overflow-hidden rounded-3xl border border-[#96ed08]/25 bg-[#0e160b] md:grid-cols-[1.45fr_1fr]">
              <div className="self-center p-6 sm:p-9 lg:p-11">
                <p className={eyebrow}>Need to report a concern?</p>
                <h2 id="support-title" className="font-display mt-3 text-balance text-3xl font-bold tracking-[-.035em] sm:text-[2.25rem]">
                  Contact AkiGO safety support.
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-[#d4dbd5]">
                  <strong className="text-white">For immediate danger, contact local emergency services first.</strong>{" "}
                  Use AkiGO for non-emergency Platform reporting and follow-up.
                </p>
                <div className="mt-6 flex flex-col flex-wrap gap-4 min-[34rem]:flex-row min-[34rem]:items-center sm:gap-x-6">
                  <Link href={safetyContact} className={primaryButton + " px-4 text-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:px-6 lg:text-base"}>
                    Contact safety support <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <Link href="/safety-center" className={"inline-flex min-h-11 items-center justify-center gap-2 text-sm font-bold hover:text-[#96ed08] lg:text-base" + focus}>
                    Open Safety Center <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <Illustration file="support.webp" className="order-first h-full w-full object-cover object-[45%_center] md:order-last" />
            </div>
          </section>
        </div>
      </MarketingLayout>
    </div>
  );
}
