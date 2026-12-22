import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Link2, List, Printer, Search, X } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import AccessibilityReader from "./AccessibilityReader";
import "./accessibility-reader.css";

export const metadata: Metadata = {
  title: "Accessibility Statement | AkiGO",
  description: "Read about accessibility on AkiGO, find ways to get help, report a barrier or ask for information in another format.",
};

const EFFECTIVE_DATE = "July 31, 2026";
const LAST_UPDATED = "December 22, 2026";
const FEEDBACK = "/contact?inquiry=accessibility#contact-form";
const CONTACT_EMAIL = "akigo678@gmail.com";

const tableOfContents = [
  { id: "commitment", label: "1. Our Accessibility Commitment" },
  { id: "standard", label: "2. Accessibility Standard" },
  { id: "scope", label: "3. Scope of This Statement" },
  { id: "features", label: "4. Accessibility Features" },
  { id: "keyboard", label: "5. Keyboard and Focus Support" },
  { id: "visual", label: "6. Visual Accessibility" },
  { id: "screen-readers", label: "7. Screen Reader Support" },
  { id: "forms", label: "8. Forms and Error Handling" },
  { id: "media", label: "9. Audio and Video Content" },
  { id: "mobile", label: "10. Mobile Accessibility" },
  { id: "continuous-improvement", label: "11. Continuous Improvement and Testing" },
  { id: "compatibility", label: "12. Browser and Platform Compatibility" },
  { id: "limitations", label: "13. Known Limitations" },
  { id: "third-party", label: "14. Third-Party Content" },
  { id: "alternatives", label: "15. Alternative Access" },
  { id: "feedback", label: "16. Accessibility Feedback" },
  { id: "response", label: "17. How We Review Reports" },
  { id: "changes", label: "18. Updates to This Statement" },
  { id: "contact", label: "19. Contact Information" },
] as const;

const areas = [
  ["keyboard", "keyboard", "Keyboard access", "Move between links, buttons and form fields without a mouse."],
  ["focus", "focus", "Visible focus", "See which button or field you’ve reached as you move through a page."],
  ["contrast", "visual", "Color and contrast", "Read a trip update or spot an error without relying on color alone."],
  ["structure", "features", "Clear structure", "Use headings and labels to find the next step in a task."],
  ["alternatives", "screen-readers", "Text alternatives", "Hear what an icon does or get route information in words."],
  ["responsive", "mobile", "Responsive access", "Use a smaller screen or larger text while keeping controls within reach."],
] as const;

const questions = [
  ["How can I get directions without a map?", "Tell us which route or part of the map is hard to use. You can ask for written directions, a pickup landmark or a description of the drop-off point."],
  ["Can I get a transcript or captions?", "Share the title or link of the audio or video. Tell us whether captions, a transcript or a written summary would help."],
  ["What if I can’t swipe or drag?", "Name the screen and what you want to do, such as moving a pickup pin. Ask whether there’s a button, keyboard command or another way to complete that step."],
  ["What if the form itself is hard to use?", <>Email <strong>{CONTACT_EMAIL}</strong> with the page name and the step where you got stuck. You can ask for simpler instructions or another way to send your request.</>],
] as const;

