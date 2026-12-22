import type { Metadata } from "next";
import Image from "next/image";
import {
  Accessibility, ArrowDown, ArrowRight, ArrowUp, ChevronRight, CircleX, Headphones, Link2,
  Minus, Plus, Printer, ReceiptText, Route, Search, ShieldCheck, Smartphone, WalletCards, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import RiderFaq from "./RiderFaq";
import "./rider-faq.css";

const hero = "/images/faq/akigo-rider-faq-hero.png";
const title = "Rider FAQ";
const description = "Find answers about booking an AkiGO ride, fares, payments, cancellations, safety, accessibility, long-distance quotes and rider support.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/faq/riders" },
  openGraph: {
    title: "AkiGO Rider FAQ", description, url: "/faq/riders", siteName: "AkiGO", type: "website",
    images: [{ url: hero, alt: "An AkiGO driver helping a rider in Orlando" }],
  },
  twitter: { card: "summary_large_image", title: "AkiGO Rider FAQ", description, images: [hero] },
};

const actions = {
  app: { text: "Get AkiGO Rider", url: "/download#rider" },
  guide: { text: "Explore rides", url: "/ride" },
  plan: { text: "Check a fare estimate", url: "/" },
  terms: { text: "Read the cancellation terms", url: "/terms#cancellations" },
  payments: { text: "Get payment help", url: "/help#payments-help" },
  safety: { text: "Open Safety Center", url: "/safety-center" },
  report: { text: "Report a non-emergency concern", url: "/contact?inquiry=safety#contact-form" },
  access: { text: "Contact accessibility support", url: "/contact?inquiry=accessibility#contact-form" },
  accesspage: { text: "Read the Accessibility Statement", url: "/accessibility" },
  quote: { text: "Request a quote", url: "/long-distance-quote#quote-form" },
  contact: { text: "Open the contact form", url: "/contact#contact-form" },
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
    id: "booking", name: "Booking", icon: Smartphone,
    summary: "Pickup, scheduling and ride status", title: "Book and manage a ride",
    items: [
      {
        slug: "request", question: "How do I request a ride?",
        answer: "Open the AkiGO Rider app and enter your pickup and destination. Choose an available ride, check the fare and payment method, then confirm your request.",
        action: actions.app,
      },
      {
        slug: "website", question: "Can I book a ride from the website?",
        answer: "Use the website to plan a trip and check estimates where available. To request a ride, open the AkiGO Rider app.",
        action: actions.guide,
      },
      {
        slug: "schedule", question: "Can I schedule a ride in advance?",
        answer: "Enter your pickup and destination in the app. If scheduling is available for that route, choose a date and time before confirming. Options depend on the pickup area, ride type and driver availability.",
      },
      {
        slug: "change", question: "Can I change my pickup or destination after booking?",
        answer: "Open your trip and look for an edit option. If you can’t change the address at this stage, you may need to cancel and request another ride. Check for a cancellation fee first.",
        action: actions.terms,
      },
      {
        slug: "driver", question: "How will I know when a driver is assigned?",
        answer: "Watch your trip screen. When a driver accepts, check the driver and vehicle details there. You can also follow pickup progress and see the estimated arrival time when available.",
      },
      {
        slug: "wait", question: "Why might a ride request take longer than expected?",
        answer: "A driver may need to travel farther to reach you if few nearby drivers are available. Traffic, weather, service coverage and the ride type you chose can also affect pickup times.",
      },
    ],
  },
  {
    id: "pricing", name: "Pricing", icon: ReceiptText,
    summary: "Fare estimates, fees and ride options", title: "Fares and extra charges",
    items: [
      {
        slug: "estimate", question: "Will I see the price before confirming?",
        answer: "When the app has enough trip details, you’ll see an estimated or upfront fare. Review it and the ride type before you confirm.",
      },
      {
        slug: "changes", question: "Why can prices change?",
        answer: "Distance, travel time, demand and ride type can affect the estimate. Traffic, weather, airport pickups, events and scheduled rides can also change the price.",
      },
      {
        slug: "website", question: "Does the website show live ride prices?",
        answer: "The website can show a fare estimate when you enter a pickup and destination. Check the current price in the Rider app before confirming your ride.",
        action: actions.plan,
      },
      {
        slug: "fees", question: "Are tolls, airport fees, or other charges included?",
        answer: "Review the fare details before you confirm. Tolls, airport fees, taxes and other charges may already be included or may be added separately. Waiting time can also affect the final charge.",
      },
      {
        slug: "options", question: "What ride options may be available?",
        answer: "Enter your route in the Rider app to see which ride types you can request. Options depend on your pickup area and the vehicles available nearby.",
        action: actions.guide,
      },
    ],
  },
  {
    id: "payments", name: "Payments", icon: WalletCards,
    summary: "Cards, wallet balance and refunds", title: "Payments and refunds",
    items: [
      {
        slug: "methods", question: "What payment methods can I use?",
        answer: "Check the payment options shown before you confirm. Depending on your location and account, you may be able to use an eligible card, your AkiGO wallet or a payment method saved on your device.",
      },
      {
        slug: "charge", question: "When is my payment method charged?",
        answer: "You may see a temporary authorization before a driver is sent. The final charge can be completed or adjusted after the trip. Timing depends on your payment method and trip details.",
      },
      {
        slug: "wallet", question: "Can I use wallet balance?",
        answer: "If the wallet appears as a payment option and the available balance covers your ride, select it before you confirm.",
      },
      {
        slug: "failed", question: "What happens if my payment fails?",
        answer: "Check your payment details and try another available method. If the payment still fails, you may need to resolve it before requesting another ride.",
        action: actions.payments,
      },
      {
        slug: "refunds", question: "How are refunds handled?",
        answer: "AkiGO reviews the trip status, cancellation time, payment method and final charge under the applicable policy. If a refund is approved, your payment provider may need more time to post it. For a review, choose Rider support and include your trip reference.",
        action: actions.contact,
      },
      {
        slug: "activity", question: "Where can I review payment activity?",
        answer: "Check your trip details and the payment or wallet activity in your account. If a charge or refund is missing, include the trip date and reference when you contact support.",
        action: actions.payments,
      },
    ],
  },
  {
    id: "cancellations", name: "Cancellations", icon: CircleX,
    summary: "Cancel a ride or check a fee", title: "When plans change",
    items: [
      {
        slug: "cancel", question: "Can I cancel a ride?",
        answer: "Open the trip in the app. If cancellation is available, choose it and review any warning or fee before confirming.",
      },
      {
        slug: "fee", question: "Will I be charged a cancellation fee?",
        answer: "A fee may apply. It depends on when you cancel, whether a driver has accepted, how far the driver has traveled toward you and how long they have waited.",
        action: actions.terms,
      },
      {
        slug: "before", question: "What if I cancel before a driver is assigned?",
        answer: "If you cancel before a driver accepts, a payment hold may be released or a charge may qualify for a refund. This depends on the payment status and cancellation policy.",
      },
      {
        slug: "en-route", question: "What if the driver is already on the way?",
        answer: "A fee may apply once the driver is traveling to you. Check the cancellation details in the app before you decide.",
      },
      {
        slug: "driver", question: "What if the driver cancels?",
        answer: "Check the trip status in the app. AkiGO may look for another driver or end the request, depending on nearby availability. Check whether the request is still active before requesting another ride.",
      },
    ],
  },
  {
    id: "safety", name: "Safety", icon: ShieldCheck,
    summary: "Trip sharing and reporting a concern", title: "Staying safe on a ride",
    items: [
      {
        slug: "emergency", question: "What should I do in an emergency?",
        answer: "If you’re in immediate danger, call local emergency services now. In the United States, call 911. Contact AkiGO for follow-up only when it’s safe to do so.",
      },
      {
        slug: "sharing", question: "Can I share my trip?",
        answer: "Open your active trip and look for the sharing option. Where available, you can choose someone you trust to receive trip details.",
      },
      {
        slug: "report", question: "How do I report a safety concern?",
        answer: "For a non-emergency concern, use the in-app safety tools or choose Safety support on the contact form. Include the trip reference, when it happened and a description of the incident. Keep any relevant messages for follow-up.",
        action: actions.report,
      },
      {
        slug: "review", question: "Are drivers reviewed before approval?",
        answer: "Driver review may cover identity, license, insurance, vehicle details, driving history and background checks. Requirements vary by market.",
        action: actions.safety,
      },
      {
        slug: "verify", question: "What information should I verify before entering the vehicle?",
        answer: "Before getting in, compare the license plate, vehicle and driver with the details in your app. If they don’t match, stay outside the vehicle and report the concern when safe.",
        action: actions.safety,
      },
    ],
  },
  {
    id: "accessibility", name: "Accessibility", icon: Accessibility,
    summary: "Mobility devices and assistance", title: "Accessibility and assistance",
    items: [
      {
        slug: "assistance", question: "Can I request accessibility-related assistance?",
        answer: "If the app offers assistance options for your trip, select what you need before confirming. You can also contact AkiGO to ask about options for your pickup area.",
        action: actions.access,
      },
      {
        slug: "service-animal", question: "Can I travel with a service animal?",
        answer: "Service animals are welcome in accordance with applicable law and AkiGO policy. If you encounter a problem while traveling with a service animal, report it to AkiGO.",
        action: actions.access,
      },
      {
        slug: "mobility-device", question: "Can I bring a wheelchair or mobility device?",
        answer: "Check the vehicle options for your pickup area. The right fit depends on the size and type of your device, storage space and whether you need to ride in your wheelchair. Ask about suitable options before you travel.",
        action: actions.access,
      },
      {
        slug: "report", question: "How do I report an accessibility problem?",
        answer: "Tell us which trip, screen or feature was involved, what you tried to do and where you got stuck. If relevant, mention the device or assistive technology you used and what would help. You can leave out medical details.",
        action: actions.access,
      },
      {
        slug: "availability", question: "Does AkiGO guarantee accessible vehicle availability?",
        answer: "No. Vehicle availability varies by area, time and service type. Check the current options in the app before making travel plans.",
        action: actions.accesspage,
      },
    ],
  },
  {
    id: "long-distance", name: "Long-distance rides", icon: Route,
    summary: "Quotes, return trips and luggage", title: "Planning a longer trip",
    items: [
      {
        slug: "request", question: "Can I request a long-distance ride with AkiGO?",
        answer: "Yes. Send your route and travel date for review. AkiGO will consider the service area, trip costs and driver availability. Submitting a request doesn’t guarantee a ride.",
        action: actions.quote,
      },
      {
        slug: "fare", question: "How do I request a personalized long-distance fare?",
        answer: "On the quote form, enter your pickup and destination, travel date and time, passenger count and contact details. Include any return plans or luggage needs.",
        action: actions.quote,
      },
      {
        slug: "payment", question: "Does requesting a quote automatically book or charge me?",
        answer: "No. The form sends your request for review. It doesn’t collect payment or reserve a ride. If AkiGO offers a quote, you can review it before deciding whether to book.",
      },
      {
        slug: "return", question: "Can I request a return trip or travel with luggage?",
        answer: "Yes. Include your return date and time, the number of travelers and how much luggage you’ll bring. Mention any vehicle preference so the team can check what may be available.",
        action: actions.quote,
      },
    ],
  },
  {
    id: "support", name: "Support", icon: Headphones,
    summary: "Account access and trip issues", title: "Help with your account or trip",
    items: [
      {
        slug: "contact", question: "How do I contact rider support?",
        answer: "Open the contact form and choose Rider support for account, trip or payment questions. You can also use in-app support where available.",
        action: actions.contact,
      },
      {
        slug: "details", question: "What information should I include?",
        answer: "Include the email on your account, your trip or payment reference, the date and approximate time, and a short description of what happened. Add pickup or destination details if they help explain the issue. Leave out passwords, verification codes and full card numbers.",
      },
      {
        slug: "refund", question: "Where can I get help with a refund?",
        answer: "Select Rider support on the contact form. Include your trip or transaction reference, the date, the amount and why you’re asking for a review.",
        action: actions.contact,
      },
      {
        slug: "sign-in", question: "What if I cannot sign in?",
        answer: "Choose Rider support and include the email address or phone number linked to your account. Explain where sign-in failed. Keep your password and verification codes private, and avoid creating a second account.",
        action: actions.contact,
      },
      {
        slug: "hours", question: "Is support available 24/7?",
        answer: "Support hours and response times vary. You may have to wait for a reply. If you’re in immediate danger, call local emergency services right away.",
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

export default function RiderFaqPage() {
  return (
    <MarketingLayout>
      <div className="rf-page" id="rider-faq">
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
        <a className="rf-skip" href="#questions">Skip to rider questions</a>
        <section className="rf-hero" aria-labelledby="rf-title">
          <div className="rf-scene">
            <Image src={hero} priority sizes="100vw" width={1672} height={941}
              alt="An AkiGO driver helping a rider beside a car in Orlando" />
          </div>
          <div className="site-container">
            <div className="rf-intro">
              <nav aria-label="Breadcrumb" className="rf-path">
                <a href="/help">Help Center</a><ChevronRight size={16} aria-hidden="true" />
                <span aria-current="page">Rider FAQ</span>
              </nav>
              <h1 id="rf-title">Answers for every{" "}<br /><span>part of your ride.</span></h1>
              <form role="search" className="rf-search rf-js" aria-label="Rider FAQ" action="#questions">
                <Search size={23} aria-hidden="true" />
                <input id="rf-query" type="search" maxLength={120} autoComplete="off" spellCheck="false"
                  aria-label="Search rider questions and answers" placeholder="Search rider questions" />
                <button type="button" className="rf-clear" hidden aria-label="Clear search"><X aria-hidden="true" size={19}/></button>
                <button type="submit" className="rf-submit" aria-label="Search rider questions">
                  <span>Search</span><ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </form>
              <div className="rf-fast">
                <div className="rf-shortcuts">
                  <span>Quick links</span>
                  <a href="#booking-schedule">Schedule a ride</a>
                  <a href="#payments-refunds">Refunds</a>
                  <a href="#support-sign-in">Sign-in help</a>
                </div>
                <a className="rf-view" href="#questions" hidden><span /> <ArrowDown size={16} aria-hidden="true" /></a>
                <span className="rf-sr" role="status" aria-atomic="true" id="rf-status" />
              </div>
            </div>
          </div>
        </section>

        <section className="site-container rf-guide" aria-labelledby="topics">
          <div className="rf-guide-title">
            <h2 id="topics" tabIndex={-1}>Browse by topic</h2>
            <a href="#questions">All {questions.length} questions <ArrowDown aria-hidden="true" size={17}/></a>
          </div>
          <nav className="rf-topics" aria-label="Browse rider topics">
            {topics.map(({ id, name, summary }) => (
              <a key={id} href={`#${id}`} className="rf-topic">
                <div className="rf-photo">
                  <Image alt="" unoptimized src={`/images/faq/rider-topics/${id}.webp`} width={616} height={308} />
                </div>
                <div className="rf-topic-body">
                  <h3>{name}<ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" /></h3>
                  <p>{summary}</p>
                </div>
              </a>
            ))}
          </nav>
          <p className="rf-note">Ride options, prices, payment methods and support can vary by location.</p>
          <aside className="rf-quote" aria-labelledby="rf-quote-title">
            <Route size={32} aria-hidden="true" />
            <div>
              <h3 id="rf-quote-title">Going beyond your city?</h3>
              <p>Share your route and travel date for a personalized quote. The form won’t charge you or reserve a ride.</p>
            </div>
            <a className="rf-button" href={actions.quote.url}>Request a quote <ArrowRight size={18} aria-hidden="true" /></a>
          </aside>
        </section>

        <div className="rf-rule">
          <section className="site-container rf-reader" aria-labelledby="questions">
            <div className="rf-toolbar">
              <h2 id="questions" tabIndex={-1}>Rider FAQs</h2>
              <div className="rf-tools rf-js">
                <button type="button" className="rf-showall" hidden>Clear search</button>
                <button type="button" className="rf-expand">Expand all</button>
                <button type="button" className="rf-print"><Printer size={16} aria-hidden="true" /> Print all</button>
              </div>
            </div>
            <div className="rf-empty" hidden>
              <h3>Try a different search</h3>
              <p>Use a shorter phrase like “refund” or “pickup”, or browse all eight topics.</p>
              <a className="rf-button" href="#topics">Browse all topics <ArrowUp size={17} aria-hidden="true" /></a>
            </div>
            <div className="rf-columns">
              <nav className="rf-index" aria-label="Jump to a rider FAQ section">
                {topics.map(({ id, name, icon: Icon, items }) => (
                  <a key={id} href={`#${id}`}>
                    <Icon size={19} aria-hidden="true"/>{name}<span>{items.length}</span>
                  </a>
                ))}
                <a href="#rider-faq" className="rf-back"><ArrowUp size={17} aria-hidden="true" />Back to top</a>
              </nav>
              <div className="rf-results">
                {topics.map(({ id, name, title, items, icon: Icon }) => (
                  <section key={id} id={id} className="rf-section" aria-labelledby={id + "-heading"} tabIndex={-1}>
                    <div className="rf-head">
                      <Icon size={21} aria-hidden="true" />
                      <h3 id={id + "-heading"}>{title}</h3>
                    </div>
                    <div className="rf-answers">
                      {items.map(({ slug, question, answer, action }) => (
                        <details key={slug} id={id + "-" + slug} data-category={name}>
                          <summary>
                            <span>{question}</span>
                            <Plus size={18} className="rf-plus" aria-hidden="true" />
                            <Minus size={18} className="rf-minus" aria-hidden="true" />
                          </summary>
                          <div className="rf-answer">
                            <p>{answer}</p>
                            <div className="rf-links">
                              {action && <a href={action.url}>{action.text} <ArrowRight size={16} aria-hidden="true" /></a>}
                              <a href={`#${id}-${slug}`} className="rf-permalink" aria-label={`Link to this answer — ${question}`}>
                                <Link2 size={16} aria-hidden="true"/>Link to this answer
                              </a>
                            </div>
                          </div>
                        </details>
                      ))}
                    </div>
                    <a className="rf-mobile-up" href="#topics"><ArrowUp size={16} aria-hidden="true"/>All topics</a>
                  </section>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="site-container rf-help" aria-labelledby="rf-help-heading">
          <div>
            <h2 id="rf-help-heading">Still need help?</h2>
            <p>Choose <strong>Rider support</strong> on the contact form for trip, account or payment questions. Include your trip reference if you have one.</p>
          </div>
          <div className="rf-help-links">
            <a className="rf-button" href={actions.contact.url}>Contact AkiGO <ArrowRight aria-hidden="true" size={18} /></a>
            <a className="rf-button rf-secondary" href="/safety-center"><ShieldCheck aria-hidden="true" size={18}/> Safety Center</a>
          </div>
        </section>
        <RiderFaq />
      </div>
    </MarketingLayout>
  );
}
