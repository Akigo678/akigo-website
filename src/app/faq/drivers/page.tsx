import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUp, BadgeCheck, Banknote, BellRing, ChevronRight, CircleHelp, ClipboardCheck, Headphones, Link2,
  Minus, Plus, Power, Printer, Search, ShieldCheck, Smartphone, WalletCards, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import DriverFaq from "./DriverFaq";
import "./driver-faq.css";

const hero = "/images/faq/akigo-driver-faq-hero.png";
const title = "Driver FAQ";
const description = "Get help with AkiGO driver registration, application reviews, going online, trip offers, earnings, payouts, safety and driver support.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/faq/drivers" },
  openGraph: {
    title: "AkiGO Driver FAQ", description, url: "/faq/drivers", siteName: "AkiGO", type: "website",
    images: [{ url: hero, alt: "An AkiGO driver beside a parked SUV in Orlando" }],
  },
  twitter: { card: "summary_large_image", title: "AkiGO Driver FAQ", description, images: [hero] },
};

const actions = {
  app: { text: "Get the AkiGO Driver app", url: "/download#driver" },
  guide: { text: "Explore driving with AkiGO", url: "/drive" },
  requirements: { text: "View driver requirements", url: "/driver-requirements" },
  markets: { text: "Check launch markets", url: "/launch-markets" },
  contact: { text: "Open the contact form", url: "/contact#contact-form" },
  help: { text: "Get help with your driver account", url: "/help#driver-help" },
  report: { text: "Report a non-emergency concern", url: "/contact?inquiry=safety#contact-form" },
  safety: { text: "Visit the Safety Center", url: "/safety-center" },
};

type Topic = {
  id: string;
  name: string;
  icon: typeof Smartphone;
  summary: string;
  title: string;
  items: { slug: string; question: string; answer: string; action?: { text: string; url: string } }[];
};

