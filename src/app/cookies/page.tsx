import Link from "next/link";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, ChevronDown,
  Cookie, ExternalLink, Gauge, Globe2, Info, LayoutGrid, Link2, List, LockKeyhole,
  Megaphone, MessageCircle, MonitorCog, Printer, Search, Settings2, ShieldCheck,
  SlidersHorizontal, TimerReset, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import CookieReader from "./CookieReader";
import "./cookie-reader.css";

export const metadata = {
  title: "Cookie Policy",
  description: "Read the AkiGO Cookie Policy, explore cookie categories and find browser settings for managing website data.",
};

const EFFECTIVE_DATE = "July 31, 2026";
const LAST_UPDATED = "July 31, 2026";
const CONTACT_EMAIL = "akigo678@gmail.com";

const tableOfContents = [
  { id: "introduction", label: "1. Introduction" },
  { id: "what-are-cookies", label: "2. What Are Cookies?" },
  { id: "technologies", label: "3. Similar Technologies" },
  { id: "categories", label: "4. Cookie Categories" },
  { id: "essential", label: "5. Essential Cookies" },
  { id: "preferences", label: "6. Preference Cookies" },
  { id: "performance", label: "7. Performance Cookies" },
  { id: "analytics", label: "8. Analytics Cookies" },
  { id: "advertising", label: "9. Advertising Cookies" },
  { id: "security", label: "10. Security Technologies" },
  { id: "third-parties", label: "11. Third-Party Technologies" },
  { id: "retention", label: "12. Cookie Retention" },
  { id: "manage", label: "13. Managing Cookies" },
  { id: "browser-controls", label: "14. Browser Controls" },
  { id: "signals", label: "15. Privacy Signals" },
  { id: "children", label: "16. Children’s Privacy" },
  { id: "changes", label: "17. Changes to This Policy" },
  { id: "contact", label: "18. Contact Us" },
];

const cookieCategories = [
  {
    icon: LockKeyhole,
    title: "Essential",
    status: "Required",
    text: "Support core website functions, security, authentication, routing, and session management.",
  },
  {
    icon: SlidersHorizontal,
    title: "Preferences",
    status: "Optional where used",
    text: "Remember choices such as language, display settings, accessibility options, and regional preferences.",
  },
  {
    icon: Gauge,
    title: "Performance",
    status: "Optional where used",
    text: "Help identify errors, performance problems, and opportunities to improve page speed and reliability.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    status: "Only if enabled",
    text: "Help understand website traffic, page usage, navigation patterns, and feature engagement.",
  },
  {
    icon: Megaphone,
    title: "Advertising",
    status: "Not currently intended",
    text: "May support advertising, attribution, remarketing, or cross-site measurement only if introduced later.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    status: "Required where used",
    text: "Help detect abuse, prevent fraud, protect forms, and maintain website and account integrity.",
  },
];

const browserControls = [
  {
    title: "Google Chrome",
    guides: [
      { label: "Chrome help", url: "https://support.google.com/chrome/answer/95647" },
    ],
    text: "Use Chrome privacy and security settings to view, block, or delete site data.",
  },
  {
    title: "Apple Safari",
    guides: [
      { label: "Mac", url: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" },
      { label: "iPhone", url: "https://support.apple.com/en-us/105082" },
    ],
    text: "Use Safari privacy settings to manage website data and tracking preferences.",
  },
  {
    title: "Mozilla Firefox",
    guides: [
      { label: "Firefox help", url: "https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox" },
    ],
    text: "Use Firefox privacy settings to manage cookies, trackers, and stored site data.",
  },
  {
    title: "Microsoft Edge",
    guides: [
      { label: "Edge help", url: "https://support.microsoft.com/en-us/edge/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use" },
    ],
    text: "Use Edge privacy settings to control cookies, tracking prevention, and stored data.",
  },
];

const thirdPartyExamples = [
  {
    title: "Hosting and security",
    text: "Infrastructure, hosting, content delivery, security, and fraud-prevention providers may use necessary technologies.",
  },
  {
    title: "Maps and location",
    text: "Map and location providers may receive technical or location-related information when embedded services are used.",
  },
  {
    title: "Payments",
    text: "Payment providers may use their own cookies or similar technologies when payment features are presented.",
  },
  {
    title: "Analytics",
    text: "Analytics providers may use identifiers or storage only if AkiGO enables those tools and provides required notice or choice.",
  },
];

const privacyForm = "/contact?inquiry=privacy#contact-form";

function PolicySection({
  id, number, title, children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + "-title"} className="akc-section">
      <div className="akc-content">
        <div className="akc-head">
          <h2 id={id + "-title"}>
            <span>{number.padStart(2,"0")}</span>
            {title}
          </h2>
          <a className="akc-link" href={"#" + id} title="Link to this section"
             aria-label={"Link to section " + number + ", " + title}>
            <Link2 size={19} aria-hidden="true" />
          </a>
        </div>
        <div className="akc-body">{children}</div>
      </div>
    </section>
  );
}

