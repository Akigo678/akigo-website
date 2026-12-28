
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, FileText, Users } from "lucide-react";
import { MarketingLayout } from "@/components/marketing";
import InvestorInquiryForm from "./InvestorInquiryForm";
import styles from "../investors.module.css";

export const metadata: Metadata = {
  title: "Contact Investor Relations",
  alternates: {
    canonical: "https://akigo.org/investors/contact",
  },
};

export default function InvestorContactPage() {
  return (
    <MarketingLayout>
      <div className={styles.page}>
        <section className={styles.detailHero}>
          <div className={styles.inner}>
            <Link href="/investors" className={styles.backLink}>
              ← Investor Relations
            </Link>
            <span className={styles.kicker}>INVESTOR RELATIONS</span>
            <h1>Connect with our team.</h1>
            <p>
              Learn more about AkiGO, our business strategy
              and our approach to responsible growth.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.contactGrid}>
            <aside>
              <span className={styles.eyebrow}>GET IN TOUCH</span>
              <h2>Investor inquiries.</h2>
              <p className={styles.intro}>
                Request information or a conversation with
                AkiGO's leadership team.
              </p>

              {[
                {icon: FileText, title: "Company information",
                 text: "Learn about our platform and business strategy."},
                {icon: Users, title: "Leadership conversations",
                 text: "Request a meeting with our team."},
                {icon: ShieldCheck, title: "Responsible information sharing",
                 text: "Private materials are subject to review and authorization."},
              ].map(({icon: Icon, title, text}) => (
                <div className={styles.contactFeature} key={title}>
                  <Icon size={25}/>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}

              <p className={styles.note}>
                Do not submit banking information, identity documents,
                passwords or other sensitive financial information.
              </p>
            </aside>

            <InvestorInquiryForm />
          </div>
        </section>

        <div className={styles.disclaimer}>
          Submitting an inquiry does not constitute an investment
          commitment, securities offering or approval of investor access.
        </div>
      </div>
    </MarketingLayout>
  );
}
