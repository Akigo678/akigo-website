import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Ban,
  CalendarClock,
  ChevronRight,
  Headphones,
  MapPinned,
  PackageCheck,
  Plus,
  RefreshCcw,
} from "lucide-react";

import { MarketingLayout, primaryButton } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Delivery FAQ",
  description:
    "Check which items you can send with AkiGO and get help with pickup times, tracking, failed deliveries and refunds.",
  alternates: { canonical: "/faq/delivery" },
};

const faqSections = [
  {
    id: "eligible-items",
    title: "Eligible items",
    icon: PackageCheck,
    items: [
      {
        question: "What can I send with AkiGO?",
        answer:
          "Meals from participating restaurants, retail purchases, everyday packages and approved documents may qualify. Check the delivery options for your location and item before requesting a pickup.",
      },
      {
        question: "Can AkiGO deliver restaurant meals?",
        answer:
          "Participating restaurants can offer meal delivery in areas where the service is active. Check the options for your address.",
      },
      {
        question: "Can I send documents or business materials?",
        answer:
          "Approved documents and business materials may qualify. If an item needs special handling, check with support before you send it.",
      },
      {
        question: "Are there size or weight limits?",
        answer:
          "Yes. Limits vary by item, vehicle and delivery type. Check the limits for your request or ask support if you’re unsure.",
      },
      {
        question: "Can fragile or temperature-sensitive items be delivered?",
        answer:
          "Check first. Only send items that the available service can handle. Standard delivery does not guarantee refrigeration or special handling.",
      },
      {
        question: "Who is responsible for packaging the item?",
        answer:
          "The sender or business usually packs, seals and labels the item. Include any instructions the courier needs to collect and deliver it.",
      },
    ],
  },
  {
    id: "prohibited-items",
    title: "Prohibited items",
    icon: Ban,
    items: [
      {
        question: "What items are prohibited?",
        answer:
          "Do not send illegal or stolen goods. Weapons, hazardous materials, live animals, cash and other restricted items are subject to AkiGO’s delivery rules. Check the delivery terms before requesting a pickup.",
      },
      {
        question: "Can I send prescription medication?",
        answer:
          "Only if AkiGO explicitly approves that service for your item and location. Keep prescription medication out of standard packages.",
      },
      {
        question: "Can alcohol or age-restricted products be delivered?",
        answer:
          "Only when AkiGO expressly allows that product and the service can meet the required age and identity checks.",
      },
      {
        question: "Can I send cash, gift cards, or highly valuable items?",
        answer:
          "Cash, gift cards and valuables may be restricted. Confirm eligibility with support before you arrange a pickup.",
      },
      {
        question: "What happens if a prohibited item is discovered?",
        answer:
          "AkiGO may decline or cancel the request, hold or return the item, or ask for more information. The next steps depend on the item and the circumstances.",
      },
    ],
  },
  {
    id: "tracking",
    title: "Tracking",
    icon: MapPinned,
    items: [
      {
        question: "Can I track a delivery in real time?",
        answer:
          "When live tracking is available, open your delivery in the app to see the latest courier location and delivery status.",
      },
      {
        question: "When does tracking begin?",
        answer:
          "Updates can begin after a courier accepts the request or AkiGO assigns one. The details you see depend on the delivery stage.",
      },
      {
        question: "Why has the courier location stopped updating?",
        answer:
          "A weak signal, GPS issues or a temporary delay can interrupt location updates. Check the latest status and contact support if the delay continues.",
      },
      {
        question: "How will I know the delivery was completed?",
        answer:
          "Check the delivery status for confirmation. Depending on your request, you may also see a photo, signature or delivery note.",
      },
      {
        question: "Can the sender and recipient both receive updates?",
        answer:
          "That depends on your delivery settings, the contact information you provided and the sharing options available for the request.",
      },
    ],
  },
  {
    id: "scheduling",
    title: "Scheduling",
    icon: CalendarClock,
    items: [
      {
        question: "Can I schedule a delivery in advance?",
        answer:
          "If scheduling is available for your delivery, choose a future pickup window before you submit the request.",
      },
      {
        question: "How far in advance can I schedule?",
        answer:
          "Check the pickup windows shown for your request. Times depend on the delivery type, location, business hours and courier availability.",
      },
      {
        question: "Does scheduling guarantee a courier?",
        answer:
          "No. Scheduling lets you submit the request early. A courier still needs to be available in your area.",
      },
      {
        question: "Can I edit or cancel a scheduled delivery?",
        answer:
          "Open the request to see your options. Changes depend on timing, whether a courier has been assigned and whether pickup has started. Check for fees before canceling.",
      },
      {
        question: "Can businesses create recurring deliveries?",
        answer:
          "Some approved business accounts may have recurring pickup options. Ask AkiGO about the schedule and service area your team needs.",
      },
    ],
  },
  {
    id: "failed-delivery",
    title: "Failed deliveries",
    icon: AlertTriangle,
    items: [
      {
        question: "Why might a delivery fail?",
        answer:
          "Common reasons include an incorrect address, a closed business, missing access instructions or a recipient who can’t be reached.",
      },
      {
        question: "What does the courier do if the recipient is unavailable?",
        answer:
          "The courier may try to contact the recipient and follow the approved drop-off instructions. If the handoff fails, check the delivery status or contact support for next steps.",
      },
      {
        question: "Will the item be returned to the pickup location?",
        answer:
          "That depends on the item, your instructions and the available return options. Check for any return fee before confirming a return.",
      },
      {
        question: "Can a courier leave the item unattended?",
        answer:
          "Only when the delivery instructions and item rules allow it. Some deliveries require the recipient to confirm the handoff.",
      },
      {
        question: "What if the item is damaged during delivery?",
        answer:
          "Keep the packaging and take photos of the damage. Send support your delivery reference, a description of the item and what happened.",
      },
      {
        question: "What if the delivery address is wrong?",
        answer:
          "Check for an edit option right away. If you can’t change the address, contact support. Changes after pickup may be limited or affect the price.",
      },
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    icon: RefreshCcw,
    items: [
      {
        question: "When might a delivery refund be available?",
        answer:
          "Contact support with your delivery reference and what happened. Refund eligibility depends on the delivery status, payment method, timing and applicable terms.",
      },
      {
        question: "Will I receive a full refund if no courier is assigned?",
        answer:
          "An unfulfilled request may qualify for a refund or a release of the payment hold. Ask support to check the status of your payment.",
      },
      {
        question: "Are cancellation fees possible?",
        answer:
          "Yes. A fee may apply depending on when you cancel, whether a courier was assigned and how far preparation or pickup has progressed.",
      },
      {
        question: "How long does a refund take?",
        answer:
          "Once a refund is approved, the time it takes to appear depends on your payment method, bank or payment provider.",
      },
      {
        question: "What if I disagree with a charge?",
        answer:
          "Contact support with the delivery reference, date, amount and a brief explanation of the charge you want reviewed.",
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    icon: Headphones,
    items: [
      {
        question: "How do I contact delivery support?",
        answer:
          "Visit the AkiGO Help Center and choose the topic that matches your issue. If support is available in the app, you can also open the delivery and request help there.",
      },
      {
        question: "What information should I provide?",
        answer:
          "Include your delivery reference, the date, what happened and any relevant photos or messages. Leave out passwords, verification codes and full card numbers.",
      },
      {
        question: "What should I do in an emergency?",
        answer:
          "If anyone is in immediate danger, contact local emergency services first. Once you’re safe, report the incident to AkiGO.",
      },
      {
        question: "Can support change an active delivery address?",
        answer:
          "Contact support as soon as possible. The courier’s location, the delivery stage and service area determine whether a change is possible.",
      },
      {
        question: "Is delivery support available 24/7?",
        answer:
          "Support hours and contact options can vary. Check the Help Center or your active delivery for the options available to you.",
      },
    ],
  },
];

export default function DeliveryFaqPage() {
  return (
    <MarketingLayout>
      <div className="site-container pb-16 pt-28 text-white sm:pt-32 lg:pb-24">
        <Link href="/deliver" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-white/80 hover:text-[#96ed08] focus-visible:outline-[#96ed08]">
          <ArrowLeft aria-hidden="true" size={17} />
          Back to delivery
        </Link>
        <header className="mt-4 flex items-center justify-between gap-8 border-b border-white/10 pb-8 sm:pb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#96ed08]">AkiGO Help</p>
            <h1 className="font-display mt-3 text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[1.05] tracking-[-0.055em]">
              Delivery <span className="text-[#96ed08]">FAQ</span>
            </h1>
            <p className="mt-4 max-w-xl text-pretty leading-7 text-white/75 sm:text-lg">
              Check what you can send, plan a pickup or get help with an order.
              Delivery options vary by location and item.
            </p>
          </div>
          <Image
            src="/images/delivery-faq/delivery-questions.webp"
            alt=""
            width={1024}
            height={768}
            unoptimized
            className="hidden h-auto w-52 shrink-0 sm:block lg:mr-14 lg:w-60"
          />
        </header>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <nav id="delivery-topics" aria-label="Delivery FAQ topics" className="scroll-mt-28">
            <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-white/70">Browse by topic</h2>
            <ul role="list" className="mt-4 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {faqSections.map(({ id, title, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex min-h-12 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-bold hover:border-[#96ed08]/50 hover:text-[#96ed08] focus-visible:outline-[#96ed08]"
                  >
                    <Icon aria-hidden="true" size={18} className="shrink-0 text-[#96ed08]" />
                    {title}
                    <ChevronRight aria-hidden="true" size={16} className="ml-auto shrink-0 text-white/60" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-12">
            {faqSections.map(({ id, title, items, icon: Icon }) => (
              <section key={id} id={id} aria-labelledby={`topic-${id}`} className="scroll-mt-28">
                <h2 id={`topic-${id}`} className="font-display flex items-center gap-3 text-2xl font-extrabold tracking-[-0.035em] sm:text-3xl">
                  <Icon aria-hidden="true" size={25} className="shrink-0 text-[#96ed08]" />
                  {title}
                </h2>
                <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#101110] px-4 sm:px-6">
                  {items.map(({ question, answer }) => (
                    <details key={question} className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold leading-6 hover:text-[#96ed08] focus-visible:outline-[#96ed08] sm:py-5 [&::-webkit-details-marker]:hidden">
                        {question}
                        <Plus aria-hidden="true" size={20} className="shrink-0 text-[#96ed08] group-open:rotate-45" />
                      </summary>
                      <p className="max-w-2xl pb-5 leading-7 text-white/80">{answer}</p>
                    </details>
                  ))}
                </div>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-x-5 text-sm">
                  <a href="#delivery-topics" className="inline-flex min-h-11 items-center gap-1.5 rounded text-white/70 hover:text-white focus-visible:outline-[#96ed08]">
                    <ArrowUp aria-hidden="true" size={15} /> Back to topics
                  </a>
                  {id === "prohibited-items" && (
                    <Link className="inline-flex min-h-11 items-center font-bold text-[#96ed08] hover:underline" href="/terms#delivery-terms">Delivery terms</Link>
                  )}
                  {id === "refunds" && (
                    <Link className="inline-flex min-h-11 items-center font-bold text-[#96ed08] hover:underline" href="/terms#cancellations">Cancellation and refund terms</Link>
                  )}
                  {id === "support" && (
                    <Link className="inline-flex min-h-11 items-center font-bold text-[#96ed08] hover:underline" href="/safety">Explore AkiGO safety</Link>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-6 rounded-[1.5rem] border border-[#96ed08]/20 bg-[#0d100b] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.035em] sm:text-3xl">Still need help?</h2>
            <p className="mt-2 text-white/75">Include your delivery reference if you have it.</p>
          </div>
          <Link href="/help" className={`${primaryButton} max-w-full shrink-0 text-center`}>
            Visit Help Center
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </MarketingLayout>
  );
}
