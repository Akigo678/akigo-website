import type { Metadata } from "next";
import {
  ArrowDown, ArrowRight, Check, CircleAlert, Download, Headphones,
  ShieldCheck, Smartphone,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import { SupportEmailCard } from "./SupportEmailCard";
import "./delete-account.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://akigo.org";

export const metadata: Metadata = {
  title: "Delete Your AkiGO Account | AkiGO",
  description:
    "Delete your AkiGO Rider account and request deletion of associated personal information.",
  alternates: {
    canonical: `${SITE_URL}/delete-account`,
  },
  openGraph: {
    title: "Delete Your AkiGO Account | AkiGO",
    description:
      "Delete your AkiGO Rider account and request deletion of associated personal information.",
    url: `${SITE_URL}/delete-account`,
    siteName: "AkiGO",
    type: "website",
  },
};

const supportEmail = "support@akigo.org";
const privacyForm = "/contact?inquiry=privacy#contact-form";

const steps = [
  <>Open the <strong>AkiGO Rider</strong> app</>,
  <>Sign in to your account</>,
  <>Open your <strong>Profile</strong> or <strong>Settings</strong></>,
  <>Scroll to the bottom of the page</>,
  <>Tap <strong>Delete Account</strong></>,
  <>Review the warning and confirm the deletion request</>,
];

const information = [
  {
    id: "removed",
    title: "What information is deleted",
    description: "When account deletion is completed, AkiGO deletes or de-identifies personal information associated with your account, subject to applicable legal requirements.",
    items: [
      "Account profile information",
      "Authentication and account-identifying information",
      "Saved rider preferences",
      "Personal information no longer required to provide services",
    ],
  },
  {
    id: "retained",
    title: "Information that may be retained",
    description: "Certain information may be retained where required for legal, payment, tax, fraud-prevention, safety, dispute-resolution, security, or regulatory purposes.",
    items: [
      "Payment and transaction records when required",
      "Trip and usage records where legally required",
      "Fraud-prevention and security information",
      "Regulatory and legal compliance records",
    ],
  },
];

export default function DeleteAccountPage() {
  return (
    <MarketingLayout>
      <div className="akd-page">
        <section className="akd-hero" aria-labelledby="delete-title">
          <img
            src="/images/delete-account/akigo-account-privacy-team.png"
            width="1672" height="941" alt="" fetchPriority="high"
          />
          <div className="site-container">
            <div className="akd-intro">
              <div className="akd-tag"><ShieldCheck size={17} aria-hidden="true" /> Account &amp; data control</div>
              <h1 id="delete-title" className="font-display">Delete your <span>AkiGO account.</span></h1>
              <p>
                You can permanently delete your AkiGO Rider account and request
                deletion of the personal information associated with it.
              </p>
              <nav aria-label="Choose how to request account deletion">
                <a className="akd-btn" href="#in-app">
                  In the Rider app <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a className="akd-btn akd-dark" href="#without-app">
                  Without the app <ArrowDown size={18} aria-hidden="true" />
                </a>
              </nav>
            </div>
          </div>
        </section>
        <div className="site-container akd-content">
          <aside className="akd-notice" aria-labelledby="deletion-warning">
            <CircleAlert aria-hidden="true" size={27} />
            <div>
              <h2 id="deletion-warning">Account deletion is permanent</h2>
              <p id="deletion-consequences">
                Once your deletion request is completed, you may no longer be
                able to recover your AkiGO Rider account, profile, saved
                preferences, or other account information.
              </p>
            </div>
            <a href="#data">What happens to my data? <ArrowDown size={16} aria-hidden="true" /></a>
          </aside>
          <div className="akd-pair akd-methods">
            <section className="akd-panel" id="in-app" tabIndex={-1} aria-labelledby="app-title">
              <div className="akd-picture">
                <img src="/images/delete-account/rider.webp" width="884" height="440" alt="" />
                <div className="akd-tag"><Smartphone size={16} aria-hidden="true" /> Option 1</div>
              </div>
              <div className="akd-pad">
                <h2 id="app-title">Delete your account in the AkiGO app</h2>
                <p>The fastest way to delete your account is directly from the AkiGO Rider app.</p>
                <ol role="list">
                  {steps.map((step, i) => (
                    <li key={i}>
                      <span className="akd-num" aria-hidden="true">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <a className="akd-btn akd-outline" href="/download#rider">
                  <Download size={18} aria-hidden="true" /> Download AkiGO Rider
                </a>
              </div>
            </section>
            <section className="akd-panel" id="without-app" tabIndex={-1} aria-labelledby="support-title">
              <div className="akd-picture">
                <img src="/images/delete-account/support.webp" width="884" height="440" alt="" />
                <div className="akd-tag"><Headphones size={16} aria-hidden="true" /> Option 2</div>
              </div>
              <div className="akd-pad">
                <h2 id="support-title">Request deletion without the app</h2>
                <p>If you no longer have access to the AkiGO Rider app, send an account deletion request to AkiGO Support.</p>
                <p className="akd-direction">
                  Ask us to delete your Rider account. Include the email address or phone number
                  associated with your AkiGO account so we can identify the correct account.
                </p>
                <a className="akd-btn" href={privacyForm} aria-describedby="request-note deletion-warning">
                  Request Account Deletion <ArrowRight size={18} aria-hidden="true" />
                </a>
                <p className="akd-note" id="request-note">
                  This opens the contact form with <strong>Privacy Request</strong> selected.
                  Complete the form and select <strong>Send Message</strong>.
                </p>
                <SupportEmailCard email={supportEmail} />
              </div>
            </section>
          </div>
          <div className="akd-pair" id="data" tabIndex={-1}>
            {information.map(({ id, title, description, items }) => (
              <section key={id} className="akd-panel" aria-labelledby={id + "-title"}>
                <div className="akd-art">
                  <img src={`/images/delete-account/${id}.webp`} width="884" height="440" loading="lazy" alt="" />
                  <h2 id={id + "-title"}>{title}</h2>
                </div>
                <div className="akd-pad">
                  <p>{description}</p>
                  <ul role="list">
                    {items.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true"><Check size={14} strokeWidth={2.6} /></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
          <section id="help" className="akd-help" aria-labelledby="help-title">
            <div>
              <h2 id="help-title">Need help?</h2>
              <p>Contact AkiGO Support if you have questions about your account, privacy, or deletion request.</p>
            </div>
            <div className="akd-actions">
              <a className="akd-policy" href="/privacy">Privacy Policy</a>
              <a className="akd-btn" href={privacyForm}>Contact Support <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </section>
        </div>
      </div>
    </MarketingLayout>
  );
}