const topics: Topic[] = [
  {
    id: "registration", name: "Registration", icon: Smartphone,
    summary: "Sign up and prepare your documents", title: "Starting your application",
    items: [
      {
        slug: "start", question: "How do I register to drive with AkiGO?",
        answer: "Get the AkiGO Driver app and create an account. Use your own name and contact details, select your market and follow the steps to submit your information.",
        action: actions.app,
      },
      {
        slug: "info", question: "What information do I need to provide?",
        answer: "Have your contact information, driver’s license, vehicle details, registration and proof of insurance ready. You may also need to verify your identity or provide additional records for your area.",
        action: actions.requirements,
      },
      {
        slug: "market", question: "Can I register before AkiGO launches in my market?",
        answer: "If AkiGO is collecting interest in your city, you can sign up for updates before applications open. Joining the list doesn’t guarantee approval or a launch date.",
        action: actions.markets,
      },
      {
        slug: "documents", question: "Can I use someone else’s documents or vehicle information?",
        answer: "No. Use your own identity and license details. Submit clear, current documents for the vehicle you plan to drive. The information must match your application and meet local requirements.",
      },
      {
        slug: "requirements", question: "Where can I review driver requirements?",
        answer: "The Driver Requirements page covers eligibility, vehicle standards, documents and screening. Check the requirements for your area and the service you want to provide.",
        action: actions.requirements,
      },
    ],
  },
  {
    id: "approval", name: "Approval", icon: BadgeCheck,
    summary: "Review steps and application status", title: "How application review works",
    items: [
      {
        slug: "review", question: "What happens after I submit my application?",
        answer: "AkiGO checks your identity, license, vehicle and insurance details. Depending on your market, you may need to complete further screening or clarify information in your application.",
        action: actions.requirements,
      },
      {
        slug: "time", question: "How long does approval take?",
        answer: "Review times vary. A missing document, a screening check or a high number of applications can extend the wait. Check your account for requests for more information.",
      },
      {
        slug: "eligibility", question: "Does meeting the requirements guarantee approval?",
        answer: "No. AkiGO makes a decision after reviewing your application, screening results, account status and the requirements for your market.",
      },
      {
        slug: "pending", question: "Why is my application still pending?",
        answer: "Check your application for missing, expired or blurry documents. Make sure names and vehicle details match. If everything looks right, screening may still be underway or applications may be on hold in your market. Choose Driver support on the contact form if you need an update.",
        action: actions.contact,
      },
      {
        slug: "recheck", question: "Can my approval be reviewed again later?",
        answer: "Yes. AkiGO may review your eligibility again when documents expire, account details change, a safety concern comes up or local requirements change.",
      },
    ],
  },
  {
    id: "going-online", name: "Going online", icon: Power,
    summary: "Account status and connection issues", title: "Getting online",
    items: [
      {
        slug: "ready", question: "When can I go online?",
        answer: "You can go online once your account is approved, your documents are current and your market is active. You also need approval for the service you plan to offer.",
        action: actions.markets,
      },
      {
        slug: "blocked", question: "Why can’t I go online?",
        answer: "Check for a pending review, an expired document, an account restriction or a trip still in progress. Confirm you’re in an approved area and that your phone has internet and location access. If you’re still unable to go online, choose Driver support on the contact form and include the exact message you see.",
        action: actions.contact,
      },
      {
        slug: "schedule", question: "Can I choose when I drive?",
        answer: "You can generally choose when to go online. Your account needs to remain eligible, and any local operating restrictions still apply.",
      },
      {
        slug: "area", question: "Can I go online in another city or state?",
        answer: "Check before you drive in a new area. Approval in one city or state doesn’t automatically carry over. Another market may require different insurance, permits or vehicle documents.",
        action: actions.markets,
      },
      {
        slug: "connection", question: "What happens if I lose internet or location access?",
        answer: "The app may pause trip updates or stop showing offers. Once you’re safely parked, check your network connection and the app’s location permission. Reopen the app and check your trip or online status.",
        action: actions.help,
      },
    ],
  },
  {
    id: "trip-offers", name: "Trip offers", icon: BellRing,
    summary: "Review, accept or decline a request", title: "Responding to trip offers",
    items: [
      {
        slug: "details", question: "How do trip offers work?",
        answer: "When you receive an offer, review the pickup, destination, route, driver pay and any timing details shown. Respond before the offer expires.",
        action: actions.guide,
      },
      {
        slug: "match", question: "Do all online drivers receive every offer?",
        answer: "No. Offers depend on factors such as your location, availability, approved services and vehicle type. The rider’s needs and local dispatch rules also affect which drivers receive a request.",
      },
      {
        slug: "decline", question: "Can I decline a trip offer?",
        answer: "You can generally accept or decline an offer within the time shown. AkiGO’s driver standards and account policies still apply to repeated declines.",
      },
      {
        slug: "expired", question: "What happens if the offer expires?",
        answer: "Once the timer runs out, you can no longer accept that offer. AkiGO may send it to another driver, put it back in the queue or cancel it.",
      },
      {
        slug: "duplicate", question: "Can I accept the same trip twice?",
        answer: "No. A trip has one confirmed assignment. If you’re unsure whether your response went through, check your active trip in the app before trying again.",
      },
      {
        slug: "disappeared", question: "Why did a trip disappear?",
        answer: "The offer may have expired, the rider may have canceled or another driver may have received the assignment. Check whether you’re still online and connected. If a confirmed trip is missing, contact Driver support.",
        action: actions.help,
      },
    ],
  },
  {
    id: "earnings", name: "Earnings", icon: WalletCards,
    summary: "Pay details and completed trips", title: "Understanding your earnings",
    items: [
      {
        slug: "details", question: "What earnings information will I see?",
        answer: "Look for your driver pay, completed trips, incentives, adjustments and payout activity in the app. Driver pay is the amount for your work. The fare a rider pays can be different.",
      },
      {
        slug: "offer", question: "Will I see driver pay before accepting?",
        answer: "Yes. Eligible trip offers show driver pay before you accept. Review the amount along with the pickup and destination.",
        action: actions.guide,
      },
      {
        slug: "posted", question: "When is trip pay added to earnings?",
        answer: "Trip pay generally appears after you complete an eligible ride or delivery and any required payment checks or reviews finish. A payout to your bank or card is a separate step.",
      },
      {
        slug: "adjustment", question: "Why was my final pay adjusted?",
        answer: "Your final pay can change after a route change, approved waiting time, a cancellation, an incentive or a correction. For a review, choose Driver support on the contact form and include the trip reference and the amount you expected.",
        action: actions.contact,
      },
      {
        slug: "history", question: "Where can I review completed trips?",
        answer: "Open Trips in the Driver app to look for a completed trip. Check Earnings or Wallet for the related pay and any adjustments, where available.",
      },
    ],
  },
  {
    id: "payouts", name: "Payouts", icon: Banknote,
    summary: "Bank transfers, timing and delays", title: "Tracking your payouts",
    items: [
      {
        slug: "methods", question: "What payout methods may be available?",
        answer: "You may be able to receive payouts in an eligible bank account or use a supported debit card for faster transfers. Check the payout options available to you in the Driver app.",
      },
      {
        slug: "time", question: "How long do payouts take?",
        answer: "Timing depends on the method you choose, verification and your bank’s processing schedule. Weekends, holidays and additional reviews can delay a transfer.",
      },
      {
        slug: "pending", question: "Why is my payout pending?",
        answer: "A pending payout may still be processing or waiting for your bank to complete the transfer. Check for requests to verify your account or update your payout method.",
      },
      {
        slug: "failed", question: "Why did my payout fail?",
        answer: "A bank or card provider may reject the transfer if the details are incorrect or the account is unsupported. Verification, balance limits or a temporary processing issue can also cause a failure. Review your payout method in the app. If the problem continues, choose Driver support on the contact form.",
        action: actions.contact,
      },
      {
        slug: "instant", question: "Can I cash out instantly?",
        answer: "Faster cash out may be available if your account, market, debit card and balance qualify. Check the app for availability and review any fees and limits before you confirm.",
      },
      {
        slug: "missing", question: "What should I do if a payout is missing?",
        answer: "Check the payout status, processing date and destination in the app, then compare them with your bank activity. If the payout is still missing, choose Driver support on the contact form. Include the payout reference, date and amount. Keep full bank and card numbers private.",
        action: actions.contact,
      },
    ],
  },
  {
    id: "safety", name: "Safety", icon: ShieldCheck,
    summary: "Report a concern or a lost item", title: "Safety on the road",
    items: [
      {
        slug: "emergency", question: "What should I do in an emergency?",
        answer: "If anyone is in immediate danger, call local emergency services right away. In the U.S., call 911. Once you’re safe, report the incident to AkiGO.",
        action: actions.safety,
      },
      {
        slug: "report", question: "How do I report a rider or trip concern?",
        answer: "For a non-emergency, use the app’s safety or support tools when available, or select Safety support on the contact form. Give the trip reference, time, location and a brief account of what happened.",
        action: actions.report,
      },
      {
        slug: "unsafe", question: "Can I end or refuse an unsafe trip?",
        answer: "Put your safety first. If you feel unsafe, decline the request or stop in a safe place as soon as you can. Follow local law and use the app’s cancellation or trip support options when safe. Call emergency services if there’s immediate danger.",
        action: actions.safety,
      },
      {
        slug: "tools", question: "What safety tools may be available?",
        answer: "Depending on your market and app version, you may see trip sharing, trusted contacts, rider messaging, emergency tools or options to report an unsafe pickup or incident.",
        action: actions.safety,
      },
      {
        slug: "lost-item", question: "How should I handle a lost item?",
        answer: "Use the lost item option in the app if available, or choose Driver support on the contact form. Provide the trip reference and a description of the item. Follow the return instructions and keep your personal contact details private.",
        action: actions.contact,
      },
    ],
  },
  {
    id: "support", name: "Support", icon: Headphones,
    summary: "Sign-in help and document updates", title: "Help with your driver account",
    items: [
      {
        slug: "contact", question: "How do I contact driver support?",
        answer: "Use in-app support when available, or open the AkiGO contact form and choose Driver support for account, trip, document, earnings or payout questions. Choose Safety support for a non-emergency safety concern.",
        action: actions.contact,
      },
      {
        slug: "details", question: "What information should I include?",
        answer: "Include the email linked to your driver account, what happened, the approximate date and time, and any trip or payout reference. Remove sensitive information from screenshots. Never send passwords, verification codes, full card numbers or bank account details.",
      },
      {
        slug: "expired", question: "How do I update an expired document?",
        answer: "Open the documents section of your Driver account and upload a clear copy of the current document. Your account may stay restricted while AkiGO reviews the replacement.",
        action: actions.requirements,
      },
      {
        slug: "sign-in", question: "What if I cannot sign in?",
        answer: "Choose Driver support on the contact form. Include the email or phone number on your existing account and explain where sign-in failed. Keep passwords and verification codes private. Avoid creating a second account.",
        action: actions.contact,
      },
      {
        slug: "hours", question: "Is support available 24/7?",
        answer: "Support hours and response times vary. Check the app or Help Center for available options. If anyone is in immediate danger, call local emergency services right away.",
        action: actions.help,
      },
    ],
  },
];

