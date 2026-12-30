import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, type LucideIcon } from "lucide-react";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { InvestorNavigation } from "./InvestorNavigation";
import { topics, type InvestorTopic } from "./investorTopics";
import s from "./art.module.css";

const captions = {
  hero: "A driver arrives to meet a rider beside Lake Eola at sunset.",
  rides: "A rider and driver on a trip through Orlando.",
  delivery: "A courier hands a delivery to a customer at her front door.",
  corporate: "Two colleagues leave an office for a business ride.",
  distance: "A car crosses a long causeway along the Florida coast.",
  orlando: "Walkers beside Lake Eola with downtown Orlando in the distance.",
  business: "A bike courier leaves a local café with a delivery.",
  growth: "A route connects three neighborhoods across Orlando.",
  technology: "A pickup location and route on a rider’s phone.",
  resources: "A folder of company materials and an illustrated city view.",
  faq: "Question and answer bubbles above the Orlando skyline.",
  contact: "A team member on a video call from an office beside Lake Eola.",
  partners: "A café owner reviews a tablet with a business partner.",
  founder: "Sunday Akinnusi, founder of AkiGO.",
};
type Scene = keyof typeof captions;
export const contact = "/investors/contact";

export function investorMetadata(topic: InvestorTopic, title: string, description: string, scene: Scene): Metadata {
  const url = topic === "home" ? "/investors" : "/investors/" + topic;
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      title: title + " | AkiGO", description, url, siteName: "AkiGO", type: "website",
      images: [{ url: source(scene), alt: captions[scene] }],
    },
  };
}

function source(scene: Scene) {
  return scene === "founder" ? "/images/founder/sunday-akinnusi-founder-wide.png" : "/images/investors-art/" + scene + ".webp";
}

export function Art({ scene, priority = false }: { scene: Scene; priority?: boolean }) {
  return (
    <span className={s.frame} data-scene={scene}>
      <Image src={source(scene)} alt={captions[scene]} fill unoptimized={scene !== "founder"}
        sizes="(max-width: 800px) 100vw, (max-width: 1300px) 55vw, 660px"
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
    </span>
  );
}

export function Action({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  const Arrow = primary ? ArrowUpRight : ArrowRight;
  return <Link className={primary ? s.button : s.textLink} href={href}>{children}<Arrow size={19} aria-hidden="true" /></Link>;
}

export function Card({ scene, title, href, children }: {
  scene: Scene; title: string; href: string; children: ReactNode;
}) {
  return (
    <Link href={href} className={s.card}>
      <Art scene={scene} />
      <div className={s.cardBody}>
        <div className={s.cardTitle}><h3>{title}</h3><span><ArrowUpRight aria-hidden="true" size={21} /></span></div>
        <p>{children}</p>
      </div>
    </Link>
  );
}

export function Note({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return <article className={s.note}>
    <span className={s.icon}><Icon aria-hidden="true" size={25} /></span>
    <h3>{title}</h3>
    <p>{children}</p>
  </article>;
}

export function Questions({ short = false }: { short?: boolean }) {
  const items = [
    ["What is AkiGO?", "AkiGO Technologies LLC is developing a platform for rides, local delivery and business transportation. We’re starting in Orlando, Florida."],
    ["How does AkiGO plan to earn revenue?", "Our model includes earnings from completed rides after driver compensation and costs, fees for local deliveries and potential revenue from business and longer-distance trips."],
    ["How can I request a pitch deck or financial information?", "Use the investor inquiry form to tell us what you need and why. Our team reviews requests individually. We share private materials only when they’re available and approved for release."],
    ["Is this website an investment offering?", "No. The website provides general company information. It does not offer securities or solicit investments, and an inquiry creates no investment commitment."],
    ["Where is AkiGO focusing first?", "Orlando, Florida, is our initial market. Service reliability, customer retention and local operating requirements will help guide decisions about future locations."],
    ["Can I speak with company leadership?", "Choose Leadership meeting on the inquiry form and describe the topics you want to discuss. Our team will review the request and follow up as appropriate."],
  ];
  return <div className={s.questions}>
    {items.slice(0, short ? 4 : items.length).map(([question, answer]) => (
      <details key={question}>
        <summary>{question}<Plus size={22} aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>
    ))}
  </div>;
}

function NextLinks({ current }: { current: Exclude<InvestorTopic, "home"> }) {
  const pages = [...topics, ["faq", "Investor FAQ", "faq"]] as const;
  const index = pages.findIndex(([slug]) => slug === current);
  const prev = pages[index - 1];
  const next = pages[index + 1];
  return (
    <nav className={s.nextLinks} aria-label="More investor pages">
      <Link href={prev ? "/investors/" + prev[0] : "/investors"}>
        <ArrowLeft size={17} aria-hidden="true" />{prev ? prev[1] : "Investor Relations"}
      </Link>
      <Link href={next ? "/investors/" + next[0] : "/investors"}>
        {next ? next[1] : "Investor Relations"}<ArrowRight size={17} aria-hidden="true" />
      </Link>
    </nav>
  );
}

export function Page({ topic, children }: { topic: InvestorTopic; children: ReactNode }) {
  return <MarketingLayout>
    <div data-investor-art={topic} className={s.page}>
      {children}
      <div className={s.wrap}>
        {topic !== "home" && <NextLinks current={topic} />}
        {topic !== "contact" && (
          <section className={s.invite}>
            <div>
              <p className={s.eyebrow}>Get in touch</p>
              <h2>Connect with our team.</h2>
              <p>Ask a question, request company materials or arrange a conversation.</p>
            </div>
            <Action href={contact} primary>Contact Investor Relations</Action>
          </section>
        )}
        <p className={s.legal} data-investor-notice={topic === "contact" ? "inquiry" : "company"}>
          {topic === "contact"
            ? "Submitting an inquiry does not constitute an investment commitment, securities offering or approval of investor access."
            : "This website provides general information about AkiGO. It does not constitute an offer to sell securities or a solicitation to invest. Future plans and results may vary."}
        </p>
      </div>
    </div>
  </MarketingLayout>;
}

export function Detail({ topic, label, title, intro, scene, children }: {
  topic: Exclude<InvestorTopic, "home" | "contact">; label: string; title: ReactNode; intro: string; scene: Scene; children: ReactNode;
}) {
  return (
    <Page topic={topic}>
      <div className={s.mast}>
        <div className={s.wrap}>
          <Link href="/investors" className={s.back}><ArrowLeft size={17} aria-hidden="true" />Investor Relations</Link>
          <div className={s.detailHero}>
            <div>
              <p className={s.eyebrow}>{label}</p>
              <h1>{title}</h1>
              <p className={s.dek}>{intro}</p>
              {topic === "leadership" &&
                <Action href="/about/founder-letter">Read the founder’s letter</Action>}
            </div>
            <Art scene={scene} priority />
          </div>
        </div>
      </div>
      <InvestorNavigation current={topic} />
      <div className={s.wrap}>
        {children}
      </div>
    </Page>
  );
}
