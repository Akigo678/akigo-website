import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Building2, CalendarClock, ChevronRight, CircleHelp, CreditCard,
  Handshake, Headphones, Link2, Minus, PackageCheck, Plus, Printer, Search, Store, Users, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import BusinessFaq from "./BusinessFaq";
import "./business-faq.css";

const hero = "/images/faq/akigo-business-faq-hero.png";
const title = "Business FAQ";
const description = "Find answers about partnering with AkiGO, setting up your business account, managing deliveries and scheduled rides, billing, team access and support.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/faq/business" },
  openGraph: {
    title: "AkiGO Business FAQ", description, url: "/faq/business", siteName: "AkiGO", type: "website",
    images: [{ url: hero, alt: "A business owner and an AkiGO representative reviewing a tablet together" }],
  },
  twitter: { card: "summary_large_image", title: "AkiGO Business FAQ", description, images: [hero] },
};

const actions = {
  partner: { text: "Open the partnership form", url: "/partners" },
  business: { text: "Explore business services", url: "/business" },
  terms: { text: "Read the business terms", url: "/terms#business-terms" },
  contact: { text: "Open the contact form", url: "/contact#contact-form" },
  delivery: { text: "Explore delivery services", url: "/deliver" },
  items: { text: "Check the prohibited items list", url: "/community-guidelines#prohibited-items" },
  delivery_terms: { text: "Read the delivery terms", url: "/terms#delivery-terms" },
  billing: { text: "Get help with payments", url: "/help#payments-help" },
  help: { text: "Visit business help", url: "/help#business-help" },
  safety: { text: "Report a non-emergency safety concern", url: "/contact?inquiry=safety#contact-form" },
};

type Topic = {
  id: string;
  name: string;
  icon: typeof Store;
  summary: string;
  title: string;
  items: { slug: string; question: string; answer: string; action?: { text: string; url: string } }[];
};