const questions = topics.flatMap((topic) => topic.items);
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function DriverFaqPage() {
  return (
    <MarketingLayout>
      <div className="df-page" id="driver-faq">
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
        <a className="df-skip" href="#questions">Skip to driver questions</a>
        <section className="df-hero" aria-labelledby="df-title">
          <div className="df-scene">
            <Image src={hero} priority sizes="100vw" width={1672} height={941}
              alt="An AkiGO driver checking his phone beside a parked SUV in Orlando" />
          </div>
          <div className="site-container">
            <div className="df-intro">
              <nav aria-label="Breadcrumb" className="df-path">
                <a href="/help">Help Center</a><ChevronRight size={16} aria-hidden="true" />
                <span aria-current="page">Driver FAQ</span>
              </nav>
              <h1 id="df-title">Answers for{" "}<br /><span>AkiGO drivers.</span></h1>
              <form role="search" className="df-search df-js" aria-label="Driver FAQ" action="#questions">
                <Search size={23} aria-hidden="true" />
                <input id="df-query" type="search" maxLength={120} autoComplete="off" spellCheck="false"
                  aria-label="Search driver questions and answers" placeholder="Search driver questions" />
                <button type="button" className="df-clear" hidden aria-label="Clear search"><X aria-hidden="true" size={19}/></button>
                <button type="submit" className="df-submit" aria-label="Search driver questions">
                  <span>Search</span><ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </form>
              <div className="df-fast">
                <div className="df-shortcuts">
                  <span>Quick links</span>
                  <a href="#approval-pending">Approval<span> delays</span></a>
                  <a href="#going-online-blocked">Going online</a>
                  <a href="#payouts-missing">Missing payout</a>
                </div>
                <a className="df-view" href="#questions" hidden><span /> <ArrowDown size={16} aria-hidden="true" /></a>
                <span className="df-sr" role="status" aria-atomic="true" id="df-status" />
              </div>
            </div>
          </div>
        </section>

        <section className="site-container df-guide" aria-labelledby="topics">
          <div className="df-guide-title">
            <h2 id="topics" tabIndex={-1}>Browse by topic</h2>
            <a href="#questions">All {questions.length} questions <ArrowDown aria-hidden="true" size={17}/></a>
          </div>
          <nav className="df-topics" aria-label="Browse driver topics">
            {topics.map(({ id, name, summary }) => (
              <a key={id} href={`#${id}`} className="df-topic">
                <div className="df-photo">
                  <Image alt="" unoptimized src={`/images/faq/driver-topics/${id}.webp`} width={616} height={308} />
                </div>
                <div className="df-topic-body">
                  <h3>{name}<ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" /></h3>
                  <p>{summary}</p>
                </div>
              </a>
            ))}
          </nav>
          <p className="df-note">Application requirements, trip availability, payout options and support vary by market.</p>
          <aside className="df-quote" aria-labelledby="df-quote-title">
            <ClipboardCheck size={32} aria-hidden="true" />
            <div>
              <h3 id="df-quote-title">Getting ready to apply?</h3>
              <p>Check which documents you’ll need and what qualifies a vehicle in your area.</p>
            </div>
            <a className="df-button" href={actions.requirements.url}>Driver requirements <ArrowRight size={18} aria-hidden="true" /></a>
          </aside>
        </section>

        <div className="df-rule">
          <section className="site-container df-reader" aria-labelledby="questions">
            <div className="df-toolbar">
              <h2 id="questions" tabIndex={-1}>Driver FAQs</h2>
              <div className="df-tools df-js">
                <button type="button" className="df-showall" hidden>Clear search</button>
                <button type="button" className="df-expand">Expand all</button>
                <button type="button" className="df-print"><Printer size={16} aria-hidden="true" /> Print all</button>
              </div>
            </div>
            <div className="df-empty" hidden>
              <h3>Try a different search</h3>
              <p>Use a shorter phrase like “payout” or “license”, or browse all eight topics.</p>
              <a className="df-button" href="#topics">Browse all topics <ArrowUp size={17} aria-hidden="true" /></a>
            </div>
            <div className="df-columns">
              <nav className="df-index" aria-label="Jump to a driver FAQ section">
                {topics.map(({ id, name, icon: Icon, items }) => (
                  <a key={id} href={`#${id}`}>
                    <Icon size={19} aria-hidden="true"/>{name}<span>{items.length}</span>
                  </a>
                ))}
                <a href="#driver-faq" className="df-back"><ArrowUp size={17} aria-hidden="true" />Back to top</a>
              </nav>
              <div className="df-results">
                {topics.map(({ id, name, title, items, icon: Icon }) => (
                  <section key={id} id={id} className="df-section" aria-labelledby={id + "-heading"} tabIndex={-1}>
                    <div className="df-head">
                      <Icon size={21} aria-hidden="true" />
                      <h3 id={id + "-heading"}>{title}</h3>
                    </div>
                    <div className="df-answers">
                      {items.map(({ slug, question, answer, action }) => (
                        <details key={slug} id={id + "-" + slug} data-category={name}>
                          <summary>
                            <span>{question}</span>
                            <Plus size={18} className="df-plus" aria-hidden="true" />
                            <Minus size={18} className="df-minus" aria-hidden="true" />
                          </summary>
                          <div className="df-answer">
                            <p>{answer}</p>
                            <div className="df-links">
                              {action && <a href={action.url}>{action.text} <ArrowRight size={16} aria-hidden="true" /></a>}
                              <a href={`#${id}-${slug}`} className="df-permalink" aria-label={`Link to this answer — ${question}`}>
                                <Link2 size={16} aria-hidden="true"/>Link to this answer
                              </a>
                            </div>
                          </div>
                        </details>
                      ))}
                    </div>
                    <a className="df-mobile-up" href="#topics"><ArrowUp size={16} aria-hidden="true"/>All topics</a>
                  </section>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="site-container df-help" aria-labelledby="df-help-heading">
          <div>
            <h2 id="df-help-heading">Still need help?</h2>
            <p>Choose <strong>Driver support</strong> on the contact form for help with your account, documents, trips or pay. Include a trip or payout reference if you have one.</p>
          </div>
          <div className="df-help-links">
            <a className="df-button" href={actions.contact.url}>Contact AkiGO <ArrowRight aria-hidden="true" size={18} /></a>
            <a className="df-button df-secondary" href="/help#driver-help"><CircleHelp aria-hidden="true" size={18}/> Visit Help Center</a>
          </div>
        </section>
        <DriverFaq />
      </div>
    </MarketingLayout>
  );
}
