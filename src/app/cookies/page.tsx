import Link from "next/link";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, ChevronDown,
  Cookie, ExternalLink, Gauge, Globe2, Info, LayoutGrid, Link2, List, LockKeyhole,
  Megaphone, MessageCircle, MonitorCog, Printer, Search, Settings2, ShieldCheck,
  SlidersHorizontal, TimerReset, X,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import CookiePreferences from "./CookiePreferences";
import CookieReader from "./CookieReader";
import "./cookie-reader.css";

export const metadata = {
  title: "Cookie Policy",
  description: "See what AkiGO saves in your browser, reset your language or location, and find help with cookies and website data.",
};

const EFFECTIVE_DATE = "July 31, 2026";
const LAST_UPDATED = "December 22, 2026";

const tableOfContents = [
  { id: "introduction", label: "1. Introduction" },
  { id: "what-are-cookies", label: "2. What Are Cookies?" },
  { id: "technologies", label: "3. Similar Technologies" },
  { id: "categories", label: "4. Cookie Categories" },
  { id: "essential", label: "5. Essential Cookies" },
  { id: "preferences", label: "6. What AkiGO Saves" },
  { id: "performance", label: "7. Performance Cookies" },
  { id: "analytics", label: "8. Analytics Cookies" },
  { id: "advertising", label: "9. Advertising Cookies" },
  { id: "security", label: "10. Security Technologies" },
  { id: "third-parties", label: "11. Other Providers" },
  { id: "retention", label: "12. Storage Time" },
  { id: "manage", label: "13. Manage Saved Choices" },
  { id: "browser-controls", label: "14. Browser Controls" },
  { id: "signals", label: "15. Privacy Signals" },
  { id: "children", label: "16. Children’s Privacy" },
  { id: "changes", label: "17. Changes to This Policy" },
  { id: "contact", label: "18. Contact Us" },
];