function PolicyList({ children }: { children: React.ReactNode }) {
  return <ul>{children}</ul>;
}

function PolicyItem({ children }: { children: React.ReactNode }) {
  return <li>{children}</li>;
}

export default function CookiePolicyPage() {
  return (
    <MarketingLayout>
      <div className="akc-page">
        <section className="akc-hero" aria-labelledby="cookie-heading">
          <div className="akc-scene">
            <img
              src="/images/cookies/akigo-cookie-policy-office.png"
              width="2172" height="724" fetchPriority="high"
              alt="Two members of the AkiGO team at work in the office"
            />
            <div className="site-container">
              <div className="akc-lead">
                <div className="akc-tag"><Cookie size={17} aria-hidden="true" /> AkiGO legal</div>
                <h1 id="cookie-heading" className="font-display">Cookie <span>Policy.</span></h1>
                <p>
                  This Policy explains how AkiGO may use cookies, browser storage,
                  software development kits, pixels, and similar technologies on
                  our website and related digital experiences.
                </p>
                <div className="akc-actions">
                  <a href="#policy" className="akc-button">Read the Policy <ArrowDown size={18} aria-hidden="true" /></a>
                  <Link href="/privacy" className="akc-button akc-secondary">Privacy Policy <ArrowRight size={18} aria-hidden="true" /></Link>
                </div>
                <div className="akc-dates">
                  <span>Effective: {EFFECTIVE_DATE}</span>
                  <span>Last updated: {LAST_UPDATED}</span>
                </div>
              </div>
            </div>
          </div>
          <nav className="site-container akc-topics" aria-label="Cookie Policy shortcuts">
            {[
              { icon: LayoutGrid, label: "Categories", id: "cookie-categories" },
              { icon: Settings2, label: "Your choices", id: "manage" },
              { icon: MonitorCog, label: "Browser controls", id: "browser-controls" },
              { icon: MessageCircle, label: "Privacy help", id: "privacy-questions" },
            ].map(({icon: Icon, label, id}) => (
              <a key={id} href={"#" + id}>
                <Icon aria-hidden="true" size={20} /> {label} <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            ))}
          </nav>
        </section>

        <section id="cookie-categories" className="akc-categories" aria-labelledby="category-title">
          <div className="site-container">
            <div className="akc-heading">
              <p className="akc-overline">Cookie categories</p>
              <h2 id="category-title" className="font-display">How AkiGO may use cookies.</h2>
              <p>Choose a category to see what it does. Some categories may be inactive.</p>
            </div>
            <div className="akc-grid">
              {cookieCategories.map(({icon: Icon, title, status, text}) => (
                <a key={title} className="akc-category" href={"#" + title.toLowerCase()}>
                  <img src={"/images/cookies/" + title.toLowerCase() + ".webp"}
                       width="621" height="412" loading="lazy" alt="" />
                  <div className="akc-copy">
                    <span className="akc-state"><Icon size={15} aria-hidden="true" /> {status}</span>
                    <h3 className="font-display">{title}<ArrowDownRight size={21} aria-hidden="true" /></h3>
                    <p>{text}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="akc-tip">
              <Info size={21} aria-hidden="true" />
              <p>Blocking all cookies can prevent essential website features from functioning correctly.</p>
              <a href="#browser-controls">Find browser settings <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="policy" tabIndex={-1} className="akc-reader" aria-label="Cookie Policy">
          <div className="site-container akc-shell">
            <CookieReader />
            <aside className="akc-side">
              <div className="akc-tools">
                <div className="akc-name">
                  <List aria-hidden="true" size={21} /> Contents
                </div>
                <button type="button" className="akc-toggle" aria-expanded="false" aria-controls="akc-menu">
                  <List aria-hidden="true" size={20} /> Contents <ChevronDown aria-hidden="true" size={15} />
                </button>
                <span className="akc-place"><span>01</span> / {tableOfContents.length}</span>
                <button type="button" className="akc-print" aria-label="Print or save as PDF" title="Print or save as PDF">
                  <Printer size={18} aria-hidden="true" />
                </button>
              </div>
              <div className="akc-menu" id="akc-menu">
                <div role="search" className="akc-search">
                  <Search size={17} aria-hidden="true" />
                  <input aria-label="Search the policy" placeholder="Search the policy" type="search"
                         maxLength={120} autoComplete="off" enterKeyHint="search" aria-controls="akc-index" />
                  <button type="button" className="akc-clear" aria-label="Clear search" hidden>
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <div role="status" className="akc-results" aria-live="polite" />
                <nav className="akc-index" id="akc-index" aria-label="Cookie Policy sections">
                  {tableOfContents.map(({id,label}, i) => (
                    <a key={id} aria-label={label} href={"#" + id}>
                      <span>{String(i+1).padStart(2,"0")}</span>
                      {label.replace(/^\d+\. /,"")}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
            <article className="akc-doc" aria-label="Full Cookie Policy">
              <div className="akc-print-heading">
                <strong>AkiGO Technologies LLC</strong>
                <p>Cookie Policy</p>
                <span>Effective {EFFECTIVE_DATE} · Last updated {LAST_UPDATED}</span>
              </div>
              <p className="akc-intro">A cookie is a small piece of information stored by a web
                  browser or device. Cookies and similar technologies can help a
                  website recognize a browser, remember settings, maintain
                  security, understand usage, and provide requested features.</p>
              <PolicySection id="introduction" number="1" title="Introduction">
                <p>
                  This Cookie Policy explains how AkiGO Technologies LLC
                  (“AkiGO,” “we,” “us,” or “our”) may use cookies and similar
                  technologies when you visit our websites or interact with
                  digital services that link to this Policy.
                </p>

                <p>
                  This Policy should be read together with the <Link href="/privacy">AkiGO Privacy Policy</Link>, which describes how we collect, use, share, retain, and
                  protect personal information more broadly.
                </p>
              </PolicySection>

              <PolicySection
                id="what-are-cookies"
                number="2"
                title="What Are Cookies?"
              >
                <p>
                  Cookies are small text files or data records that a website
                  can place on your browser or device. They may allow the website
                  to recognize your browser, remember choices, maintain a
                  session, protect a form, or understand how the website is used.
                </p>

                <p>
                  Cookies may be placed directly by AkiGO (“first-party
                  cookies”) or by a provider whose technology appears on or
                  supports the website (“third-party cookies”).
                </p>

                <p>
                  Session cookies generally expire when the browser session
                  ends. Persistent cookies may remain until they expire or are
                  deleted through browser or device controls.
                </p>
              </PolicySection>

              <PolicySection
                id="technologies"
                number="3"
                title="Similar Technologies"
              >
                <p>
                  This Policy also applies to similar technologies that can store
                  information, identify a browser or device, or measure
                  interactions, including:
                </p>

                <PolicyList>
                  <PolicyItem>Local storage and session storage.</PolicyItem>
                  <PolicyItem>
                    Software development kits used in mobile or web
                    applications.
                  </PolicyItem>
                  <PolicyItem>
                    Pixels, tags, scripts, and event-measurement technologies.
                  </PolicyItem>
                  <PolicyItem>
                    Device identifiers, browser identifiers, and security
                    tokens.
                  </PolicyItem>
                  <PolicyItem>
                    Cached data, embedded content, and similar storage
                    mechanisms.
                  </PolicyItem>
                </PolicyList>
              </PolicySection>

              <PolicySection
                id="categories"
                number="4"
                title="Cookie Categories"
              >
                <p>
                  AkiGO may classify cookies and similar technologies according
                  to their purpose. Categories may include essential,
                  preference, performance, analytics, advertising, and security
                  technologies.
                </p>

                <p>
                  Not every category is necessarily active. AkiGO should maintain
                  a current cookie inventory and update this Policy and any
                  consent interface whenever vendors or technologies change.
                </p>
              </PolicySection>

              <PolicySection
                id="essential"
                number="5"
                title="Essential Cookies"
              >
                <p>
                  Essential cookies support website functions that are necessary
                  to provide a requested service, maintain security, or operate
                  core features.
                </p>

                <PolicyList>
                  <PolicyItem>Maintaining a session or authenticated state.</PolicyItem>
                  <PolicyItem>
                    Routing traffic and delivering website content.
                  </PolicyItem>
                  <PolicyItem>
                    Protecting forms against abuse or unauthorized requests.
                  </PolicyItem>
                  <PolicyItem>
                    Remembering privacy or cookie-consent choices.
                  </PolicyItem>
                  <PolicyItem>
                    Supporting security, fraud prevention, and load balancing.
                  </PolicyItem>
                </PolicyList>

                <p>
                  Essential cookies generally cannot be disabled through a
                  cookie-preference tool because the website may not function
                  correctly without them. They may still be blocked through
                  browser settings, but doing so can break important features.
                </p>
              </PolicySection>

              <PolicySection
                id="preferences"
                number="6"
                title="Preference Cookies"
              >
                <p>
                  Preference cookies may remember choices that change how the
                  website appears or behaves.
                </p>

                <PolicyList>
                  <PolicyItem>Language or regional preferences.</PolicyItem>
                  <PolicyItem>Display, theme, or interface preferences.</PolicyItem>
                  <PolicyItem>Accessibility-related selections.</PolicyItem>
                  <PolicyItem>
                    Previously selected website or form options.
                  </PolicyItem>
                </PolicyList>

                <p>
                  If preference cookies are not enabled, some settings may need
                  to be selected again during a later visit.
                </p>
              </PolicySection>

              <PolicySection
                id="performance"
                number="7"
                title="Performance Cookies"
              >
                <p>
                  Performance technologies may help identify technical problems,
                  measure page speed, understand browser compatibility, diagnose
                  errors, and improve reliability.
                </p>

                <p>
                  Information may include page-load timing, error details,
                  browser and device characteristics, application version,
                  connection information, and interaction events.
                </p>

                <p>
                  AkiGO should configure performance tools to collect only what
                  is reasonably necessary and should avoid sending sensitive
                  information through diagnostic events.
                </p>
              </PolicySection>

              <PolicySection
                id="analytics"
                number="8"
                title="Analytics Cookies"
              >
                <p>
                  Analytics cookies may help AkiGO understand how visitors find
                  and use the website, including pages viewed, navigation paths,
                  traffic sources, session duration, general location,
                  interactions, and feature usage.
                </p>

                <p>
                  AkiGO should not state that a particular analytics service is
                  active unless it is actually enabled. Before enabling
                  analytics, AkiGO should confirm whether consent, opt-out,
                  vendor-contract, retention, or state privacy requirements
                  apply.
                </p>

                <p>
                  Where required, analytics technologies will be disabled until
                  the visitor provides the necessary consent.
                </p>
              </PolicySection>

              <PolicySection
                id="advertising"
                number="9"
                title="Advertising Cookies"
              >
                <p>
                  AkiGO does not currently intend to use cross-site advertising,
                  remarketing, or behavioral advertising cookies on the
                  marketing website.
                </p>

                <p>
                  If advertising, attribution, social-media, or remarketing
                  technologies are introduced, AkiGO will update this Policy and
                  provide any legally required notice, consent, opt-out control,
                  or “Do Not Sell or Share” mechanism before using them.
                </p>

                <p>
                  Some privacy laws may define certain advertising or analytics
                  disclosures as “sale,” “sharing,” or “targeted advertising”
                  even when no money is exchanged.
                </p>
              </PolicySection>

              <PolicySection
                id="security"
                number="10"
                title="Security Technologies"
              >
                <p>
                  Security technologies may help protect AkiGO, visitors, forms,
                  accounts, and infrastructure from abuse and unauthorized
                  activity.
                </p>

                <PolicyList>
                  <PolicyItem>
                    Detecting suspicious requests, bots, scraping, or automated
                    abuse.
                  </PolicyItem>
                  <PolicyItem>
                    Protecting forms and preventing fraudulent submissions.
                  </PolicyItem>
                  <PolicyItem>
                    Maintaining session integrity and authentication.
                  </PolicyItem>
                  <PolicyItem>
                    Supporting rate limits, network security, and incident
                    response.
                  </PolicyItem>
                </PolicyList>
              </PolicySection>

              <PolicySection
                id="third-parties"
                number="11"
                title="Third-Party Technologies"
              >
                <p>
                  Some website features may depend on third-party services. Those
                  providers may use cookies or similar technologies under their
                  own policies.
                </p>

                <div className="akc-examples">
                  {thirdPartyExamples.map(({ title, text }) => (
                    <div key={title}>
                      <h3 className="font-bold text-white">{title}</h3>
                      <p>
                        {text}
                      </p>
                    </div>
                  ))}
                </div>

                <p>
                  Before launch, AkiGO should publish an accurate cookie or
                  vendor list identifying active providers, purposes, cookie
                  names where practical, and typical retention periods.
                </p>
              </PolicySection>

              <PolicySection
                id="retention"
                number="12"
                title="Cookie Retention"
              >
                <p>
                  Cookie retention depends on the technology and purpose.
                </p>

                <PolicyList>
                  <PolicyItem>
                    Session cookies may be removed when the browser closes.
                  </PolicyItem>
                  <PolicyItem>
                    Persistent cookies may remain until a stated expiration date
                    or until deleted.
                  </PolicyItem>
                  <PolicyItem>
                    Local storage may remain until the website, application, or
                    user removes it.
                  </PolicyItem>
                  <PolicyItem>
                    Security records and consent records may be retained longer
                    when reasonably necessary for compliance, fraud prevention,
                    or dispute resolution.
                  </PolicyItem>
                </PolicyList>

                <p>
                  AkiGO should configure retention periods to be no longer than
                  reasonably necessary for the stated purpose.
                </p>
              </PolicySection>

              <PolicySection
                id="manage"
                number="13"
                title="Managing Cookies"
              >
                <p>
                  Where a cookie-preference tool is available, you may be able to
                  accept or reject nonessential categories and update your
                  choices later.
                </p>

                <p>
                  Essential cookies may remain active because they support
                  requested website functions, security, and consent
                  preferences.
                </p>

                <p>
                  Deleting cookies can remove saved choices. You may need to set
                  your preferences again on a later visit or on another browser
                  or device.
                </p>
              </PolicySection>

              <PolicySection
                id="browser-controls"
                number="14"
                title="Browser Controls"
              >
                <p>
                  Most browsers allow you to review, delete, block, or limit
                  cookies and stored website data. Browser settings and menu
                  names can change, so consult your browser’s current help
                  documentation.
                </p>

                <div className="akc-examples">
                  {browserControls.map(({ title, text, guides }) => (
                    <div key={title}>
                      <h3>{title}</h3>
                      <p>{text}</p>
                      <div className="akc-guides">
                        {guides.map(({label, url}) => (
                          <a key={url} href={url} target="_blank" rel="noopener noreferrer"
                             aria-label={title + " " + label + " (opens in a new tab)"}>
                            {label} <ExternalLink size={15} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <p>
                  Blocking cookies does not necessarily prevent every similar
                  technology, such as server-side logs or device-level
                  identifiers.
                </p>
              </PolicySection>

              <PolicySection
                id="signals"
                number="15"
                title="Do Not Track and Privacy Signals"
              >
                <p>
                  Some browsers offer a “Do Not Track” setting. Because there is
                  not one universally applied Do Not Track standard, AkiGO may
                  not respond to that signal unless required by applicable law.
                </p>

                <p>
                  Certain laws may require businesses to recognize supported
                  opt-out preference signals, such as a Global Privacy Control,
                  for covered sale, sharing, or targeted-advertising activity.
                  AkiGO will evaluate and honor legally required signals when
                  applicable to its actual practices.
                </p>

                <p>
                  If AkiGO does not engage in covered advertising or data-sharing
                  activity, an opt-out signal may not change the operation of
                  essential website technologies.
                </p>
              </PolicySection>

              <PolicySection
                id="children"
                number="16"
                title="Children’s Privacy"
              >
                <p>
                  AkiGO’s website is not directed to children under thirteen.
                  Persistent identifiers and similar technologies can be treated
                  as personal information under children’s privacy laws when
                  used in services directed to children or when AkiGO has actual
                  knowledge that a user is a child.
                </p>

                <p>
                  AkiGO should not knowingly use nonessential tracking
                  technologies to profile children or deliver targeted
                  advertising to children.
                </p>
              </PolicySection>

              <PolicySection
                id="changes"
                number="17"
                title="Changes to This Policy"
              >
                <p>
                  AkiGO may update this Cookie Policy when website technologies,
                  vendors, legal requirements, consent practices, or business
                  operations change.
                </p>

                <p>
                  The updated Policy will display a revised “Last Updated” date.
                  Where required, AkiGO will provide additional notice or request
                  consent before introducing materially different nonessential
                  tracking practices.
                </p>
              </PolicySection>

              <PolicySection id="contact" number="18" title="Contact Us">
                <p>
                  Questions about cookies, website storage, or privacy choices
                  may be directed to:
                </p>

                <div className="rounded-2xl border border-white/[0.09] bg-black/45 p-5">
                  <p className="font-bold text-white">
                    AkiGO Technologies LLC
                  </p>

                  <p className="mt-2">
                    Email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=AkiGO%20Cookie%20Policy`}
                      className="font-semibold text-[#96ed08] hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>

                  <p className="mt-2">
                    Contact page:{" "}
                    <Link
                      href={privacyForm} id="cookie-contact-path"
                      className="font-semibold text-[#96ed08] hover:underline"
                    >
                      /contact
                    </Link>
                  </p>

                  <p className="mt-2">
                    Privacy Policy:{" "}
                    <Link
                      href="/privacy" id="cookie-privacy-path"
                      className="font-semibold text-[#96ed08] hover:underline"
                    >
                      /privacy
                    </Link>
                  </p>
                </div>
              </PolicySection>
              <div className="akc-end">
                <a href="#policy">Back to the beginning <ArrowRight aria-hidden="true" size={16} /></a>
                <Link href={privacyForm}>Submit a privacy request <ArrowRight aria-hidden="true" size={16} /></Link>
              </div>
            </article>
          </div>
        </section>

        <section id="controls" className="akc-controls" aria-labelledby="control-title">
          <div className="site-container">
            <div className="akc-heading">
              <p className="akc-overline">Cookie controls</p>
              <h2 id="control-title" className="font-display">Your choices about website data.</h2>
            </div>
            <div className="akc-options">
              {[
                { icon: Settings2, title: "Saved choices", id: "manage", image: "choices",
                  text: "See what happens to your settings when you clear cookies." },
                { icon: MonitorCog, title: "Browser settings", id: "browser-controls", image: "browser",
                  text: "Find cookie instructions for Chrome, Safari, Firefox or Edge." },
                { icon: TimerReset, title: "Storage time", id: "retention", image: "storage",
                  text: "Learn which data can stay on your device after you close your browser." },
                { icon: Globe2, title: "Other providers", id: "third-parties", image: "providers",
                  text: "See how services such as maps and payments may use cookies." },
              ].map(({icon: Icon, title, id, text, image}) => (
                <a className="akc-control" key={id} href={"#" + id}>
                  <div className="akc-control-art" aria-hidden="true">
                    <img
                      src={`/images/cookies/${image}.webp`} alt="" width={762} height={506}
                      loading="lazy" decoding="async"
                    />
                    <Icon size={20} />
                  </div>
                  <div className="akc-control-info">
                    <h3 className="font-display">{title}<ArrowUpRight size={22} aria-hidden="true" /></h3>
                    <p>{text}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="request-title" id="privacy-questions" className="site-container akc-request">
          <svg className="akc-help-illustration" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="60" r="58" fill="currentColor" fillOpacity=".055" stroke="currentColor" strokeOpacity=".22" />
            <circle cx="60" cy="60" r="50" stroke="currentColor" strokeOpacity=".28" strokeDasharray="2 5" />
            <g stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M29 66V57a31 31 0 0 1 62 0v13c0 14-9 21-24 21" />
              <rect x="24" y="55" width="13" height="23" rx="5" fill="#17280d" />
              <rect x="83" y="55" width="13" height="23" rx="5" fill="#17280d" />
              <path d="M57 91h10" strokeWidth="7" />
              <path d="M60 42c4 3 9 5 15 6v10c0 9-6 15-15 20-9-5-15-11-15-20V48c6-1 11-3 15-6Z" strokeWidth="3" fill="currentColor" />
              <path d="m53 59 5 5 9-10" stroke="#11220a" strokeWidth="3.6" />
            </g>
          </svg>
          <div>
            <p className="akc-overline">Privacy questions</p>
            <h2 className="font-display" id="request-title">Need help with cookies or website data?</h2>
            <p>Contact AkiGO for questions about cookies, browser storage, tracking technologies, or privacy controls.</p>
          </div>
          <Link href={privacyForm} className="akc-button">
            Contact AkiGO <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </MarketingLayout>
  );
}