const topics: Topic[] = [
  {
    id: "partnership-process", name: "Partnership process", icon: Handshake,
    summary: "Apply and learn what happens next.", title: "Partnership process",
    items: [
      {
        slug: "start", question: "How do I express interest in partnering with AkiGO?",
        answer: "Open the partnership form and tell us about your organization, city and state. Describe what you need, where you need it and how often. For example, a restaurant could list its pickup locations and typical number of lunch deliveries.",
        action: actions.partner,
      },
      {
        slug: "terms", question: "Does submitting the form create a partnership?",
        answer: "No. The form lets AkiGO know you’re interested. It doesn’t open an account, confirm pricing, guarantee service or create a business agreement.",
        action: actions.terms,
      },
      {
        slug: "review", question: "What happens after I submit partnership interest?",
        answer: "AkiGO reviews the service you need, the locations you listed and the number of requests you expect. The team may follow up about timing, special handling or technical requirements. To ask about an existing submission, choose Business partnership on the contact form.",
        action: actions.contact,
      },
      {
        slug: "time", question: "How long does partnership review take?",
        answer: "There’s no fixed review time. It depends on local coverage, the complexity of your request and whether the team needs more information. Include a preferred start date if you have one.",
      },
      {
        slug: "eligibility", question: "Can AkiGO support every organization type?",
        answer: "AkiGO can’t support every type of request. Eligibility depends on local coverage, the service you need and any safety or legal requirements. Describe special handling or access needs when you apply.",
        action: actions.business,
      },
      {
        slug: "market", question: "Can I register interest before my market launches?",
        answer: "Yes. You can share your locations and expected needs before AkiGO launches in your area. Registering interest doesn’t guarantee a launch date or a place in the launch.",
        action: actions.partner,
      },
    ],
  },
  {
    id: "account-setup", name: "Account setup", icon: Store,
    summary: "Set up locations and contacts.", title: "Account setup",
    items: [
      {
        slug: "info", question: "What information is needed to set up a business account?",
        answer: "Have your organization’s legal name, primary contact, service locations and expected needs ready. During setup, AkiGO may also ask who needs access, who handles billing and what instructions drivers should follow.",
      },
      {
        slug: "locations", question: "Can one account manage multiple locations?",
        answer: "Yes, if your account supports multiple locations. List each site during setup and confirm which addresses AkiGO has approved before requesting service.",
      },
      {
        slug: "instructions", question: "Can different locations have different contacts or instructions?",
        answer: "Where this option is available, give each site its own contact, phone number and instructions. For example, one store may use the front counter while another uses a loading entrance.",
      },
      {
        slug: "activation", question: "When does a business account become active?",
        answer: "AkiGO must complete its review and confirm that your locations and services are eligible. Finish any required account setup, agreements and verification steps, then wait for activation before placing requests.",
      },
      {
        slug: "edit", question: "Can account information be changed later?",
        answer: "An account administrator can update the details your account allows, such as contacts or pickup instructions. Changes to legal or billing information may need review. For help, choose General support on the contact form.",
        action: actions.contact,
      },
    ],
  },
  {
    id: "delivery-requests", name: "Delivery requests", icon: PackageCheck,
    summary: "Check items, tracking and delivery proof.", title: "Delivery requests",
    items: [
      {
        slug: "types", question: "What types of delivery requests may be supported?",
        answer: "Depending on your market and account, eligible local deliveries may include prepared meals, retail orders, documents and packages. Check that the item and any handling requirements are supported before placing the request.",
        action: actions.delivery,
      },
      {
        slug: "info", question: "What information is needed for a delivery request?",
        answer: "Provide both addresses, a contact and phone number at each end, and the pickup time. Describe the contents, size and handling needs. Add details such as a suite number or which entrance to use.",
      },
      {
        slug: "track", question: "Can I track a delivery?",
        answer: "Open the delivery request and look for status updates. Where tracking is available, you may see when a courier is assigned, when the item is picked up and when it arrives. If an update is missing, choose Delivery support and include the request number.",
        action: actions.contact,
      },
      {
        slug: "proof", question: "Can I request proof of delivery?",
        answer: "Check which proof options your account offers before you send the item. Depending on the delivery, the record may include a completion update, a photo, a signature or confirmation from the recipient.",
      },
      {
        slug: "prohibited", question: "What items are prohibited?",
        answer: "Do not send illegal goods, weapons or hazardous materials. Restrictions can also apply to cash, regulated products and high-value items. Check the prohibited items list before requesting a pickup.",
        action: actions.items,
      },
      {
        slug: "failed", question: "What happens if a delivery cannot be completed?",
        answer: "Check the request for updates and make sure the pickup and drop-off contacts are reachable. The courier or support team may try to reach you and follow the applicable return instructions. If you need help, choose Delivery support and provide the request number.",
        action: actions.delivery_terms,
      },
    ],
  },
  {
    id: "scheduled-transportation", name: "Scheduled transportation", icon: CalendarClock,
    summary: "Plan ahead or change a request.", title: "Scheduled transportation",
    items: [
      {
        slug: "advance", question: "Can a business schedule transportation in advance?",
        answer: "Yes, if scheduling is enabled for your account, service and area. Select an available date and time, check the pickup details and review the request before submitting it.",
      },
      {
        slug: "recurring", question: "Can we create recurring requests?",
        answer: "Some accounts support repeat rides or deliveries. Ask whether your route and frequency are eligible. For a new partnership, include the days, times and locations you need in the form.",
        action: actions.partner,
      },
      {
        slug: "window", question: "How far in advance can requests be scheduled?",
        answer: "Use the available dates and times shown when you create a request. How far ahead you can schedule depends on the service, market and account.",
      },
      {
        slug: "assignment", question: "Does scheduling guarantee a driver?",
        answer: "No. Scheduling records your requested time. A driver still needs to be available and assigned. Check the request status before relying on a pickup.",
      },
      {
        slug: "change", question: "Can a scheduled request be changed or cancelled?",
        answer: "Open the scheduled request to see whether you can edit or cancel it. Your options depend on the time remaining, whether a driver is assigned and your business terms. Review any charges before confirming a change.",
        action: actions.terms,
      },
    ],
  },
  {
    id: "billing", name: "Billing", icon: CreditCard,
    summary: "Review charges, invoices and disputes.", title: "Billing",
    items: [
      {
        slug: "methods", question: "What business payment methods may be supported?",
        answer: "Depending on your account, you may be able to use an eligible card, a wallet balance or an approved business billing arrangement. Check the payment options available for your request.",
      },
      {
        slug: "timing", question: "When is a business request charged?",
        answer: "AkiGO may authorize an amount before pickup and finalize the charge after the request ends. A pending authorization can differ from the final amount. Check the completed request and your billing records.",
        action: actions.billing,
      },
      {
        slug: "invoices", question: "Can we receive invoices or billing records?",
        answer: "Check the billing records in your business account. Depending on your setup, you may have access to receipts, statements or invoices. If a record is missing, ask your billing administrator or choose General support and include the date and request number.",
        action: actions.contact,
      },
      {
        slug: "multiple", question: "Can one account use multiple payment methods?",
        answer: "Some accounts allow more than one approved payment method. Your role and company policy determine which methods you can use. Check the selected method before confirming each request.",
      },
      {
        slug: "disputes", question: "How are billing disputes handled?",
        answer: "Choose General support on the contact form. Provide your organization’s name, request number, charge date and amount. Explain what looks wrong so the team can review it. Leave out full card numbers and security codes.",
        action: actions.contact,
      },
      {
        slug: "adjustments", question: "Can charges be adjusted after completion?",
        answer: "Yes. Waiting time, a route change, a cancellation, an approved fee, a refund or a correction can change the final amount. Compare the charge with the completed request and report any difference you can’t explain.",
        action: actions.billing,
      },
    ],
  },
  {
    id: "team-access", name: "Team access", icon: Users,
    summary: "Manage staff roles and permissions.", title: "Team access",
    items: [
      {
        slug: "users", question: "Can multiple employees use one business account?",
        answer: "Yes, if team access is enabled. Each employee should sign in with their own login linked to the business account. An administrator can assign access based on what each person needs to do.",
      },
      {
        slug: "roles", question: "What roles may be available?",
        answer: "Roles depend on your setup. For example, a requester might book rides, a dispatcher might manage deliveries and a billing user might review charges. Other roles may include administrator, viewer and support contact.",
      },
      {
        slug: "limits", question: "Can access be limited by location or function?",
        answer: "Where these controls are available, an administrator can limit access to a location or task. For example, a store manager could see requests for one branch while a billing user reviews charges across several locations.",
      },
      {
        slug: "manage", question: "Who can add or remove users?",
        answer: "An authorized account administrator manages users. Ask the administrator to add or remove the person, check their assigned locations and complete any required verification.",
      },
      {
        slug: "leaves", question: "What should we do when an employee leaves?",
        answer: "Ask an administrator to disable the employee’s access promptly and review active sessions. Reassign any open requests and update the contact details for locations and billing.",
      },
      {
        slug: "passwords", question: "Should employees share passwords?",
        answer: "No. Give each employee an individual login and the permissions they need. This lets your administrator remove one person’s access without disrupting the rest of the team. Never share verification codes.",
      },
    ],
  },
  {
    id: "support", name: "Support", icon: Headphones,
    summary: "Get help with a request or account.", title: "Business support",
    items: [
      {
        slug: "contact", question: "How do I contact business support?",
        answer: "On the contact form, choose General support for account or billing questions, Delivery support for a delivery, or Business partnership to follow up on a partnership inquiry. For a new partnership, use the partnership form.",
        action: actions.contact,
      },
      {
        slug: "info", question: "What information should I include?",
        answer: "Include your organization’s name, account email, location, date and any request or charge number. Describe what happened and what you expected. Remove private information from screenshots and leave out passwords, verification codes and full card numbers.",
        action: actions.contact,
      },
      {
        slug: "safety", question: "How do I report a safety concern?",
        answer: "If anyone is in immediate danger, call local emergency services right away. In the U.S., call 911. For a non-emergency, use Safety support and include the request number, time, location and a description of what happened.",
        action: actions.safety,
      },
      {
        slug: "sign-in", question: "What if a team member cannot sign in?",
        answer: "Have an administrator check that the person’s access is active and the email address and role are correct. If sign-in still fails, choose General support and describe the error. Never send passwords or verification codes.",
        action: actions.contact,
      },
      {
        slug: "hours", question: "Is business support available 24/7?",
        answer: "Support hours and response times vary. Check your business account or the Help Center for available options. For an emergency, call local emergency services immediately.",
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

function shortTopic(name: string) {
  if (name === "Partnership process") return "Partnerships";
  if (name === "Delivery requests") return "Deliveries";
  if (name === "Scheduled transportation") return "Scheduling";
  return name;
}

export default function BusinessFaqPage() {
  return (
    <MarketingLayout>
      <div className="bf-page" id="business-faq">
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
        <a className="bf-skip" href="#questions">Skip to business questions</a>
        <section className="bf-hero" aria-labelledby="bf-title">
          <div className="bf-scene">
            <Image src={hero} priority sizes="100vw" width={1672} height={941}
              alt="A business owner and an AkiGO representative reviewing a tablet together" />
          </div>
          <div className="site-container">
            <div className="bf-intro">
              <nav aria-label="Breadcrumb" className="bf-path">
                <a href="/help">Help Center</a><ChevronRight size={16} aria-hidden="true" />
                <span aria-current="page">Business FAQ</span>
              </nav>
              <h1 id="bf-title">Answers for{" "}<br /><span>your business.</span></h1>
              <form role="search" className="bf-search bf-js" aria-label="Business FAQ" action="#questions">
                <Search size={23} aria-hidden="true" />
                <input id="bf-query" type="search" maxLength={120} autoComplete="off" spellCheck="false"
                  aria-label="Search business questions and answers" placeholder="Search business FAQs" />
                <button type="button" className="bf-clear" hidden aria-label="Clear search"><X aria-hidden="true" size={19}/></button>
                <button type="submit" className="bf-submit" aria-label="Search business questions">
                  <span>Search</span><ArrowRight size={19} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </form>
              <div className="bf-fast">
                <div className="bf-shortcuts">
                  <span>Quick links</span>
                  <a href="#partnership-process-start">Partnerships</a>
                  <a href="#delivery-requests-track">Track delivery</a>
                  <a href="#billing-invoices">Invoices</a>
                </div>
                <a className="bf-view" href="#questions" hidden><span /> <ArrowDown size={16} aria-hidden="true" /></a>
                <span className="bf-sr" role="status" aria-atomic="true" id="bf-status" />
              </div>
            </div>
          </div>
        </section>

        <section className="site-container bf-guide" aria-labelledby="topics">
          <div className="bf-guide-title">
            <h2 id="topics" tabIndex={-1}>Browse by topic</h2>
            <a href="#questions">All {questions.length} questions <ArrowDown aria-hidden="true" size={17}/></a>
          </div>
          <nav className="bf-topics" aria-label="Browse business topics">
            {topics.map(({ id, name, summary }) => (
              <a key={id} href={`#${id}`} className="bf-topic">
                <div className="bf-photo">
                  <Image alt="" unoptimized src={`/images/faq/business-topics/${id}.webp`} width={616} height={308} />
                </div>
                <div className="bf-topic-body">
                  <h3>{shortTopic(name)}<ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" /></h3>
                  <p>{summary}</p>
                </div>
              </a>
            ))}
            <a className="bf-invite" href={actions.partner.url}>
              <Building2 size={34} strokeWidth={1.8} aria-hidden="true" />
              <h3>Partner with AkiGO</h3>
              <span>Open form <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" /></span>
            </a>
          </nav>
          <p className="bf-note">Services, account features, payment options and support vary by market.</p>
        </section>

        <div className="bf-rule">
          <section className="site-container bf-reader" aria-labelledby="questions">
            <div className="bf-toolbar">
              <h2 id="questions" tabIndex={-1}>Business FAQs</h2>
              <div className="bf-tools bf-js">
                <button type="button" className="bf-showall" hidden>Clear search</button>
                <button type="button" className="bf-expand">Expand all</button>
                <button type="button" className="bf-print"><Printer size={16} aria-hidden="true" /> Print all</button>
              </div>
            </div>
            <div className="bf-empty" hidden>
              <h3>Try a different search</h3>
              <p>Use a shorter phrase like “invoice” or “tracking”, or browse all seven topics.</p>
              <a className="bf-button" href="#topics">Browse all topics <ArrowUp size={17} aria-hidden="true" /></a>
            </div>
            <div className="bf-columns">
              <nav className="bf-index" aria-label="Jump to a business FAQ section">
                {topics.map(({ id, name, icon: Icon, items }) => (
                  <a key={id} href={`#${id}`}>
                    <Icon size={19} aria-hidden="true"/>{shortTopic(name)}<span>{items.length}</span>
                  </a>
                ))}
                <a href="#business-faq" className="bf-back"><ArrowUp size={17} aria-hidden="true" />Back to top</a>
              </nav>
              <div className="bf-results">
                {topics.map(({ id, name, title, items, icon: Icon }) => (
                  <section key={id} id={id} className="bf-section" aria-labelledby={id + "-heading"} tabIndex={-1}>
                    <div className="bf-head">
                      <Icon size={21} aria-hidden="true" />
                      <h3 id={id + "-heading"}>{title}</h3>
                    </div>
                    <div className="bf-answers">
                      {items.map(({ slug, question, answer, action }) => (
                        <details key={slug} id={id + "-" + slug} data-category={name}>
                          <summary>
                            <span>{question}</span>
                            <Plus size={18} className="bf-plus" aria-hidden="true" />
                            <Minus size={18} className="bf-minus" aria-hidden="true" />
                          </summary>
                          <div className="bf-answer">
                            <p>{answer}</p>
                            <div className="bf-links">
                              {action && <a href={action.url}>{action.text} <ArrowRight size={16} aria-hidden="true" /></a>}
                              <a href={`#${id}-${slug}`} className="bf-permalink" aria-label={`Link to this answer — ${question}`}>
                                <Link2 size={16} aria-hidden="true"/>Link to this answer
                              </a>
                            </div>
                          </div>
                        </details>
                      ))}
                    </div>
                    <a className="bf-mobile-up" href="#topics"><ArrowUp size={16} aria-hidden="true"/>All topics</a>
                  </section>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="site-container bf-help" aria-labelledby="bf-help-heading">
          <div>
            <h2 id="bf-help-heading">Still need help?</h2>
            <p>For account or billing questions, choose <strong>General support</strong> on the contact form. For help with a delivery, choose <strong>Delivery support</strong> and include the request number if you have it.</p>
          </div>
          <div className="bf-help-links">
            <a className="bf-button" href={actions.contact.url}>Contact AkiGO <ArrowRight aria-hidden="true" size={18} /></a>
            <a className="bf-button bf-secondary" href="/help#business-help"><CircleHelp aria-hidden="true" size={18}/> Visit Help Center</a>
          </div>
        </section>
        <BusinessFaq />
      </div>
    </MarketingLayout>
  );
}
