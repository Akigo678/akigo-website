import Link from "next/link";
import {
  ArrowDown, ArrowDownRight, ArrowRight, Building2, ChevronDown, CreditCard, Link2,
  List, MapPinned, Printer, Search, ShieldCheck, Smartphone, Users, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import PrivacyReader from "./PrivacyReader";
import "./privacy-reader.css";

const EFFECTIVE_DATE = "July 31, 2026";
const LAST_UPDATED = "July 31, 2026";
const CONTACT_EMAIL = "akigo678@gmail.com";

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
      <div className="akp-page">
                <section className="akp-hero" aria-labelledby="privacy-heading">
          <div className="akp-scene">
            <img
              src="/images/privacy/akigo-privacy-office.png"
              width="1672" height="941" fetchPriority="high"
              alt="AkiGO privacy team reviewing account security safeguards in a bright office"
            />
            <div className="site-container">
              <div className="akp-lead">
                <div className="akp-tag"><ShieldCheck size={17} aria-hidden="true" /> AkiGO privacy</div>
                <h1 id="privacy-heading" className="font-display">Privacy <span>Policy.</span></h1>
                <p>
                  This Policy explains how AkiGO collects, uses, shares, retains,
                  and protects information across our websites, rider and driver
                  applications, delivery services, business tools, payments,
                  safety systems, and support experiences.
                </p>
                <div className="akp-actions">
                  <a href="#policy" className="akp-button">Read the Policy <ArrowDown size={18} aria-hidden="true" /></a>
                  <Link href="/terms" className="akp-button akp-secondary">Terms of Service <ArrowRight size={18} aria-hidden="true" /></Link>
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

{/* POLICY CONTENT */}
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
                  AkiGO Technologies LLC (“AkiGO,” “we,” “us,” or “our”)
                  respects your privacy. This Policy describes our information
                  practices when you access or use the AkiGO Platform. It does
                  not apply to information handled solely under a separate
                  privacy notice or agreement.
                </p>
              <PrivacySection id="scope" number="1" title="Scope of This Policy">
                <p>
                  This Privacy Policy applies to AkiGO websites, mobile
                  applications, rider services, driver and courier services,
                  delivery services, business and merchant tools, administrative
                  systems, customer support, safety workflows, marketing pages,
                  and related services that link to this Policy (collectively,
                  the “Platform”).
                </p>

                <p>
                  This Policy applies to riders, drivers, couriers, delivery
                  customers, merchants, business users, website visitors,
                  applicants, prospective partners, support contacts, and other
                  individuals whose information AkiGO processes.
                </p>

                <p>
                  Separate notices may apply to employees, job applicants,
                  contractors, healthcare programs, enterprise customers, or
                  other specialized relationships.
                </p>
              </PrivacySection>

              <PrivacySection
                id="information-collected"
                number="2"
                title="Information We Collect"
              >
                <p>
                  The information we collect depends on how you interact with
                  AkiGO. Categories may include:
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Account and identity information, such as name, username,
                    email address, telephone number, profile image, date of
                    birth, authentication information, and account identifiers.
                  </PrivacyItem>
                  <PrivacyItem>
                    Ride and delivery information, such as pickup, destination,
                    route, requested service, passenger or item details,
                    instructions, timestamps, status, communications, and
                    completion records.
                  </PrivacyItem>
                  <PrivacyItem>
                    Location information, including precise or approximate
                    device location, driver location, courier location, pickup
                    and drop-off coordinates, route progress, and background
                    location where enabled and permitted.
                  </PrivacyItem>
                  <PrivacyItem>
                    Payment and transaction information, including payment
                    method details handled by payment providers, wallet
                    activity, charges, refunds, tips, payouts, taxes, and
                    transaction history.
                  </PrivacyItem>
                  <PrivacyItem>
                    Driver, courier, vehicle, and eligibility information,
                    including licenses, registrations, insurance, vehicle
                    details, background-review information, tax information, and
                    uploaded documents.
                  </PrivacyItem>
                  <PrivacyItem>
                    Business and merchant information, including organization,
                    ownership, location, team, tax, banking, inventory, menu,
                    order, and operational information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Communications, support requests, safety reports, ratings,
                    reviews, photographs, recordings, attachments, and feedback.
                  </PrivacyItem>
                  <PrivacyItem>
                    Device, browser, network, application, usage, security,
                    diagnostics, and analytics information.
                  </PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection
                id="location-data"
                number="3"
                title="Location and Journey Data"
              >
                <p>
                  Location is central to transportation and delivery services.
                  Depending on your role, device settings, permissions, and
                  active service, AkiGO may collect precise or approximate
                  location information.
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Riders may provide pickup and destination locations and may
                    permit device location to improve pickup accuracy.
                  </PrivacyItem>
                  <PrivacyItem>
                    Drivers and couriers may provide foreground and background
                    location while online, receiving offers, navigating,
                    completing services, or supporting safety and recovery
                    workflows.
                  </PrivacyItem>
                  <PrivacyItem>
                    Location data may be used to calculate routes, distance,
                    estimated time, eligibility, pricing inputs, dispatch
                    recommendations, pickup and drop-off status, safety events,
                    fraud signals, and support investigations.
                  </PrivacyItem>
                </PrivacyList>

                <p>
                  You can control device-level location permissions, but
                  disabling required location access may prevent certain
                  Platform features from working.
                </p>
              </PrivacySection>

              <PrivacySection
                id="driver-data"
                number="4"
                title="Driver and Courier Information"
              >
                <p>
                  For driver and courier onboarding, eligibility, safety,
                  compliance, payment, and account management, AkiGO may collect
                  or receive:
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Driver’s license, identity document, photograph, address,
                    date of birth, and contact information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Vehicle make, model, year, color, license plate,
                    registration, inspection, and insurance information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Background, motor-vehicle, identity, eligibility, and fraud
                    review results obtained from authorized service providers.
                  </PrivacyItem>
                  <PrivacyItem>
                    Tax forms, payout information, bank or debit-card
                    information processed by payment providers, and earnings
                    records.
                  </PrivacyItem>
                  <PrivacyItem>
                    Online status, offer activity, acceptance or decline events,
                    navigation, trip and delivery performance, safety reports,
                    support activity, and account-review history.
                  </PrivacyItem>
                </PrivacyList>

                <p>
                  AkiGO may periodically request updated documents or re-review
                  eligibility when permitted or required.
                </p>
              </PrivacySection>

              <PrivacySection
                id="business-data"
                number="5"
                title="Business and Merchant Information"
              >
                <p>
                  AkiGO may collect information from restaurants, retailers,
                  healthcare organizations, hospitality providers, professional
                  services, and other business partners, including:
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Business name, ownership, registration, licenses, tax
                    identifiers, addresses, contact information, and authorized
                    representatives.
                  </PrivacyItem>
                  <PrivacyItem>
                    Team-member names, roles, permissions, account activity, and
                    location assignments.
                  </PrivacyItem>
                  <PrivacyItem>
                    Banking, payout, billing, invoice, transaction, order,
                    inventory, menu, product, delivery, and service information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Operational records, scheduled requests, support cases,
                    compliance documents, agreements, and partnership
                    communications.
                  </PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection
                id="payments"
                number="6"
                title="Payment and Financial Information"
              >
                <p>
                  AkiGO and payment providers may process payment-card details,
                  bank-account information, debit-card information, payment
                  tokens, billing addresses, transaction identifiers, wallet
                  balances, charges, refunds, tips, fees, payouts, and tax
                  information.
                </p>

                <p>
                  Complete card and bank credentials may be collected and stored
                  directly by authorized payment processors rather than AkiGO.
                  AkiGO may receive limited information, such as payment method
                  type, last four digits, token, status, and transaction result.
                </p>

                <p>
                  Financial information may be used to process transactions,
                  prevent fraud, resolve disputes, comply with law, maintain
                  records, and administer driver, courier, merchant, and
                  business payouts.
                </p>
              </PrivacySection>

              <PrivacySection
                id="communications"
                number="7"
                title="Communications and Support"
              >
                <p>
                  AkiGO may collect communications sent through the Platform or
                  to AkiGO, including rider-driver messages, customer-courier
                  messages, support chats, emails, call metadata, safety
                  reports, incident descriptions, attachments, photographs,
                  ratings, reviews, and feedback.
                </p>

                <p>
                  Where legally permitted and clearly disclosed, communications
                  may be monitored or recorded for safety, quality, fraud
                  prevention, dispute resolution, training, and support.
                  AkiGO should not activate call recording without the required
                  notice and consent.
                </p>
              </PrivacySection>

              <PrivacySection
                id="automatic-data"
                number="8"
                title="Device and Automatically Collected Data"
              >
                <p>
                  When you use the Platform, AkiGO and authorized service
                  providers may automatically collect:
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Device model, operating system, app version, browser type,
                    language, identifiers, notification token, and settings.
                  </PrivacyItem>
                  <PrivacyItem>
                    Internet Protocol address, network information, carrier,
                    connection status, and approximate location derived from
                    network information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Feature usage, screens viewed, clicks, session times,
                    navigation paths, referrals, and interaction events.
                  </PrivacyItem>
                  <PrivacyItem>
                    Crash logs, performance information, diagnostics, errors,
                    security events, and fraud indicators.
                  </PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection
                id="cookies"
                number="9"
                title="Cookies and Similar Technologies"
              >
                <p>
                  AkiGO websites may use cookies, local storage, pixels, software
                  development kits, and similar technologies to operate the
                  website, remember preferences, maintain security, understand
                  usage, measure performance, prevent fraud, and support
                  communications.
                </p>

                <p>
                  Before using nonessential analytics or advertising
                  technologies, AkiGO should confirm applicable consent,
                  opt-out, and disclosure requirements. Users may be able to
                  manage cookies through browser controls and any consent tools
                  provided on the website.
                </p>

                <p>
                  A separate Cookie Policy may provide additional details about
                  specific technologies, providers, purposes, and retention.
                </p>
              </PrivacySection>

              <PrivacySection
                id="uses"
                number="10"
                title="How We Use Information"
              >
                <p>AkiGO may use information to:</p>

                <PrivacyList>
                  <PrivacyItem>
                    Create, authenticate, secure, maintain, and support accounts.
                  </PrivacyItem>
                  <PrivacyItem>
                    Provide rides, deliveries, dispatch, routing, navigation,
                    tracking, business tools, payments, payouts, and support.
                  </PrivacyItem>
                  <PrivacyItem>
                    Match riders, drivers, couriers, customers, merchants, and
                    businesses.
                  </PrivacyItem>
                  <PrivacyItem>
                    Calculate or support pricing, distance, duration,
                    eligibility, availability, fees, incentives, and payments.
                  </PrivacyItem>
                  <PrivacyItem>
                    Communicate service updates, receipts, safety alerts,
                    security notices, support messages, policy changes, and
                    marketing where permitted.
                  </PrivacyItem>
                  <PrivacyItem>
                    Detect, investigate, prevent, and respond to fraud, abuse,
                    account compromise, unsafe conduct, payment risk, and
                    violations.
                  </PrivacyItem>
                  <PrivacyItem>
                    Verify identity, documents, vehicles, insurance,
                    eligibility, tax information, and business information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Improve, test, analyze, troubleshoot, secure, and develop
                    Platform features and operations.
                  </PrivacyItem>
                  <PrivacyItem>
                    Comply with legal obligations, enforce agreements, protect
                    rights, and respond to lawful requests.
                  </PrivacyItem>
                </PrivacyList>
              </PrivacySection>

              <PrivacySection
                id="sharing"
                number="11"
                title="How We Share Information"
              >
                <p>
                  AkiGO may share information as necessary to operate and protect
                  the Platform, including with:
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Riders, drivers, couriers, customers, merchants, and
                    businesses involved in a requested service.
                  </PrivacyItem>
                  <PrivacyItem>
                    Payment processors, banks, card networks, payout providers,
                    and fraud-prevention services.
                  </PrivacyItem>
                  <PrivacyItem>
                    Maps, navigation, communications, cloud hosting, analytics,
                    security, customer-support, identity, background-review, and
                    other service providers.
                  </PrivacyItem>
                  <PrivacyItem>
                    Insurers, claims administrators, professional advisers,
                    auditors, and compliance providers.
                  </PrivacyItem>
                  <PrivacyItem>
                    Government agencies, courts, law enforcement, regulators, or
                    other parties when required or permitted by law.
                  </PrivacyItem>
                  <PrivacyItem>
                    Parties to a merger, acquisition, financing, restructuring,
                    asset sale, or similar business transaction, subject to
                    appropriate protections.
                  </PrivacyItem>
                  <PrivacyItem>
                    Other parties at your direction or with your consent.
                  </PrivacyItem>
                </PrivacyList>

                <p>
                  AkiGO should contractually require service providers to handle
                  personal information only for authorized purposes and with
                  appropriate safeguards where required.
                </p>
              </PrivacySection>

              <PrivacySection
                id="sale-sharing"
                number="12"
                title="Sale, Sharing, and Targeted Advertising"
              >
                <p>
                  AkiGO does not intend to sell personal information for money.
                  However, some privacy laws define “sale,” “sharing,” or
                  “targeted advertising” broadly and may cover certain
                  advertising, analytics, or cross-context behavioral
                  activities.
                </p>

                <p>
                  Before launch, AkiGO must inventory its analytics,
                  advertising, attribution, social-media, and website
                  technologies and update this section to state accurately
                  whether any activity qualifies as a sale, sharing, or targeted
                  advertising under applicable law.
                </p>

                <p>
                  Where required, AkiGO will provide a method to opt out of
                  covered sale, sharing, or targeted advertising and will
                  process recognized preference signals when legally required.
                </p>
              </PrivacySection>

              <PrivacySection
                id="retention"
                number="13"
                title="Data Retention"
              >
                <p>
                  AkiGO retains personal information for as long as reasonably
                  necessary for the purposes described in this Policy, including
                  providing services, maintaining accounts, processing
                  transactions, preventing fraud, supporting safety,
                  investigating incidents, resolving disputes, enforcing
                  agreements, and complying with legal, tax, accounting,
                  insurance, and regulatory obligations.
                </p>

                <p>
                  Retention periods vary by category. Account, transaction,
                  safety, driver, tax, payment, and legal records may need to be
                  retained longer than ordinary usage or marketing information.
                </p>

                <p>
                  AkiGO should adopt a written retention schedule before launch
                  and securely delete or deidentify information when it is no
                  longer reasonably needed, unless continued retention is
                  required or permitted by law.
                </p>
              </PrivacySection>

              <PrivacySection
                id="security"
                number="14"
                title="Data Security"
              >
                <p>
                  AkiGO uses or intends to use administrative, technical, and
                  organizational safeguards designed to protect personal
                  information. These may include authentication, role-based
                  access, encrypted transmission, restricted backend actions,
                  logging, monitoring, vendor review, incident response,
                  backups, and secure development practices.
                </p>

                <p>
                  No method of transmission, storage, or security is completely
                  risk-free. AkiGO cannot guarantee absolute security.
                </p>

                <p>
                  Users are responsible for protecting their passwords,
                  verification codes, devices, and account access and for
                  notifying AkiGO of suspected unauthorized activity.
                </p>
              </PrivacySection>

              <PrivacySection
                id="choices"
                number="15"
                title="Your Choices and Controls"
              >
                <PrivacyList>
                  <PrivacyItem>
                    Update certain profile and account information through the
                    Platform where available.
                  </PrivacyItem>
                  <PrivacyItem>
                    Control device permissions for location, notifications,
                    camera, microphone, photos, and contacts through device
                    settings.
                  </PrivacyItem>
                  <PrivacyItem>
                    Manage certain promotional communications through
                    unsubscribe links or preferences.
                  </PrivacyItem>
                  <PrivacyItem>
                    Manage cookies through browser settings and available
                    consent controls.
                  </PrivacyItem>
                  <PrivacyItem>
                    Request account closure, subject to outstanding obligations,
                    legal retention, safety, fraud, and transaction records.
                  </PrivacyItem>
                </PrivacyList>

                <p>
                  Disabling information or permissions required for a service
                  may limit or prevent that service from functioning.
                </p>
              </PrivacySection>

              <PrivacySection id="rights" number="16" title="Privacy Rights">
                <p>
                  Depending on where you live and subject to legal exceptions,
                  you may have the right to request:
                </p>

                <PrivacyList>
                  <PrivacyItem>
                    Confirmation of whether AkiGO processes your personal
                    information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Access to or a copy of certain personal information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Correction of inaccurate personal information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Deletion of certain personal information.
                  </PrivacyItem>
                  <PrivacyItem>
                    Portability of certain information in a usable format.
                  </PrivacyItem>
                  <PrivacyItem>
                    Information about categories of data, purposes, sources, and
                    recipients.
                  </PrivacyItem>
                  <PrivacyItem>
                    Opt-out of covered sale, sharing, targeted advertising, or
                    certain profiling.
                  </PrivacyItem>
                  <PrivacyItem>
                    Appeal a denied privacy request where applicable.
                  </PrivacyItem>
                  <PrivacyItem>
                    Limit certain uses or disclosures of sensitive personal
                    information where required.
                  </PrivacyItem>
                </PrivacyList>

                <p>
                  AkiGO may verify your identity and authority before processing
                  a request. Authorized agents may submit requests where
                  permitted, subject to verification. AkiGO will not unlawfully
                  discriminate against you for exercising privacy rights.
                </p>

                <p>
                  To submit a request, contact{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=AkiGO%20Privacy%20Request`}
                    className="font-semibold text-[#96ed08] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  or use the <Link href={privacyForm}>Contact page</Link>. A dedicated privacy-request form
                  should be added before launch.
                </p>
              </PrivacySection>

              <PrivacySection
                id="sensitive-data"
                number="17"
                title="Sensitive Personal Information"
              >
                <p>
                  Depending on your role and service, AkiGO may process
                  information considered sensitive under applicable law,
                  including precise geolocation, identity documents,
                  driver-license information, financial information, account
                  credentials, background-review information, safety reports,
                  and accessibility or accommodation information.
                </p>

                <p>
                  AkiGO uses sensitive information only for purposes reasonably
                  necessary to provide services, verify eligibility, process
                  payments and payouts, protect users, prevent fraud, comply
                  with law, support accommodations, and operate authorized
                  features.
                </p>

                <p>
                  AkiGO should obtain consent for sensitive-data processing when
                  required and provide applicable withdrawal or limitation
                  controls.
                </p>
              </PrivacySection>

              <PrivacySection
                id="children"
                number="18"
                title="Children’s Privacy"
              >
                <p>
                  The Platform is not directed to children under thirteen, and
                  AkiGO does not knowingly collect personal information directly
                  from children under thirteen without legally required parental
                  consent.
                </p>

                <p>
                  Adults may request transportation or other eligible services
                  involving minors where permitted, but the responsible adult
                  must provide appropriate supervision and comply with child
                  safety, restraint, and account rules.
                </p>

                <p>
                  If AkiGO learns that it collected a child’s personal
                  information in violation of applicable law, it will take
                  reasonable steps to delete or otherwise address the
                  information.
                </p>
              </PrivacySection>

              <PrivacySection
                id="third-party"
                number="19"
                title="Third-Party Services"
              >
                <p>
                  The Platform may integrate with third-party services,
                  including app stores, maps, navigation, payment processors,
                  banks, communications providers, analytics providers,
                  background-screening providers, identity-verification
                  services, insurers, cloud platforms, merchants, and business
                  partners.
                </p>

                <p>
                  Third parties may process information under their own privacy
                  policies. AkiGO is not responsible for privacy practices of
                  services it does not control. Review third-party policies
                  before using those services.
                </p>
              </PrivacySection>

              <PrivacySection
                id="international"
                number="20"
                title="International Data Transfers"
              >
                <p>
                  AkiGO is based in the United States. If information is
                  transferred from another country to the United States or
                  another jurisdiction, it may be subject to different privacy
                  laws.
                </p>

                <p>
                  If AkiGO offers services to individuals outside the United
                  States, it will evaluate and implement legally required
                  transfer mechanisms, notices, contracts, and safeguards before
                  processing covered information.
                </p>
              </PrivacySection>

              <PrivacySection
                id="changes"
                number="21"
                title="Changes to This Policy"
              >
                <p>
                  AkiGO may update this Privacy Policy to reflect changes in
                  services, technologies, data practices, vendors, legal
                  requirements, or operations. The updated Policy will display a
                  revised “Last Updated” date.
                </p>

                <p>
                  Where required, AkiGO will provide additional notice or obtain
                  consent before materially changing how previously collected
                  personal information is used.
                </p>
              </PrivacySection>

              <PrivacySection id="contact" number="22" title="Contact Us">
                <p>
                  Questions, concerns, and privacy requests may be directed to:
                </p>

                <div className="rounded-2xl border border-white/[0.09] bg-black/45 p-5">
                  <p className="font-bold text-white">
                    AkiGO Technologies LLC
                  </p>
                  <p className="mt-2">
                    Privacy email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=AkiGO%20Privacy`}
                      className="font-semibold text-[#96ed08] hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                  <p className="mt-2">
                    Contact page:{" "}
                    <Link
                      href={privacyForm} id="privacy-contact-path"
                      className="font-semibold text-[#96ed08] hover:underline"
                    >
                      /contact
                    </Link>
                  </p>
                </div>

                <p>
                  Before public launch, AkiGO should add its complete legal
                  mailing address, privacy-request workflow, authorized-agent
                  instructions, and any legally required toll-free number or
                  state-specific disclosures.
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
            <p className="akp-overline">Privacy principles</p>
            <h2 id="privacy-principles" className="font-display">Build privacy into the platform.</h2>
            <div className="akp-cards">
              {[
                {
                  photo: "collect",
                  title: "Collect responsibly",
                  text: "Collect information that supports real product, safety, legal, and operational needs.",
                },
                {
                  photo: "access",
                  title: "Protect access",
                  text: "Use authentication, permissions, and protected backend workflows.",
                },
                {
                  photo: "explain",
                  title: "Be transparent",
                  text: "Explain data practices clearly and keep disclosures aligned with actual systems.",
                },
                {
                  photo: "retain",
                  title: "Retain carefully",
                  text: "Keep information only as long as reasonably necessary or legally required.",
                },
              ].map(({ photo, title, text }) => (
                <article className="akp-card" key={photo}>
                  <img src={"/images/privacy/" + photo + ".webp"} loading="lazy" width="506" height="378" alt="" />
                  <div>
                    <h3 className="font-display">{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="privacy-questions" className="site-container akp-request">
          <div>
            <p className="akp-overline">Privacy questions</p>
            <h2 className="font-display" id="privacy-questions">Need information about your data?</h2>
            <p>Contact AkiGO to ask a privacy question or begin a privacy request.</p>
          </div>
          <Link href={privacyForm} className="akp-button">
            Submit a privacy request <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </MarketingLayout>
  );
}
