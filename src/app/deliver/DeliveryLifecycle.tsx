"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Bike } from "lucide-react";

const stages = [
  {
    title: "Request created",
    detail: "Pickup and drop-off details are confirmed.",
    image: "/images/delivery-lifecycle/request.webp",
    alt: "A baker checks her phone beside a box tied with a green ribbon.",
    story: "The bakery requests a pickup for a boxed cake.",
  },
  {
    title: "Courier assigned",
    detail: "A courier is getting ready for pickup.",
    image: "/images/delivery-lifecycle/assigned.webp",
    alt: "A courier checks the pickup details beside his parked bike.",
    story: "The courier checks the bakery’s pickup instructions.",
  },
  {
    title: "In transit",
    detail: "You can follow the courier’s route to the drop-off.",
    image: "/images/delivery-lifecycle/transit.webp",
    alt: "The courier cycles past a lake with the order in a delivery bag.",
    story: "The courier is on the way to the customer with the cake.",
  },
  {
    title: "Delivered",
    detail: "You receive confirmation of the drop-off.",
    image: "/images/delivery-lifecycle/delivered.webp",
    alt: "The courier hands the ribboned box to the customer at her door.",
    story: "The courier hands the cake to the customer.",
  },
];

export default function DeliveryLifecycle() {
  const [current, setCurrent] = useState(2);
  const last = stages.length - 1;

  return (
    <section
      aria-labelledby="delivery-lifecycle-heading"
      className="border-t border-white/[0.06] bg-[#050505] py-12 text-white sm:py-16 lg:py-20"
    >
      <div className="site-container grid items-center gap-y-6 lg:grid-cols-[1fr_1.08fr] lg:gap-x-14 lg:gap-y-7 xl:gap-x-20">
        <div className="mx-auto w-full max-w-xl lg:self-end">
          <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#96ed08]">
            <span aria-hidden="true" className="h-0.5 w-7 bg-[#96ed08]" />
            Delivery lifecycle
          </p>
          <h2
            id="delivery-lifecycle-heading"
            className="font-display mt-4 text-[clamp(1.875rem,9vw,2.125rem)] font-extrabold leading-[1.06] tracking-[-0.05em] sm:text-[clamp(2.125rem,4vw,3.25rem)]"
          >
            What each delivery <span className="block text-[#96ed08]">status means.</span>
          </h2>
          <p className="mt-4 max-w-md text-pretty text-base leading-6 text-white/75 sm:text-lg sm:leading-7">
            Choose a stage to follow a sample cake delivery from a local bakery to a customer’s door.
          </p>
        </div>

        <figure className="mx-auto w-full min-w-0 max-w-xl overflow-hidden rounded-[1.65rem] border border-white/[0.14] bg-[#101210] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative aspect-square">
            {stages.map((stage, index) => (
              <Image
                key={stage.image}
                src={stage.image}
                alt={stage.alt}
                width={621}
                height={621}
                unoptimized
                loading="lazy"
                aria-hidden={current !== index}
                className="absolute inset-0 block h-full w-full object-cover aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-300"
              />
            ))}
          </div>
          <figcaption className="relative flex items-end justify-between gap-3 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5">
            <div className="grid min-w-0 flex-1" aria-live="polite" aria-atomic="true">
              {/* Shared grid cell keeps both arrows steady when captions wrap. */}
              {stages.map((stage, index) => (
                <div
                  key={stage.title}
                  aria-hidden={index !== current}
                  className="col-start-1 row-start-1 min-w-0 aria-hidden:invisible"
                >
                  <p className="text-[0.6875rem] font-extrabold uppercase leading-4 tracking-[0.13em] text-[#96ed08] sm:text-xs">
                    Stage {index + 1} of {stages.length}
                    <span aria-hidden="true" className="hidden min-[28rem]:inline"> · </span>
                    <span className="block min-[28rem]:inline">{stage.title}</span>
                  </p>
                  <p className="mt-1.5 text-pretty text-sm font-medium leading-5 text-white/90 sm:text-base sm:leading-6">
                    {stage.story}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex shrink-0 gap-1.5 self-center sm:gap-2">
              <button
                type="button"
                aria-label="Previous delivery stage"
                onClick={() => setCurrent((i) => (i === 0 ? last : i - 1))}
                className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 text-white hover:border-[#96ed08] hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowLeft aria-hidden="true" size={19} />
              </button>
              <button
                type="button"
                aria-label="Next delivery stage"
                onClick={() => setCurrent((i) => (i === last ? 0 : i + 1))}
                className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 text-white hover:border-[#96ed08] hover:text-[#96ed08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight aria-hidden="true" size={19} />
              </button>
            </div>
          </figcaption>
        </figure>

        <ol
          role="list"
          aria-label="Sample delivery stages"
          className="mx-auto w-full min-w-0 max-w-xl lg:col-start-1 lg:row-start-2 lg:self-start"
        >
          {stages.map(({ title, detail }, index) => {
            const active = index === current;
            const complete = index < current || current === last;
            return (
              <li key={title} className="relative">
                {index !== last && (
                  <span
                    aria-hidden="true"
                    data-complete={complete}
                    className="pointer-events-none absolute left-[1.9375rem] top-1/2 z-10 h-full w-0.5 bg-[#393c38] data-[complete=true]:bg-[#96ed08] sm:left-[2.3125rem]"
                  />
                )}
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCurrent(index)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-[1.2rem] border border-transparent px-3 py-3.5 text-left hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:border-[#96ed08]/40 aria-pressed:bg-[#96ed08]/[0.08] sm:gap-5 sm:px-4 sm:py-5"
                >
                  <span
                    aria-hidden="true"
                    data-complete={complete}
                    data-active={active}
                    className="relative z-10 grid size-[38px] shrink-0 place-items-center rounded-full border-2 border-[#454944] bg-[#101210] text-sm font-bold text-white/85 data-[complete=true]:border-[#96ed08] data-[complete=true]:bg-[#96ed08] data-[complete=true]:text-black data-[active=true]:border-[#96ed08] data-[active=true]:bg-[#96ed08] data-[active=true]:text-black data-[active=true]:ring-4 data-[active=true]:ring-[#96ed08]/15 sm:size-[42px]"
                  >
                    {complete ? <Check size={19} strokeWidth={3} /> : active && index === 2 ? <Bike size={22} /> : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span data-active={active} className="block text-base font-bold leading-6 tracking-[-0.02em] data-[active=true]:text-[#96ed08] sm:text-xl">
                      {title}
                      {complete && <span className="sr-only">, complete</span>}
                    </span>
                    <span className="mt-1 block text-pretty text-sm leading-5 text-white/75 sm:text-base sm:leading-6">{detail}</span>
                  </span>
                  <ChevronRight aria-hidden="true" data-active={active} size={19} className="shrink-0 text-white/45 data-[active=true]:text-[#96ed08]" />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