const text: Record<(typeof tableOfContents)[number]["id"], ReactNode> = {
  commitment: <>
    <p>AkiGO Technologies LLC works to make our websites and apps easier to use for people with disabilities. That includes people with visual, hearing, mobility, speech, cognitive and neurological disabilities.</p>
    <p>We consider how people use screen readers, keyboards, voice control, switches, magnification, captions and other assistive tools as we plan, design, build, test and update our products and support services.</p>
  </>,
  standard: <>
    <p>Our goal is to meet Level AA of the <a href="https://www.w3.org/TR/WCAG22/">Web Content Accessibility Guidelines (WCAG) 2.2</a>. These guidelines describe how to make content easier to perceive, operate and understand, and how to make it work with assistive technology.</p>
    <p>We are working toward that goal. Some pages, app screens, components and third-party services may fall short of the standard.</p>
    <p>Disability, consumer protection, transportation, employment and public accommodation laws may also apply.</p>
  </>,
  scope: <>
    <p>This statement covers AkiGO services that link here. They include our website, rider and driver apps, deliveries, business tools, account screens, help and safety information, and support forms.</p>
    <p>Employment, business partnerships, transportation, healthcare services, physical locations and specialized programs may have separate accessibility requirements or accommodations.</p>
  </>,
  features: <>
    <p>Here’s what we aim to provide. Features can vary by page, app, device and stage of development.</p>
    <ul>
      <li>Page titles, headings and landmarks that help you find your place.</li>
      <li>Descriptive links, consistent menus and easy-to-find help.</li>
      <li>Visible keyboard focus and buttons large enough to tap.</li>
      <li>Labels for required fields and errors that explain how to make a correction.</li>
      <li>Layouts that adjust when you enlarge text or zoom in.</li>
      <li>Text descriptions for meaningful images and cues that work without color.</li>
    </ul>
  </>,
  keyboard: <>
    <p>You should be able to use a keyboard or equivalent input to move through links, buttons, menus, forms and dialogs in a logical order. On this page, use Tab to move forward and Shift + Tab to move back.</p>
    <p id="focus" tabIndex={-1}><strong>Visible focus.</strong> A clear outline should show which control you’re on. Headers and pop-ups should leave that control visible. If a dialog keeps focus inside it, you should be able to close it and return to the page.</p>
    <p>In the statement search, press Enter to jump to the first match. Press Escape to clear your search. On smaller screens, press Escape again to close the contents.</p>
  </>,
  visual: <>
    <p>We aim for readable text, strong contrast and enough space between controls. You should be able to enlarge text or zoom in and read it without unnecessary side-to-side scrolling.</p>
    <p>Trip updates, errors, warnings and confirmations should include words or icons. Their meaning should be clear without relying on color, position, shape or animation alone. Motion should avoid flashing and respect reduced-motion settings where supported.</p>
  </>,
  "screen-readers": <>
    <p>We aim to use headings in reading order, page landmarks, form labels and descriptive control names. A screen reader should be able to announce important changes, such as a form error.</p>
    <p>Images and icons that carry meaning should have a text equivalent. Screen readers should skip purely decorative images. Maps, charts and other complex visuals may need a separate description.</p>
  </>,
  forms: <>
    <p>Forms should identify required fields, show clear instructions and explain which field needs attention and how to fix it. Wherever practical, we aim to keep valid entries so you don’t have to enter them again.</p>
    <p>Signing in should avoid unnecessary memory tests, puzzles or steps that are difficult to complete with assistive technology.</p>
  </>,
  media: <>
    <p>For recorded video with speech, we aim to provide captions or an equivalent alternative. Audio recordings should include a transcript where needed. Visual details that matter to the story may need audio description or an explanation in writing.</p>
    <p>If sound plays automatically, you should be able to pause, stop or control it with accessible controls.</p>
  </>,
  mobile: <>
    <p>Our rider and driver apps aim to support device text sizes, screen readers, changes in orientation and a logical focus order. Buttons should have clear labels and enough room to tap.</p>
    <p>Where practical, we check maps, gestures, location controls, notifications, live trip updates and safety tools with iOS VoiceOver, Android TalkBack, keyboards, switch control, magnification and voice input.</p>
  </>,
  "continuous-improvement": <>
    <p>We review feedback and evaluate accessibility as we plan and release updates. Our checks may include automated tests, keyboard and screen reader reviews, contrast checks and testing at different zoom levels and screen sizes.</p>
    <p>We also review everyday tasks by hand where practical. Feedback from people who use AkiGO can reveal barriers that automated tools miss.</p>
  </>,
  compatibility: <>
    <p>We design for current versions of Chrome, Safari, Firefox and Microsoft Edge, as well as modern iOS and Android devices.</p>
    <p>Your experience can vary with your browser, operating system, device settings and assistive tools. Updating your software may help. If you still run into a barrier, you can <a href={FEEDBACK}>ask for help</a>.</p>
  </>,
  limitations: <>
    <p>As we develop and test our services, you may encounter these barriers.</p>
    <ul>
      <li><strong>Embedded tools.</strong> Map providers, payment services and app stores control how parts of their products work.</li>
      <li><strong>New features.</strong> A feature still in development may be missing some accessibility support.</li>
      <li><strong>Uploads.</strong> Images, documents and attachments from users, drivers, merchants and partners may lack descriptions.</li>
      <li><strong>Live routes.</strong> You may need written trip or delivery details to follow a route shown on a map.</li>
    </ul>
    <p>We update this section as we identify and fix barriers.</p>
  </>,
  "third-party": <>
    <p>Other companies may provide maps, payments, app store pages, identity checks, messaging tools, documents and embedded content. We consider accessibility when choosing and setting up those services, but we have limited control over them.</p>
    <p>If a provider’s tool blocks your progress, we’ll look for another way to help where reasonably possible.</p>
  </>,
  alternatives: <>
    <p>If you can’t use a feature, map, form or document, tell us what you need. Where reasonably possible, we can describe an image, provide another format, guide you through a step or suggest another way to complete it.</p>
    <p>Options depend on your request, the service, available technology, safety, identity checks and legal requirements.</p>
    <p><a href={FEEDBACK}>Request another format or way to get help</a></p>
  </>,
  feedback: <>
    <p>In the <a href={FEEDBACK}>accessibility support form</a>, tell us what you were trying to do, where you got stuck and what would help. If you know the page name, device, browser, app version or assistive tool, those details can help us reproduce the issue.</p>
    <p>Leave out passwords, verification codes, full card numbers, medical details and any other sensitive information we don’t need.</p>
  </>,
  response: <>
    <p>We consider how often the issue happens, how many people it affects, whether it creates a safety risk, which services it affects and whether there’s another way to finish the task.</p>
    <p>We can’t promise a fixed resolution time. Some fixes require design or engineering work, coordination with a provider, legal review or a larger product update. When practical, we offer a temporary alternative while we work on a longer-term fix.</p>
  </>,
  changes: <p>We may revise this statement as our services, standards, testing methods, known limitations, contact options and legal obligations change. We’ll update the date at the top of the page and may share significant changes separately.</p>,
  contact: <>
    <p>Contact AkiGO Technologies LLC to report a barrier, ask a question or request an alternative format.</p>
    <p><a href={FEEDBACK}>Open the accessibility support form</a></p>
    <p>If you can’t use the form, email <strong>{CONTACT_EMAIL}</strong>. For general support, visit the <a href="/help">Help Center</a>.</p>
  </>,
};