const cookieCategories = [
  {
    icon: LockKeyhole, title: "Essential", status: "Site functions",
    text: "Learn why the ride planner needs temporary storage to show ride options.",
  },
  {
    icon: SlidersHorizontal, title: "Preferences", status: "Your choice",
    text: "See what AkiGO saves for your preferences and ride estimates.",
  },
  {
    icon: Gauge, title: "Performance", status: "Site reliability",
    text: "Learn how response times and errors help identify website problems.",
  },
  {
    icon: BarChart3, title: "Analytics", status: "Visitor activity",
    text: "See how analytics cookies can connect visits across pages.",
  },
  {
    icon: Megaphone, title: "Advertising", status: "Ad tracking",
    text: "Read AkiGO’s approach to advertising and cross-site tracking.",
  },
  {
    icon: ShieldCheck, title: "Security", status: "Form protection",
    text: "Learn how AkiGO checks for repeated or suspicious requests.",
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

const providers = [
  {
    title: "Google Firebase",
    text: "Firebase App Hosting delivers this website and processes requests for its pages and files. Some support features also use Firebase services, which may store technical data in your browser.",
  },
  {
    title: "Address suggestions",
    text: "When a form offers Google Places suggestions, AkiGO sends the text you enter and any selected city and state to Google to find matching addresses.",
  },
  {
    title: "Google Maps",
    text: "When a ride estimate includes an interactive map, your browser can load Google Maps to show the route.",
  },
  {
    title: "Cloudflare Turnstile",
    text: "AkiGO can use Turnstile to check for automated requests for ride estimates and address suggestions. It checks signals from your browser and device.",
  },
  {
    title: "City lookup",
    text: "If you choose to use your current location and allow access, AkiGO can send your coordinates to a location service to find your city. You can also select a city manually.",
  },
  {
    title: "External links",
    text: "Following a link to another website, such as an app store or a browser help page, opens a service with its own privacy and storage settings.",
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
      <div className="akc-page" lang="en">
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
                  See what AkiGO saves in your browser, how long it stays
                  there and how to reset your language or location.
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
              <h2 id="category-title" className="font-display">Cookies and website data.</h2>
              <p>Explore each category or go straight to <a href="#manage">your saved choices</a>.</p>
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
              <p>You can clear a saved language or city without clearing other site data.</p>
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
              <p className="akc-intro">
                You can browse AkiGO without choosing a language or city. If you save either
                one, you can <a href="#manage">reset it here</a> at any time.
              </p>
              <PolicySection id="introduction" number="1" title="Introduction">
                <p>
                  This policy explains how AkiGO Technologies LLC (“AkiGO”) uses cookies and
                  similar technologies on our website and digital services that link to this policy.
                  The controls on this page apply to the website in this browser.
                </p>
                <p>
                  The <Link href="/privacy">AkiGO Privacy Policy</Link> explains how we collect,
                  use, share and protect personal information, including information you send through forms.
                </p>
              </PolicySection>

              <PolicySection id="what-are-cookies" number="2" title="What Are Cookies?">
                <p>
                  A cookie is a small piece of data that a website asks your browser to store.
                  Your browser can send it back with later requests, for example to keep you signed in.
                </p>
                <p>
                  A first-party cookie comes from the site you visit. A service embedded
                  from another site can set a third-party cookie, depending on your browser settings.
                </p>
              </PolicySection>

              <PolicySection id="technologies" number="3" title="Similar Technologies">
                <p>
                  Local storage lets a website save information in your browser between visits.
                  Unlike cookies, these values do not travel automatically with each request.
                  AkiGO uses local storage for your language and city.
                </p>
                <p>
                  Session storage holds data for a browser tab, including your temporary ride draft.
                  Reloading the page can leave that draft in place. Your browser can also cache
                  files such as images. Clearing cookies alone may leave other site data in place.
                </p>
              </PolicySection>

              <PolicySection id="categories" number="4" title="Cookie Categories">
                <p>
                  The categories below explain common uses for cookies and related technologies.
                  Some describe how a technology works in general. Listing a category here
                  does not mean it runs on every page.
                </p>
                <p>
                  See <a href="#preferences">what AkiGO saves in your browser</a> and
                  which <a href="#third-parties">providers help deliver our services</a>.
                </p>
              </PolicySection>

              <PolicySection id="essential" number="5" title="Essential Cookies">
                <p>
                  Essential cookies can keep a session open or help route requests. Some
                  features also depend on other browser storage. If you block session storage,
                  the ride planner may be unable to open ride options with your addresses.
                </p>
              </PolicySection>

              <PolicySection id="preferences" number="6" title="What AkiGO Saves">
                <p>
                  When you select a language or city in the footer, AkiGO saves that choice in
                  local storage. The ride planner uses separate session storage for a temporary draft.
                </p>
                <div className="akc-inventory">
                  <div>
                    <h3>Language</h3>
                    <p><code>akigo-language</code></p>
                    <p>Remembers your English or Spanish selection in local storage. There is no fixed expiration date.</p>
                  </div>
                  <div>
                    <h3>Location</h3>
                    <p><code>akigo-selected-location</code></p>
                    <p>Remembers your city, state, state code and country in local storage for future visits. There is no fixed expiration date.</p>
                  </div>
                  <div>
                    <h3>Temporary ride draft</h3>
                    <p><code>akigo:web-ride-draft:v1</code></p>
                    <p>When you open ride options, the planner saves your pickup and drop-off addresses and an expiration time in this tab’s session storage. It can reuse the draft for up to 10 minutes.</p>
                  </div>
                </div>
                <p>
                  Older location records may also contain coordinates. To remove an old
                  record, <a href="#manage">reset your location</a>. New city selections omit coordinates.
                </p>
                <p>
                  Resetting your language or city leaves the ride draft alone.
                  See <a href="#retention">how long the draft can stay in your browser</a>.
                </p>
              </PolicySection>

              <PolicySection id="performance" number="7" title="Performance Cookies">
                <p>
                  Performance cookies can help measure how quickly pages load. AkiGO’s hosting
                  service also reports request counts, response times and errors. These reports
                  are separate from the preferences saved in your browser.
                </p>
              </PolicySection>

              <PolicySection id="analytics" number="8" title="Analytics Cookies">
                <p>
                  Analytics cookies can help a website recognize a returning browser, count
                  visits or understand how people move between pages. AkiGO’s language and
                  city settings remember your choices and do not record your browsing history.
                </p>
                <p>
                  Where consent is required for analytics, AkiGO will ask before enabling
                  those tools. You can <Link href={privacyForm}>ask about tracking on a specific page</Link>.
                </p>
              </PolicySection>

              <PolicySection id="advertising" number="9" title="Advertising Cookies">
                <p>
                  Advertising cookies can connect activity across sites to select ads or
                  measure their effect. AkiGO has no current plans to use cross-site
                  advertising, remarketing or behavioral advertising cookies on our marketing website.
                </p>
                <p>
                  If that changes, AkiGO will update this policy and provide any required
                  notice, consent options and opt-out controls before using these technologies.
                </p>
              </PolicySection>

              <PolicySection id="security" number="10" title="Security Technologies">
                <p>
                  AkiGO can check for repeated requests and limit submissions to protect
                  forms from abuse. These checks can use information that accompanies a
                  request, such as the network address and browser type. Resetting a
                  language or city leaves these protections in place.
                </p>
              </PolicySection>

              <PolicySection id="third-parties" number="11" title="Other Providers">
                <p>
                  The services involved depend on what you do on the website. A service can
                  process a request without setting a cookie in your browser.
                </p>
                <div className="akc-examples">
                  {providers.map(({ title, text }) => (
                    <div key={title}>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
                <p>
                  Learn more in <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a> and
                  the <a href="https://www.cloudflare.com/turnstile-privacy-policy/" target="_blank" rel="noopener noreferrer">Turnstile Privacy Addendum</a>.
                  You can review stored site data in
                  your <a href="#browser-controls">browser settings</a>.
                </p>
              </PolicySection>

              <PolicySection id="retention" number="12" title="Storage Time">
                <PolicyList>
                  <PolicyItem><strong>Session cookies</strong> usually expire when the browser session ends.</PolicyItem>
                  <PolicyItem><strong>Persistent cookies</strong> can stay until their expiration date or until you or your browser remove them.</PolicyItem>
                  <PolicyItem><strong>Saved language and city</strong> stay in local storage until you change or reset them, clear site data or your browser removes them.</PolicyItem>
                  <PolicyItem><strong>Ride drafts</strong> expire after 10 minutes. The addresses can remain in session storage after that until the draft is removed, a new draft replaces it or the tab’s session ends.</PolicyItem>
                </PolicyList>
                <p>
                  Clearing browser data leaves records already sent to AkiGO in place.
                  See our <Link href="/privacy">Privacy Policy</Link> for information about record retention.
                </p>
              </PolicySection>

              <PolicySection id="manage" number="13" title="Manage Saved Choices">
                <p>
                  Reset either choice for this browser. Your other preferences, account and
                  submitted requests stay the same.
                </p>
                <CookiePreferences />
                <p>
                  Choose another language or city in the <a href="#website-preferences">website footer</a>.
                  If storage is unavailable, or you want to change location permissions,
                  use your <a href="#browser-controls">browser settings</a>.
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

              <PolicySection id="children" number="16" title="Children’s Privacy">
                <p>
                  AkiGO’s website is not directed to children under thirteen. We do not knowingly
                  use tracking tools to profile children or target them with ads.
                </p>
                <p>
                  If you believe a child has shared personal information through the website or have a concern
                  about tracking, <Link href={privacyForm}>contact our privacy team</Link>.
                  Please leave sensitive details out of your initial message.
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
                  Use the <Link href={privacyForm} id="cookie-contact-path">privacy request form</Link> to
                  ask AkiGO Technologies LLC about cookies, saved choices or a service you used.
                  Include the page and what happened. Leave out passwords, verification codes
                  and full payment card numbers.
                </p>
                <p>
                  You can also read the <Link href="/privacy" id="cookie-privacy-path">AkiGO Privacy Policy</Link>.
                </p>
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
                  text: "View or reset the language and city saved in this browser." },
                { icon: MonitorCog, title: "Browser settings", id: "browser-controls", image: "browser",
                  text: "Find cookie instructions for Chrome, Safari, Firefox or Edge." },
                { icon: TimerReset, title: "Storage time", id: "retention", image: "storage",
                  text: "Learn which data can stay on your device after you close your browser." },
                { icon: Globe2, title: "Other providers", id: "third-parties", image: "providers",
                  text: "See who helps deliver pages and find locations." },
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
            <p>Ask about cookies, browser storage or privacy settings. The contact form opens with Privacy Request selected.</p>
          </div>
          <Link href={privacyForm} className="akc-button">
            Contact AkiGO <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </MarketingLayout>
  );
}
