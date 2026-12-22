import type { Metadata } from "next";
import Image from "next/image";
import {
  AlertTriangle, ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Ban, CalendarClock, ChevronRight, CircleHelp,
  Headphones, Link2, MapPinned, MessageCircle, Minus, PackageCheck, Plus, Printer, RefreshCcw, Search, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import DeliveryFaq from "./DeliveryFaq";
import "./delivery-faq.css";

const hero = "/images/faq/akigo-delivery-faq-hero.webp";
const title = "Delivery FAQ";
const description = "Check what you can send with AkiGO, schedule a pickup, track a delivery or get help with a missed drop-off, a damaged item or a refund.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/faq/delivery" },
  openGraph: {
    title: "AkiGO Delivery FAQ", description, url: "/faq/delivery", siteName: "AkiGO", type: "website",
    images: [{ url: hero, alt: "An AkiGO courier handing a package to a customer at her front door" }],
  },
  twitter: { card: "summary_large_image", title: "AkiGO Delivery FAQ", description, images: [hero] },
};

const actions = {
  deliver: { text: "Explore AkiGO delivery", url: "/deliver" },
  delivery_terms: { text: "Read delivery terms", url: "/terms#delivery-terms" },
  items: { text: "Review prohibited items", url: "/community-guidelines#prohibited-items" },
  contact: { text: "Open the contact form", url: "/contact#contact-form" },
  business: { text: "See business delivery FAQs", url: "/faq/business#delivery-requests" },
  return_terms: { text: "Read cancellation and refund terms", url: "/terms#cancellations" },
  billing: { text: "Get help with payments", url: "/help#payments-help" },
  safety: { text: "Report a non-emergency safety concern", url: "/contact?inquiry=safety#contact-form" },
  safety_info: { text: "Visit the Safety Center", url: "/safety" },
  help: { text: "Visit delivery help", url: "/help#delivery-help" },
};

type Topic = {
  id: string;
  name: string;
  icon: typeof PackageCheck;
  summary: string;
  items: { slug: string; question: string; answer: string; action?: { text: string; url: string } }[];
};