export default function AccessibilityPage() {
  return (
    <>
      <a className="aka-skip" href="#statement">Skip to accessibility statement</a>
      <MarketingLayout>
      <div className="aka-page" lang="en">
        <section className="aka-hero" aria-labelledby="accessibility-heading">
          <div className="aka-scene">
            <img src="/images/accessibility/akigo-accessibility-office.png" width={1672} height={941}
                 fetchPriority="high" alt="A wheelchair user and an AkiGO team member working together at a laptop." />
            <div className="site-container">
              <div className="aka-lead">
                <div className="aka-tag">AkiGO accessibility</div>
                <h1 id="accessibility-heading">Accessibility <span>Statement.</span></h1>
                <p>If a page, app or form gets in your way, tell us where you got stuck. You can also ask for information in a different format.</p>
                <div className="aka-actions">
                  <a className="aka-button" href={FEEDBACK}>Report a barrier <ArrowRight size={18} aria-hidden="true" /></a>
                  <a className="aka-button aka-secondary" href="#statement">Read statement</a>
                </div>
                <div className="aka-dates">
                  <span>Effective {EFFECTIVE_DATE}</span>
                  <span>Last updated {LAST_UPDATED}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="aka-areas site-container" aria-labelledby="accessibility-areas">
          <p className="aka-overline">Accessibility areas</p>
          <h2 id="accessibility-areas">Ways to use AkiGO</h2>
          <p className="aka-intro">We’re working toward <a href="#standard">WCAG 2.2 Level AA</a>. Choose a topic to read what we aim to support and where you may still run into barriers.</p>
          <div className="aka-grid">
            {areas.map(([image, target, title, caption]) => (
              <a className="aka-card" key={image} href={"#" + target}>
                <img src={"/images/accessibility/areas/" + image + ".webp"} width={618} height={412}
                     alt="" loading="lazy" decoding="async" />
                <div>
                  <h3>{title} <ArrowUpRight size={21} aria-hidden="true" /></h3>
                  <p>{caption}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="statement" tabIndex={-1} className="aka-reader" aria-label="Accessibility Statement">
          <div className="site-container aka-shell">
            <AccessibilityReader />
            <aside className="aka-side">
              <div className="aka-tools">
                <div className="aka-name">
                  <List aria-hidden="true" size={21} /> Contents
                </div>
                <button type="button" className="aka-toggle" aria-expanded="false" aria-controls="aka-menu">
                  <List aria-hidden="true" size={20} /> Contents <ChevronDown aria-hidden="true" size={15} />
                </button>
                <span className="aka-place"><span>01</span> / {tableOfContents.length}</span>
                <button type="button" className="aka-size" aria-pressed="false"
                        aria-label="Larger statement text" title="Larger statement text">A+</button>
                <button type="button" className="aka-print" aria-label="Print or save as PDF" title="Print or save as PDF">
                  <Printer size={18} aria-hidden="true" />
                </button>
              </div>
              <div className="aka-menu" id="aka-menu">
                <div role="search" className="aka-search">
                  <Search size={17} aria-hidden="true" />
                  <input aria-label="Search the statement" placeholder="Search the statement" type="search"
                         maxLength={120} autoComplete="off" enterKeyHint="search" aria-controls="aka-index" />
                  <button type="button" className="aka-clear" aria-label="Clear search" hidden>
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <div role="status" className="aka-results" aria-live="polite" />
                <nav className="aka-index" id="aka-index" aria-label="Accessibility Statement sections">
                  {tableOfContents.map(({id,label}, i) => (
                    <a key={id} aria-label={label} href={"#" + id}>
                      <span>{String(i+1).padStart(2,"0")}</span>
                      {label.replace(/^\d+\. /,"")}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
            <article className="aka-doc" aria-label="Accessibility Statement">
              <div className="aka-print-heading">
                <strong>AkiGO Technologies LLC</strong>
                <p>Accessibility Statement</p>
                <span>Effective {EFFECTIVE_DATE} · Last updated {LAST_UPDATED}</span>
              </div>
              {tableOfContents.map(({ id, label }, i) => (
                <section key={id} id={id} tabIndex={-1} aria-labelledby={id + "-title"} className="aka-section">
                  <div className="aka-content">
                    <div className="aka-head">
                      <h2 id={id + "-title"}>
                        <span>{String(i+1).padStart(2,"0")}</span>
                        {label.replace(/^\d+\. /,"")}
                      </h2>
                      <a className="aka-link" href={"#" + id} title="Link to this section"
                         aria-label={"Link to section " + label}>
                        <Link2 size={19} aria-hidden="true" />
                      </a>
                    </div>
                    <div className="aka-body">{text[id]}</div>
                  </div>
                </section>
              ))}
              <nav className="aka-end" aria-label="After the statement">
                <a href="#statement"><ArrowRight size={17} aria-hidden="true" /> Back to contents</a>
                <a href="#access-help">Common questions <ArrowRight size={17} aria-hidden="true" /></a>
              </nav>
            </article>
          </div>
        </section>

        <section className="aka-resources" id="access-help" aria-labelledby="help-heading">
          <div className="site-container">
            <div className="aka-faq">
              <div>
                <p className="aka-overline">Alternative access</p>
                <h2 id="help-heading">What would help you?</h2>
              </div>
              <div>
                {questions.map(([question, answer]) => (
                  <details key={question}>
                    <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
            <div className="aka-request">
              <div>
                <p className="aka-overline">Accessibility feedback</p>
                <h2>Found a barrier on AkiGO?</h2>
                <p>Tell us which step was difficult and what would make it easier.</p>
              </div>
              <a className="aka-button" href={FEEDBACK}>Report an accessibility issue <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </div>
      </MarketingLayout>
    </>
  );
}
