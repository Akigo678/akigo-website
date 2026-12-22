import type { Metadata } from "next";
import CookiePreferences from "../cookies/CookiePreferences";
import Link from "next/link";
import {
  ArrowDown, ArrowDownRight, ArrowRight, Building2, ChevronDown, CreditCard, Link2,
  List, MapPinned, Printer, Search, ShieldCheck, Smartphone, Users, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import PrivacyReader from "./PrivacyReader";
import "./privacy-reader.css";

const EFFECTIVE_DATE = "July 31, 2026";
const LAST_UPDATED = "December 22, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "See how AkiGO uses trip, delivery and account information. Manage saved website preferences, ask a question or submit a privacy request.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | AkiGO",
    description: "Learn about AkiGO’s data practices and manage your privacy choices.",
    type: "website",
    url: "/privacy",
  },
};

const tableOfContents = [
  { id: "scope", label: "1. Scope of This Policy" },
  { id: "information-collected", label: "2. Information We Collect" },
  { id: "location-data", label: "3. Location and Journey Data" },
  { id: "driver-data", label: "4. Driver and Courier Information" },
  { id: "business-data", label: "5. Business and Merchant Information" },
  { id: "payments", label: "6. Payment and Financial Information" },
  { id: "communications", label: "7. Communications and Support" },
  { id: "automatic-data", label: "8. Device and Automatic Data" },
  { id: "cookies", label: "9. Cookies and Similar Technologies" },
  { id: "uses", label: "10. How We Use Information" },
  { id: "sharing", label: "11. How We Share Information" },
  { id: "sale-sharing", label: "12. Sale and Targeted Advertising" },
  { id: "retention", label: "13. Data Retention" },
  { id: "security", label: "14. Data Security" },
  { id: "choices", label: "15. Your Choices and Controls" },
  { id: "rights", label: "16. Privacy Rights" },
  { id: "sensitive-data", label: "17. Sensitive Personal Information" },
  { id: "children", label: "18. Children’s Privacy" },
  { id: "third-party", label: "19. Third-Party Services" },
  { id: "international", label: "20. International Data Transfers" },
  { id: "changes", label: "21. Changes to This Policy" },
  { id: "contact", label: "22. Contact Us" },
];

const privacyForm = "/contact?inquiry=privacy#contact-form";
const chapters: Record<string, [string, string, string]> = {
  scope: ["01–05", "Data we collect", "journey"],
  payments: ["06–09", "Payments and devices", "payment"],
  uses: ["10–14", "Use and protection", "shield"],
  choices: ["15–22", "Your rights and choices", "rights"],
};
function PrivacySection({
  id, number, title, children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  const chapter = chapters[id];
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + "-title"} className="akp-section">
      {chapter && (
        <div className="akp-banner">
          <img
            src={"/images/privacy/" + chapter[2] + ".webp"}
            width="506" height="378" alt="" loading={id === "scope" ? "eager" : "lazy"}
          />
          <div>
            <p>Sections {chapter[0]}</p>
            <strong>{chapter[1]}</strong>
          </div>
        </div>
      )}
      <div className="akp-content">
        <div className="akp-head">
          <h2 id={id + "-title"}>
            <span>{number.padStart(2,"0")}</span>
            {title}
          </h2>
          <a className="akp-link" href={"#" + id} title="Link to this section"
             aria-label={"Link to section " + number + ", " + title}>
            <Link2 size={19} aria-hidden="true" />
          </a>
        </div>
        <div className="akp-body">{children}</div>
      </div>
    </section>
  );
}

function PrivacyList({ children }: { children: React.ReactNode }) {
  return <ul>{children}</ul>;
}

function PrivacyItem({ children }: { children: React.ReactNode }) {
  return <li>{children}</li>;
}

