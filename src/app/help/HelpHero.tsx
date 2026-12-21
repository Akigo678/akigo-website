"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, Headphones, Search, X } from "lucide-react";

const topics = [
  { title: "Rides", description: "Bookings, pickups, cancellations and refunds", href: "#rider-help", image: "/images/help-topics/rides.webp", words: "rider trip ride booking cancel pickup refund" },
  { title: "Driving", description: "Applications, trips, earnings and payouts", href: "#driver-help", image: "/images/help-topics/driving.webp", words: "driver onboarding vehicle documents earnings payout" },
  { title: "Deliveries", description: "Pickup, tracking, drop-off and missing items", href: "#delivery-help", image: "/images/help-topics/deliveries.webp", words: "courier package food restaurant delivery missing" },
  { title: "Business", description: "Merchant accounts, orders and partnerships", href: "#business-help", image: "/images/help-topics/business.webp", words: "merchant restaurant business partner order" },
  { title: "Payments", description: "Cards, wallets, charges and refunds", href: "#payments-help", image: "/images/help-topics/payments.webp", words: "charge billing payment money wallet refund" },
  { title: "Safety", description: "Emergency guidance and reporting concerns", href: "#safety-help", image: "/images/help-topics/safety.webp", words: "security concern incident emergency report" },
];

export default function HelpHero() {
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  function clearSearch() {
    setQuery("");
    searchInput.current?.focus();
  }

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return topics;
    return topics.filter((topic) => `${topic.title} ${topic.description} ${topic.words}`.toLowerCase().includes(search));
  }, [query]);

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#060806] pt-[88px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/help/akigo-help-background-bright.png')" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-black/35" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-[linear-gradient(90deg,rgba(3,6,3,.78),rgba(3,6,3,.28)_55%,rgba(3,6,3,.08))]" />
      <div className="site-container relative grid grid-cols-1 gap-12 pb-20">
        <div className="flex min-h-[672px] max-w-[680px] flex-col justify-center py-12">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#96ed08]/25 bg-[#96ed08]/[.06] px-4 py-2 text-xs font-extrabold uppercase tracking-[.15em] text-[#96ed08]">
            <span className="size-2 rounded-full bg-[#96ed08]" /> AkiGO Help Center
          </p>
          <h1 className="font-display mt-8 text-[clamp(3.4rem,5vw,6.4rem)] font-extrabold leading-[.99] tracking-[-.065em] text-white">
            Here to help.<span className="mt-2 block text-[#96ed08]">Every step of the way.</span>
          </h1>
          <p className="mt-7 max-w-[550px] text-lg leading-8 text-white/70">
            Get straightforward answers for rides, deliveries, driving, payments and your AkiGO account.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#support-request" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#96ed08] px-7 font-bold text-black transition hover:bg-[#b6ff48]">
              Contact support <ArrowRight size={18} />
            </a>
            <Link href="/safety" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[.045] px-7 font-bold text-white transition hover:border-[#96ed08]/70">
              Safety Center <ArrowRight size={18} />
            </Link>
          </div>
          <p className="mt-7 flex items-center gap-2 text-sm text-white/45"><Headphones size={17} className="text-[#96ed08]" /> Support for riders, drivers, couriers and businesses</p>
        </div>

        <div aria-labelledby="akigo-topic-title" role="region" className="min-w-0">
          <div className="grid items-center gap-6 md:grid-cols-2 md:gap-8">
            <div>
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.18em] text-[#96ed08]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
                How can we help?
              </p>
              <h2 id="akigo-topic-title" className="font-display mt-3 text-[clamp(2rem,4.3vw,3.25rem)] font-bold leading-[1.04] tracking-[-.055em] text-white">
                Find your <span className="text-[#96ed08]">answer</span>
              </h2>
            </div>
            <div className="flex min-h-14 min-w-0 items-center gap-3 rounded-full border border-white/25 bg-[#101310] pl-4 pr-2 focus-within:border-[#96ed08] focus-within:ring-2 focus-within:ring-[#96ed08]/20 sm:min-h-16 sm:pl-6">
              <label htmlFor="akigo-help-search" className="sr-only">Search support topics</label>
              <Search aria-hidden="true" size={22} className="shrink-0 text-[#96ed08]" />
              <input
                ref={searchInput}
                id="akigo-help-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && !event.nativeEvent.isComposing) clearSearch();
                }}
                placeholder="Search rides, refunds, deliveries…"
                className="min-w-0 flex-1 bg-transparent py-3 text-base text-white caret-[#96ed08] outline-none placeholder:text-white/60 max-[360px]:placeholder:text-sm"
              />
              {query && (
                <button type="button" onClick={clearSearch} aria-label="Clear search" className="grid size-11 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#96ed08]">
                  <X aria-hidden="true" size={20} />
                </button>
              )}
            </div>
          </div>

          <div className="mb-4 mt-8 flex items-center justify-between gap-4 sm:mt-10">
            <h3 className="text-base font-bold text-white sm:text-lg">{query.trim() ? "Matching support topics" : "Browse by topic"}</h3>
            <span role="status" aria-atomic="true" className="shrink-0 text-sm font-medium text-white/65">
              {filtered.length} {filtered.length === 1 ? "topic" : "topics"}
            </span>
          </div>

          {filtered.length ? (
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {filtered.map(({ title, description, href, image }) => (
                <a
                  key={href}
                  href={href}
                  className="group grid min-w-0 grid-cols-[32%_1fr] overflow-hidden rounded-2xl border border-white/15 bg-[#101310] transition-colors hover:border-[#96ed08]/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#96ed08] sm:flex sm:flex-col sm:rounded-[1.4rem]"
                >
                  <span className="relative block min-h-28 overflow-hidden bg-[#1b211b] sm:aspect-[768/378] sm:w-full">
                    <Image
                      src={image}
                      alt=""
                      width={768}
                      height={378}
                      unoptimized
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover object-[28%_center] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col justify-center p-3.5 min-[400px]:p-4 sm:justify-start sm:px-5 sm:pb-5 sm:pt-4">
                    <span className="flex items-center justify-between gap-2 text-lg font-bold tracking-[-.025em] text-white sm:text-xl">
                      {title}
                      <ArrowRight aria-hidden="true" size={20} className="shrink-0 text-[#96ed08] motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1 block text-sm leading-5 text-white/70 sm:text-[.9375rem] sm:leading-[1.45]">{description}</span>
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-white/15 bg-[#101310] p-6 text-base leading-7 text-white/80">
              No matching topics. Try “ride,” “payment,” or “delivery,” or{" "}
              <a href="#support-request" className="font-bold text-[#96ed08] underline underline-offset-4">contact support</a>.
            </p>
          )}

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#96ed08]/20 bg-[#96ed08]/[.055] p-4 sm:px-5">
            <AlertTriangle aria-hidden="true" size={19} className="mt-0.5 shrink-0 text-[#96ed08]" />
            <p className="text-sm leading-6 text-white/80">In immediate danger, contact local emergency services. AkiGO support is not an emergency-response service.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