const topics: Topic[] = [
  {
    id: "eligible-items", name: "Eligible items", icon: PackageCheck,
    summary: "Check size limits and how to pack.",
    items: [
      {
        slug: "send", question: "What can I send with AkiGO?",
        answer: "Meals from participating restaurants, retail purchases, everyday packages and approved documents may qualify. Check the delivery options for your location and item before requesting a pickup.",
        action: actions.deliver,
      },
      {
        slug: "meals", question: "Can AkiGO deliver restaurant meals?",
        answer: "Participating restaurants can offer meal delivery in areas where the service is active. Check the options for your address.",
      },
      {
        slug: "documents", question: "Can I send documents or business materials?",
        answer: "Approved documents and business materials may qualify. If an item needs special handling, check with support before you send it.",
        action: actions.business,
      },
      {
        slug: "limits", question: "Are there size or weight limits?",
        answer: "Yes. Limits depend on the item, vehicle and service. Check the limits shown for your request. If you’re unsure, choose Delivery support on the contact form and include the package dimensions and weight.",
        action: actions.contact,
      },
      {
        slug: "fragile", question: "Can fragile or temperature-sensitive items be delivered?",
        answer: "Check whether the service can handle the item before sending it. Standard delivery doesn’t guarantee refrigeration or special handling.",
        action: actions.delivery_terms,
      },
      {
        slug: "packaging", question: "Who is responsible for packaging the item?",
        answer: "The sender or business usually packs, seals and labels the item. Secure anything that could shift or spill. Add pickup and drop-off instructions to the request.",
      },
    ],
  },
  {
    id: "prohibited-items", name: "Prohibited items", icon: Ban,
    summary: "Find out what you can’t send.",
    items: [
      {
        slug: "restrictions", question: "What items are prohibited?",
        answer: "Do not send illegal or stolen goods. Weapons, hazardous materials, live animals and cash are among the items restricted or prohibited by AkiGO. Check the list before arranging a pickup.",
        action: actions.items,
      },
      {
        slug: "medication", question: "Can I send prescription medication?",
        answer: "Only if AkiGO explicitly approves that service for your item and location. Keep prescription medication out of standard packages.",
        action: actions.items,
      },
      {
        slug: "age-checks", question: "Can alcohol or age-restricted products be delivered?",
        answer: "Only when AkiGO expressly allows that product and the service can meet the required age and identity checks.",
        action: actions.delivery_terms,
      },
      {
        slug: "valuables", question: "Can I send cash, gift cards, or highly valuable items?",
        answer: "Cash, gift cards and valuables may be restricted. Confirm eligibility with support before you arrange a pickup.",
        action: actions.items,
      },
      {
        slug: "discovery", question: "What happens if a prohibited item is discovered?",
        answer: "AkiGO may decline or cancel the request, hold or return the item, or ask for more information. The next steps depend on the item and the circumstances.",
        action: actions.delivery_terms,
      },
    ],
  },
  {
    id: "tracking", name: "Tracking", icon: MapPinned,
    summary: "Follow a package from pickup to drop-off.",
    items: [
      {
        slug: "status", question: "Can I track a delivery in real time?",
        answer: "Open the delivery in the app to check its status. If live tracking is available, you’ll also see the courier’s latest location as the delivery progresses.",
      },
      {
        slug: "start", question: "When does tracking begin?",
        answer: "Updates can begin after a courier accepts the request or AkiGO assigns one. The details you see depend on the delivery stage.",
      },
      {
        slug: "location", question: "Why has the courier location stopped updating?",
        answer: "A weak signal or a GPS delay can leave the map out of date. Check the most recent status update. If the location stays the same and the delivery is late, choose Delivery support and include your delivery reference.",
        action: actions.contact,
      },
      {
        slug: "proof", question: "How will I know the delivery was completed?",
        answer: "Look for a completed status in your delivery details. Depending on the type of delivery, you may also see a photo, signature or drop-off note.",
      },
      {
        slug: "updates", question: "Can the sender and recipient both receive updates?",
        answer: "That depends on your delivery settings, the contact information you provided and the sharing options available for the request.",
      },
    ],
  },
  {
    id: "scheduling", name: "Scheduling", icon: CalendarClock,
    summary: "Plan a pickup or change a time.",
    items: [
      {
        slug: "advance", question: "Can I schedule a delivery in advance?",
        answer: "When scheduling is available, choose a future pickup date and time before submitting the request. Check that someone will be ready to hand over the item during that window.",
      },
      {
        slug: "window", question: "How far in advance can I schedule?",
        answer: "Check the pickup windows shown for your request. Times depend on the delivery type, location, business hours and courier availability.",
      },
      {
        slug: "courier", question: "Does scheduling guarantee a courier?",
        answer: "No. Scheduling lets you submit the request early. A courier still needs to be available in your area.",
      },
      {
        slug: "change", question: "Can I edit or cancel a scheduled delivery?",
        answer: "Open the request to see your options. Changes depend on timing, whether a courier has been assigned and whether pickup has started. Check for fees before canceling.",
        action: actions.return_terms,
      },
      {
        slug: "recurring", question: "Can businesses create recurring deliveries?",
        answer: "Some approved business accounts may have recurring pickup options. Ask AkiGO about the schedule and service area your team needs.",
        action: actions.business,
      },
    ],
  },
  {
    id: "failed-delivery", name: "Failed deliveries", icon: AlertTriangle,
    summary: "Get help with a missed drop-off or damage.",
    items: [
      {
        slug: "reasons", question: "Why might a delivery fail?",
        answer: "Common reasons include an incorrect address, a closed business, missing access instructions or a recipient who can’t be reached.",
        action: actions.help,
      },
      {
        slug: "unavailable", question: "What does the courier do if the recipient is unavailable?",
        answer: "The courier may try to contact the recipient and follow the approved drop-off instructions. If the handoff fails, check the delivery status or contact support for next steps.",
      },
      {
        slug: "return", question: "Will the item be returned to the pickup location?",
        answer: "That depends on the item, your instructions and the available return options. Check for any return fee before confirming a return.",
        action: actions.delivery_terms,
      },
      {
        slug: "unattended", question: "Can a courier leave the item unattended?",
        answer: "Only when the delivery instructions and item rules allow it. Some deliveries require the recipient to confirm the handoff.",
      },
      {
        slug: "damage", question: "What if the item is damaged during delivery?",
        answer: "Keep the packaging and take photos of the item and the damage. Choose Delivery support on the contact form. Include your delivery reference and describe what happened. Keep the photos for follow-up.",
        action: actions.contact,
      },
      {
        slug: "wrong-address", question: "What if the delivery address is wrong?",
        answer: "Open the delivery right away and look for an option to edit the address. If you can’t edit it, choose Delivery support on the contact form. Changes after pickup may be limited or affect the price.",
        action: actions.contact,
      },
    ],
  },
  {
    id: "refunds", name: "Refunds", icon: RefreshCcw,
    summary: "Check fees or ask for a charge review.",
    items: [
      {
        slug: "request", question: "When might a delivery refund be available?",
        answer: "AkiGO reviews refund requests based on what happened, the delivery status, payment method, timing and applicable terms. To request a review, choose Delivery support and include your delivery reference, the date and a brief explanation.",
        action: actions.contact,
      },
      {
        slug: "unassigned", question: "Will I receive a full refund if no courier is assigned?",
        answer: "An unfulfilled request may qualify for a refund or the release of a payment hold. If the payment still shows as pending, ask Delivery support to check whether the amount was collected.",
        action: actions.return_terms,
      },
      {
        slug: "fees", question: "Are cancellation fees possible?",
        answer: "Yes. A fee may apply depending on when you cancel, whether a courier was assigned and how far preparation or pickup has progressed.",
        action: actions.return_terms,
      },
      {
        slug: "timing", question: "How long does a refund take?",
        answer: "Once a refund is approved, the time it takes to appear depends on your payment method, bank or payment provider.",
        action: actions.billing,
      },
      {
        slug: "dispute", question: "What if I disagree with a charge?",
        answer: "Choose Delivery support on the contact form. Include your delivery reference, the date, the amount and why you think the charge is incorrect. Leave out your full card number and security code.",
        action: actions.contact,
      },
    ],
  },
  {
    id: "support", name: "Support", icon: Headphones,
    summary: "Contact the team or report a concern.",
    items: [
      {
        slug: "contact", question: "How do I contact delivery support?",
        answer: "Open the contact form and select Delivery support under Inquiry type. Include the delivery reference if you have one. You can also open the delivery in the app and use the help option if it’s available.",
        action: actions.contact,
      },
      {
        slug: "details", question: "What information should I provide?",
        answer: "Share the delivery reference, date and a short description of what happened. Keep any photos or messages for follow-up. Never share passwords, verification codes or full card numbers.",
        action: actions.safety_info,
      },
      {
        slug: "emergency", question: "What should I do in an emergency?",
        answer: "If anyone is in immediate danger, call local emergency services right away. In the U.S., call 911. Once you’re safe, you can use Safety support to report the incident to AkiGO.",
        action: actions.safety,
      },
      {
        slug: "address", question: "Can support change an active delivery address?",
        answer: "Contact Delivery support as soon as possible. A change depends on the courier’s location, the stage of the delivery and whether the new address is in the service area.",
        action: actions.contact,
      },
      {
        slug: "hours", question: "Is delivery support available 24/7?",
        answer: "Support hours and contact options can vary. Check the Help Center or your active delivery for the options available to you.",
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

export default function DeliveryFaqPage() {
  return (
    <MarketingLayout>
      <div className="dl-page" id="delivery-faq">
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
        <a className="dl-skip" href="#questions">Skip to delivery questions</a>
        <section className="dl-hero" aria-labelledby="dl-title">
          <div className="dl-scene">
            <Image src={hero} priority sizes="100vw" width={1672} height={941}
              alt="An AkiGO courier handing a package to a customer at her front door" />
          </div>
          <div className="site-container">
            <div className="dl-intro">
              <nav aria-label="Breadcrumb" className="dl-path">
                <a href="/help">Help Center</a><ChevronRight size={16} aria-hidden="true" />
                <span aria-current="page">Delivery FAQ</span>
              </nav>
              <h1 id="dl-title">Answers for{" "}<br /><span>your delivery.</span></h1>
              <form role="search" className="dl-search dl-js" aria-label="Delivery FAQ" action="#questions">
                <Search size={23} aria-hidden="true" />
                <input id="dl-query" type="search" maxLength={120} autoComplete="off" spellCheck="false"
                  aria-label="Search delivery questions and answers" placeholder="Search delivery FAQs" />
                <button type="button" className="dl-clear" hidden aria-label="Clear search"><X aria-hidden="true" size={19}/></button>
                <button type="submit" className="dl-submit" aria-label="Search delivery questions">
                  <span>Search</span><ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </form>
              <div className="dl-fast">
                <div className="dl-shortcuts">
                  <span>Quick links</span>
                  <a href="#eligible-items-send">What can I send?</a>
                  <a href="#tracking-status">Tracking</a>
                  <a href="#refunds-request">Refunds</a>
                </div>
                <a className="dl-view" href="#questions" hidden><span /> <ArrowDown size={16} aria-hidden="true" /></a>
                <span className="dl-sr" role="status" aria-atomic="true" id="dl-status" />
              </div>
            </div>
          </div>
        </section>

        <section className="site-container dl-guide" aria-labelledby="topics">
          <div className="dl-guide-title" id="delivery-topics" tabIndex={-1}>
            <h2 id="topics" tabIndex={-1}>Browse by topic</h2>
            <a href="#questions">All {questions.length} questions <ArrowDown aria-hidden="true" size={17}/></a>
          </div>
          <nav className="dl-topics" aria-label="Browse delivery topics">
            {topics.map(({ id, name, summary }) => (
              <a key={id} href={`#${id}`} className="dl-topic">
                <div className="dl-photo">
                  <Image alt="" unoptimized src={`/images/faq/delivery-topics/${id}.webp`} width={616} height={308} />
                </div>
                <div className="dl-topic-body">
                  <h3>{name}<ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" /></h3>
                  <p>{summary}</p>
                </div>
              </a>
            ))}
            <a className="dl-invite" href={actions.contact.url}>
              <MessageCircle size={34} strokeWidth={1.8} aria-hidden="true" />
              <h3>Contact AkiGO</h3>
              <span>Open form <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" /></span>
            </a>
          </nav>
          <p className="dl-note">Delivery options vary by location and item.{" "}
            <a href="/deliver">Back to delivery <ArrowRight size={15} aria-hidden="true" /></a></p>
        </section>

        <div className="dl-rule">
          <section className="site-container dl-reader" aria-labelledby="questions">
            <div className="dl-toolbar">
              <h2 id="questions" tabIndex={-1}>Delivery FAQs</h2>
              <div className="dl-tools dl-js">
                <button type="button" className="dl-showall" hidden>Clear search</button>
                <button type="button" className="dl-expand">Expand all</button>
                <button type="button" className="dl-print"><Printer size={16} aria-hidden="true" /> Print all</button>
              </div>
            </div>
            <div className="dl-empty" hidden>
              <h3>Try a different search</h3>
              <p>Use a shorter phrase like “refund” or “tracking”, or browse all seven topics.</p>
              <a className="dl-button" href="#topics">Browse all topics <ArrowUp size={17} aria-hidden="true" /></a>
            </div>
            <div className="dl-columns">
              <nav className="dl-index" aria-label="Jump to a delivery FAQ section">
                {topics.map(({ id, name, icon: Icon, items }) => (
                  <a key={id} href={`#${id}`}>
                    <Icon size={19} aria-hidden="true"/>{name}<span>{items.length}</span>
                  </a>
                ))}
                <a href="#delivery-faq" className="dl-back"><ArrowUp size={17} aria-hidden="true" />Back to top</a>
              </nav>
              <div className="dl-results">
                {topics.map(({ id, name, items, icon: Icon }) => (
                  <section key={id} id={id} className="dl-section" aria-labelledby={"topic-" + id} tabIndex={-1}>
                    <div className="dl-head">
                      <Icon size={21} aria-hidden="true" />
                      <h3 id={"topic-" + id} tabIndex={-1}>{name}</h3>
                    </div>
                    <div className="dl-answers">
                      {items.map(({ slug, question, answer, action }) => (
                        <details key={slug} id={id + "-" + slug} data-category={name}>
                          <summary>
                            <span>{question}</span>
                            <Plus size={18} className="dl-plus" aria-hidden="true" />
                            <Minus size={18} className="dl-minus" aria-hidden="true" />
                          </summary>
                          <div className="dl-answer">
                            <p>{answer}</p>
                            <div className="dl-links">
                              {action && <a href={action.url}>{action.text} <ArrowRight size={16} aria-hidden="true" /></a>}
                              <a href={`#${id}-${slug}`} className="dl-permalink" aria-label={`Link to this answer — ${question}`}>
                                <Link2 size={16} aria-hidden="true"/>Link to this answer
                              </a>
                            </div>
                          </div>
                        </details>
                      ))}
                    </div>
                    <a className="dl-mobile-up" href="#topics"><ArrowUp size={16} aria-hidden="true"/>All topics</a>
                  </section>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="site-container dl-help" aria-labelledby="dl-help-heading">
          <div>
            <h2 id="dl-help-heading">Still need help?</h2>
            <p>Choose <strong>Delivery support</strong> on the contact form. Include your delivery reference, the date and what happened so the team can find the right order.</p>
          </div>
          <div className="dl-help-links">
            <a className="dl-button" href={actions.contact.url}>Contact AkiGO <ArrowRight aria-hidden="true" size={18} /></a>
            <a className="dl-button dl-secondary" href="/help#delivery-help"><CircleHelp aria-hidden="true" size={18}/> Visit Help Center</a>
          </div>
        </section>
        <DeliveryFaq />
      </div>
    </MarketingLayout>
  );
}