export default function PrivacyPage() {
  return (
    <MarketingLayout>
      <div className="akp-page" lang="en">
        <section className="akp-hero" aria-labelledby="privacy-heading">
          <div className="akp-scene">
            <img
              src="/images/privacy/akigo-privacy-office.png"
              width="1672" height="941" fetchPriority="high"
              alt="Two people reviewing account security settings at a computer"
            />
            <div className="site-container">
              <div className="akp-lead">
                <div className="akp-tag"><ShieldCheck size={17} aria-hidden="true" /> AkiGO privacy</div>
                <h1 id="privacy-heading" className="font-display">Privacy <span>Policy.</span></h1>
                <p>
                  Learn how AkiGO handles your information when you plan a ride,
                  make a delivery, run a business or contact us. You can review
                  your saved settings and ask us about your data here.
                </p>
                <div className="akp-actions">
                  <a href="#policy" className="akp-button">Read the Policy <ArrowDown size={18} aria-hidden="true" /></a>
                  <a href="#choices" className="akp-button akp-secondary">Privacy choices <ArrowDown size={18} aria-hidden="true" /></a>
                </div>
                <div className="akp-dates">
                  <span>Effective: {EFFECTIVE_DATE}</span>
                  <span>Last updated: {LAST_UPDATED}</span>
                </div>
              </div>
            </div>
          </div>
          <nav className="site-container akp-topics" aria-label="Explore data categories">
            {[
              { icon: Users, label: "Account data", id: "information-collected" },
              { icon: MapPinned, label: "Location data", id: "location-data" },
              { icon: CreditCard, label: "Payment data", id: "payments" },
              { icon: Smartphone, label: "Device data", id: "automatic-data" },
              { icon: ShieldCheck, label: "Safety data", id: "communications" },
              { icon: Building2, label: "Business data", id: "business-data" },
            ].map(({ icon: Icon, label, id }) => (
              <a key={id} href={"#" + id}>
                <Icon aria-hidden="true" size={21} /> {label} <ArrowDownRight aria-hidden="true" size={15} />
              </a>
            ))}
          </nav>
        </section>

        <section id="policy" tabIndex={-1} className="akp-reader" aria-label="Privacy Policy">
          <div className="site-container akp-shell">
            <PrivacyReader />
            <aside className="akp-side">
              <div className="akp-tools">
                <div className="akp-name">
                  <List aria-hidden="true" size={21} /> Contents
                </div>
                <button type="button" className="akp-toggle" aria-expanded="false" aria-controls="akp-menu">
                  <List aria-hidden="true" size={20} /> Contents <ChevronDown aria-hidden="true" size={15} />
                </button>
                <span className="akp-place"><span>01</span> / {tableOfContents.length}</span>
                <button type="button" className="akp-print" aria-label="Print or save as PDF" title="Print or save as PDF">
                  <Printer size={18} aria-hidden="true" />
                </button>
              </div>
              <div className="akp-menu" id="akp-menu">
                <div role="search" className="akp-search">
                  <Search size={17} aria-hidden="true" />
                  <input aria-label="Search the policy" placeholder="Search the policy" type="search"
                         maxLength={120} autoComplete="off" enterKeyHint="search" aria-controls="akp-index" />
                  <button type="button" className="akp-clear" aria-label="Clear search" hidden>
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <div role="status" className="akp-results" aria-live="polite" />
                <nav className="akp-index" id="akp-index" aria-label="Privacy Policy sections">
                  {tableOfContents.map(({id,label}, i) => (
                    <a key={id} aria-label={label} href={"#" + id}>
                      <span>{String(i+1).padStart(2,"0")}</span>
                      {label.replace(/^\d+\. /,"")}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
            <article className="akp-doc" aria-label="Full Privacy Policy">
              <div className="akp-print-heading">
                <strong>AkiGO Technologies LLC</strong>
                <p>Privacy Policy</p>
                <span>Effective {EFFECTIVE_DATE} · Last updated {LAST_UPDATED}</span>
              </div>
              <p className="akp-intro">
                This policy explains how AkiGO Technologies LLC (“AkiGO,” “we,” “us” or “our”)
                collects, uses, shares and protects personal information. It excludes information
                covered only by a separate privacy notice or agreement.
              </p>
              <nav aria-label="Privacy shortcuts" className="akp-shortcuts">
                <a href="#choices">Saved choices <ArrowDown size={15} aria-hidden="true" /></a>
                <Link href={privacyForm}>Privacy request <ArrowRight size={15} aria-hidden="true" /></Link>
                <Link href="/delete-account">Account deletion <ArrowRight size={15} aria-hidden="true" /></Link>
              </nav>
              <PrivacySection id="scope" number="1" title="Scope of This Policy">
                <p>
                  This policy covers our websites, apps, rides, deliveries, driver and courier services,
                  business and merchant tools, payments, administration, safety features, support and
                  other services that link here. We call these the “Platform.”
                </p>
                <p>
                  It applies to riders, drivers, couriers, delivery customers, businesses, merchants,
                  visitors, applicants, prospective partners and anyone else whose information we process.
                  Separate notices may apply to employees, job applicants, contractors, healthcare programs
                  and enterprise customers.
                </p>
                <p>Our <Link href="/terms">Terms of Service</Link> explain the rules for using AkiGO.</p>
              </PrivacySection>

              <PrivacySection id="information-collected" number="2" title="Information We Collect">
                <p>
                  What we collect depends on the service you use. We may receive information from you,
                  people who arrange a ride or delivery for you, your device, and providers that help
                  us verify details or complete a transaction.
                </p>
                <PrivacyList>
                  <PrivacyItem><strong>Account details</strong> may include your name, username, phone number, email, profile photo, date of birth, account ID and sign-in information.</PrivacyItem>
                  <PrivacyItem><strong>Trip and delivery records</strong> may include pickup and drop-off locations, route, timing, service type, passenger or item details, instructions, status and proof of completion.</PrivacyItem>
                  <PrivacyItem><strong>Location data</strong> may include approximate or precise coordinates, route progress and background location when permitted.</PrivacyItem>
                  <PrivacyItem><strong>Payments and earnings</strong> may include transactions, wallet activity, refunds, tips, fees, taxes and payouts.</PrivacyItem>
                  <PrivacyItem><strong>Driver and business records</strong> may include licenses, vehicle documents, eligibility checks, team permissions, orders and billing details.</PrivacyItem>
                  <PrivacyItem><strong>Messages and forms</strong> may include contact details, references, requests, ratings, photos, recordings, reports and attachments you provide.</PrivacyItem>
                  <PrivacyItem><strong>Career inquiries</strong> may include your city, state, area of interest, work experience and any portfolio or résumé link you share.</PrivacyItem>
                  <PrivacyItem><strong>Technical data</strong> may include device, browser, network, usage, security and diagnostic information.</PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection id="location-data" number="3" title="Location and Journey Data">
                <p>
                  Riders can enter pickup and destination addresses and allow device location to improve
                  pickup accuracy. When drivers or couriers go online, receive offers, navigate or complete
                  a trip, the app may use foreground or background location, subject to permissions.
                  This may also support safety checks and recovery after an interruption.
                </p>
                <p>
                  We may use locations to find available services, calculate routes, distances, prices
                  and arrival times, match requests, track progress, confirm pickups or drop-offs,
                  detect fraud and investigate incidents.
                </p>
                <p>
                  On the website, you can select a city manually. If you ask us to find your city and
                  grant location access, we can send coordinates to a location service for that lookup.
                  The <a href="#choices">saved city</a> and your device’s permission to share location
                  are separate settings. Change permissions in your browser or device settings.
                  Turning off location can affect features that rely on it.
                </p>
              </PrivacySection>

              <PrivacySection id="driver-data" number="4" title="Driver and Courier Information">
                <p>
                  To review eligibility, manage driver and courier accounts, support safety and
                  handle payments, we may collect or receive the following information.
                </p>
                <PrivacyList>
                  <PrivacyItem>Identity documents, driver’s license, photograph, address, date of birth and contact details.</PrivacyItem>
                  <PrivacyItem>Vehicle make, model, year, color, license plate, registration, inspections and insurance.</PrivacyItem>
                  <PrivacyItem>Identity, background, driving record, eligibility and fraud check results from authorized providers.</PrivacyItem>
                  <PrivacyItem>Tax forms, earnings, payout details and bank or debit card information handled by payment providers.</PrivacyItem>
                  <PrivacyItem>Online status, offers accepted or declined, navigation, trip and delivery performance, safety reports, support and account reviews.</PrivacyItem>
                </PrivacyList>
                <p>We may ask for updated documents or review eligibility again when permitted or required.</p>
              </PrivacySection>

              <PrivacySection id="business-data" number="5" title="Business and Merchant Information">
                <p>
                  When a business contacts us or uses our services, we may collect information about
                  the organization, its representatives and the work it requests.
                </p>
                <PrivacyList>
                  <PrivacyItem>Business name, addresses, contacts, ownership, registration, licenses and tax identifiers.</PrivacyItem>
                  <PrivacyItem>Team members’ names, roles, account activity, permissions and assigned locations.</PrivacyItem>
                  <PrivacyItem>Banking, payouts, billing, invoices, transactions, orders, inventory, menus, products and deliveries.</PrivacyItem>
                  <PrivacyItem>Scheduled requests, support cases, compliance documents, agreements and partnership discussions.</PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection id="payments" number="6" title="Payment and Financial Information">
                <p>
                  AkiGO and its payment providers may process card or bank account information, billing
                  addresses, payment tokens, transaction IDs, wallet balances, charges, refunds, tips,
                  fees, payouts and tax details.
                </p>
                <p>
                  A payment processor may collect and store full card or bank details directly. In those
                  cases, we may receive only the payment type, last four digits, a token, status and
                  transaction result.
                </p>
                <p>
                  We use financial information to process payments and payouts, prevent fraud, resolve
                  disputes, maintain records and meet legal obligations.
                </p>
              </PrivacySection>

              <PrivacySection id="communications" number="7" title="Communications and Support">
                <p>
                  When you message another participant or contact us, we may collect messages, emails,
                  support chats, call details, safety reports, incident descriptions, attachments, photos,
                  reviews, ratings and feedback. If you submit a website form, we may use the contact
                  information, inquiry type, reference and message you provide to review and answer it.
                </p>
                <p>
                  Where permitted by law and clearly disclosed, communications may be monitored or
                  recorded for safety, service quality, fraud prevention, dispute resolution, training
                  or support. Any call recording is subject to applicable notice and consent requirements.
                </p>
              </PrivacySection>

              <PrivacySection id="automatic-data" number="8" title="Device and Automatically Collected Data">
                <p>When you use AkiGO, we and our service providers may automatically receive information about your visit or app session.</p>
                <PrivacyList>
                  <PrivacyItem>Device model, operating system, app version, browser, language, settings, identifiers and notification tokens.</PrivacyItem>
                  <PrivacyItem>IP address, network, carrier, connection status and approximate location inferred from your network.</PrivacyItem>
                  <PrivacyItem>Features used, screens viewed, clicks, session times, navigation paths and referrals.</PrivacyItem>
                  <PrivacyItem>Crash logs, speed and reliability measurements, errors, diagnostics, security events and signs of fraud.</PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection id="cookies" number="9" title="Cookies and Similar Technologies">
                <p>
                  Websites can use cookies, browser storage, pixels and software tools to remember
                  preferences, operate features, protect forms, measure performance or understand usage.
                  Two examples on AkiGO are your website preferences and a temporary ride draft.
                </p>
                <PrivacyList>
                  <PrivacyItem>
                    <strong>Language and city.</strong> If you choose a language (English or Spanish) or a city in the footer, the website saves that choice in local storage. New city records
                    contain the city, state, state code and country. Older records may include coordinates.
                    You can <a href="#choices">reset a saved choice</a> at any time.
                  </PrivacyItem>
                  <PrivacyItem>
                    <strong>Ride planner.</strong> When you open ride options, the planner saves your pickup,
                    drop-off and expiration time in this tab’s session storage. It can reuse that draft
                    for up to 10 minutes. See <a href="#retention">when the addresses are cleared</a>.
                  </PrivacyItem>
                </PrivacyList>
                <p>
                  The <Link href="/cookies#preferences">Cookie Policy</Link> explains what we save.
                  You can also <Link href="/cookies#manage">manage saved choices</Link> or
                  review your <Link href="/cookies#browser-controls">browser settings</Link>.
                </p>
              </PrivacySection>

              <PrivacySection id="uses" number="10" title="How We Use Information">
                <p>We use information to operate AkiGO and support the people who use it. Depending on the service, we may use it for any of these tasks.</p>
                <PrivacyList>
                  <PrivacyItem>Create, authenticate, secure and support accounts.</PrivacyItem>
                  <PrivacyItem>Match riders, drivers, couriers, customers and merchants, plan routes, track progress and provide business tools.</PrivacyItem>
                  <PrivacyItem>Estimate prices, distance and time, determine availability and eligibility, and calculate fees, incentives, payments and payouts.</PrivacyItem>
                  <PrivacyItem>Send receipts, service updates, security notices, safety alerts, policy updates and marketing messages where permitted.</PrivacyItem>
                  <PrivacyItem>Respond to questions, privacy requests, applications and business inquiries.</PrivacyItem>
                  <PrivacyItem>Verify identities, documents, vehicles, insurance, tax details and business records.</PrivacyItem>
                  <PrivacyItem>Investigate and prevent fraud, unauthorized access, payment risks, unsafe conduct and violations.</PrivacyItem>
                  <PrivacyItem>Test features, analyze performance, fix errors and develop services.</PrivacyItem>
                  <PrivacyItem>Meet legal obligations, enforce agreements, protect rights and respond to lawful requests.</PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection id="sharing" number="11" title="How We Share Information">
                <p>
                  We may share information needed for a service with the people involved. For example,
                  a driver may see a pickup location, a rider may see a driver’s name and vehicle, and a
                  courier may see delivery instructions. When you choose to share a journey, a trusted
                  contact may receive trip details and progress updates.
                </p>
                <p>Depending on the service, we may also share relevant information with these recipients.</p>
                <PrivacyList>
                  <PrivacyItem>Customers, merchants and businesses arranging or fulfilling a request.</PrivacyItem>
                  <PrivacyItem>Payment processors, banks, card networks, payout providers and fraud prevention services.</PrivacyItem>
                  <PrivacyItem>Providers of maps, navigation, communications, hosting, analytics, security, support, identity verification and background checks.</PrivacyItem>
                  <PrivacyItem>Insurers, claims administrators, professional advisers, auditors and compliance providers.</PrivacyItem>
                  <PrivacyItem>Courts, regulators, government agencies, law enforcement or other parties when required or allowed by law.</PrivacyItem>
                  <PrivacyItem>Parties to a merger, acquisition, financing, restructuring, asset sale or similar transaction, subject to appropriate protections.</PrivacyItem>
                  <PrivacyItem>Others you ask us to share with or authorize to receive your information.</PrivacyItem>
                </PrivacyList>
                <p>Service providers may process information on our behalf for the work they perform. See <a href="#third-party">examples of these services</a>.</p>
              </PrivacySection>

              <PrivacySection id="sale-sharing" number="12" title="Sale, Sharing, and Targeted Advertising">
                <p>
                  AkiGO does not intend to sell personal information for money. We have no current plans
                  to use cross-site advertising, remarketing or behavioral advertising cookies on our
                  marketing website. Some laws define selling or sharing more broadly and may cover
                  certain advertising or analytics activities even when no money changes hands.
                </p>
                <p>
                  Where required, we will offer an opt-out for covered sales, sharing or targeted
                  advertising and honor recognized opt-out signals such as Global Privacy Control.
                  To ask about a specific use or make a request, use our <Link href={privacyForm}>privacy request form</Link>.
                  Resetting a saved city or language only changes that browser setting.
                </p>
              </PrivacySection>

              <PrivacySection id="retention" number="13" title="Data Retention">
                <p>
                  <strong>On this browser.</strong> A saved language or city has no fixed expiration.
                  It can stay until you replace it, reset it or your browser clears the data.
                  A ride draft expires after 10 minutes. Its addresses may remain in session storage
                  until the draft is cleared, another draft replaces it or the tab’s session ends.
                </p>
                <p>
                  <strong>Records we hold.</strong> We retain information for as long as reasonably
                  necessary to provide services, manage accounts, process transactions, prevent fraud,
                  investigate safety incidents, resolve disputes, enforce agreements and meet legal,
                  tax, accounting, insurance and regulatory obligations.
                </p>
                <p>
                  Account, transaction, payment, safety, driver, tax and legal records may need to be
                  kept longer than usage or marketing data. Clearing your browser leaves records
                  already sent to AkiGO in place. See <Link href="/delete-account">what account deletion covers</Link>.
                </p>
              </PrivacySection>

              <PrivacySection id="security" number="14" title="Data Security">
                <p>
                  Safeguards may include authentication, access based on job responsibilities,
                  encryption during transmission, restrictions on system changes, logging, monitoring,
                  vendor reviews, incident response, backups and secure development practices.
                  No method of sending or storing information is completely risk-free.
                </p>
                <p>
                  Keep your devices, passwords and verification codes secure. If you suspect someone
                  else has accessed your account, <Link href="/contact#contact-form">contact AkiGO support</Link>.
                </p>
              </PrivacySection>

              <PrivacySection id="choices" number="15" title="Your Choices and Controls">
                <p>
                  Reset the language or location saved in this browser. Each button clears one choice.
                  Your ride draft, account and submitted requests stay the same.
                </p>
                <CookiePreferences />
                <p>
                  Choose a new language or city in the <a href="#website-preferences">website footer</a>.
                  To block cookies or clear other site data, use your <Link href="/cookies#browser-controls">browser settings</Link>.
                </p>
                <PrivacyList>
                  <PrivacyItem><strong>Profile.</strong> Update available account details in the app. You can also <Link href={privacyForm}>request a correction</Link>.</PrivacyItem>
                  <PrivacyItem><strong>Device permissions.</strong> Manage location, notifications, camera, microphone, photos and contacts in your device settings. Some features need permission to work.</PrivacyItem>
                  <PrivacyItem><strong>Promotions.</strong> Use the unsubscribe link or communication settings provided with promotional messages.</PrivacyItem>
                  <PrivacyItem><strong>Account deletion.</strong> Follow the <Link id="privacy-delete-path" href="/delete-account">account deletion instructions</Link> to start in the Rider app or request help without it. Outstanding obligations or required records may affect what we can delete.</PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection id="rights" number="16" title="Privacy Rights">
                <p>Depending on where you live and which exceptions apply, you may be able to make the following requests.</p>
                <PrivacyList>
                  <PrivacyItem>Find out whether we process your information and ask about the categories, sources, purposes and recipients.</PrivacyItem>
                  <PrivacyItem>Access your information or receive a copy in a usable, portable format.</PrivacyItem>
                  <PrivacyItem>Correct inaccurate details or ask us to delete personal information.</PrivacyItem>
                  <PrivacyItem>Opt out of covered sales, sharing, targeted advertising or certain types of profiling.</PrivacyItem>
                  <PrivacyItem>Limit certain uses or disclosures of sensitive personal information.</PrivacyItem>
                  <PrivacyItem>Appeal a decision if we deny a request and an appeal is available.</PrivacyItem>
                </PrivacyList>
                <p>
                  <Link href={privacyForm}>Submit a privacy request</Link> and describe what you want us to
                  review. For an appeal, identify the earlier decision and explain why you want us to
                  reconsider it. If you are an authorized agent, say that you are acting for someone else.
                </p>
                <p>
                  We may need to verify your identity or an agent’s authority where permitted.
                  AkiGO will not unlawfully discriminate against you for exercising privacy rights.
                </p>
              </PrivacySection>

              <PrivacySection id="sensitive-data" number="17" title="Sensitive Personal Information">
                <p>
                  Precise location, identity documents, driver’s license details, financial data,
                  login credentials, background checks, safety reports and accessibility or
                  accommodation information may be sensitive under applicable law.
                </p>
                <p>
                  We use sensitive information only as reasonably necessary to provide services,
                  verify eligibility, process payments and payouts, protect users, prevent fraud,
                  meet legal obligations, support accommodations and operate authorized features.
                </p>
                <p>
                  Where consent is required, you can <Link href={privacyForm}>ask about withdrawing consent</Link>
                  {" "}or limiting how we use or disclose your information. You can also turn off location
                  access in your device settings.
                </p>
              </PrivacySection>

              <PrivacySection id="children" number="18" title="Children’s Privacy">
                <p>
                  AkiGO is not directed to children under thirteen. We do not knowingly collect
                  personal information directly from children under thirteen without legally required
                  parental consent.
                </p>
                <p>
                  Where a service allows an adult to arrange a ride or other service involving a minor,
                  the adult is responsible for supervision and for following child safety, restraint
                  and account rules.
                </p>
                <p>
                  If you think we received a child’s information in error, <Link href={privacyForm}>let us know</Link>.
                  If we learn we collected a child’s information in violation of applicable law, we will
                  take reasonable steps to delete it or otherwise address the issue.
                </p>
              </PrivacySection>

              <PrivacySection id="third-party" number="19" title="Third-Party Services">
                <p>Which providers receive information depends on the features you use. Here are examples from the website.</p>
                <PrivacyList>
                  <PrivacyItem><strong>Google Firebase App Hosting</strong> handles requests for the pages and files that make up this website.</PrivacyItem>
                  <PrivacyItem><strong>Google Places</strong> may receive the address text you enter and a selected city and state to suggest matching places. <strong>Google Maps</strong> can display a route for a ride estimate.</PrivacyItem>
                  <PrivacyItem><strong>Cloudflare Turnstile</strong> may check browser and device signals for automated requests when you look up an address or request a ride estimate.</PrivacyItem>
                </PrivacyList>
                <p>
                  Other services may involve app stores, payment processors, banks, communications,
                  analytics, identity and background checks, insurance, cloud services, merchants
                  or business partners. Independent services may handle data under their own privacy
                  policies. We do not control those practices.
                </p>
                <p>Learn more in the <Link href="/cookies#third-parties">Cookie Policy section on other providers</Link>.</p>
              </PrivacySection>

              <PrivacySection id="international" number="20" title="International Data Transfers">
                <p>
                  AkiGO is based in the United States. If your information moves from another country
                  to the United States or elsewhere, different privacy laws may apply.
                </p>
                <p>
                  If we offer services outside the United States, we will put any required transfer
                  mechanisms, notices, contracts and safeguards in place before processing covered
                  information.
                </p>
              </PrivacySection>

              <PrivacySection id="changes" number="21" title="Changes to This Policy">
                <p>
                  We may revise this policy when our services, technology, data practices, providers,
                  legal obligations or operations change. The “Last updated” date at the top shows
                  when we last revised it.
                </p>
                <p>
                  Where required, we will provide additional notice or obtain consent before making
                  material changes to how we use information already collected.
                </p>
              </PrivacySection>

              <PrivacySection id="contact" number="22" title="Contact Us">
                <p>
                  Use the <Link href={privacyForm} id="privacy-contact-path">privacy request form</Link>
                  {" "}to contact AkiGO Technologies LLC. Choose “Privacy Request” if it is not already
                  selected. Enter your name and email, then describe what you want us to review.
                  Include a trip, delivery or account reference only if it helps identify the issue.
                </p>
                <p>
                  Review the consent statement and submit the form. We may need to verify your
                  identity before acting on your request. Keep passwords, verification codes,
                  identity documents, bank details and full payment card numbers out of your message.
                </p>
              </PrivacySection>
              <div className="akp-end">
                <a href="#policy">Back to the beginning <ArrowRight aria-hidden="true" size={16} /></a>
                <Link href={privacyForm}>Submit a privacy request <ArrowRight aria-hidden="true" size={16} /></Link>
              </div>
            </article>
          </div>
        </section>

        <section className="akp-principles" aria-labelledby="privacy-principles">
          <div className="site-container">
            <p className="akp-overline">Privacy guide</p>
            <h2 id="privacy-principles" className="font-display">Find answers about your data.</h2>
            <div className="akp-cards">
              {[
                {
                  photo: "collect", id: "information-collected",
                  title: "What we collect",
                  text: "See what you share when you request a ride, create an account or contact us.",
                },
                {
                  photo: "access", id: "security",
                  title: "Account security",
                  text: "Learn how to protect your account and where to report unexpected access.",
                },
                {
                  photo: "explain", id: "rights",
                  title: "Your privacy rights",
                  text: "Find out how to ask for a copy, correct a detail or appeal a decision.",
                },
                {
                  photo: "retain", id: "retention",
                  title: "Data retention",
                  text: "Check when a ride draft expires and why some records may stay on file.",
                },
              ].map(({ photo, id, title, text }) => (
                <a className="akp-card" key={photo} href={"#" + id}>
                  <img src={"/images/privacy/" + photo + ".webp"} loading="lazy" width="506" height="378" alt="" />
                  <div>
                    <h3 className="font-display">{title} <ArrowRight size={18} aria-hidden="true" /></h3>
                    <p>{text}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="privacy-questions" className="site-container akp-request">
          <div>
            <p className="akp-overline">Privacy questions</p>
            <h2 className="font-display" id="privacy-questions">Have a question about your data?</h2>
            <p>Ask for a copy, correct your details or request deletion through our contact form.</p>
          </div>
          <Link href={privacyForm} className="akp-button">
            Submit a privacy request <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </MarketingLayout>
  );
}
