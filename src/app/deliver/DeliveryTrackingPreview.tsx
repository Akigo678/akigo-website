"use client";

import Image from "next/image";
import { useState } from "react";
import { Bike, Check, House, PackageCheck, Store } from "lucide-react";

const stages = [
  { label: "Pickup", icon: Store, remaining: 100, update: "The courier has collected your order." },
  { label: "In transit", icon: Bike, remaining: 42, update: "Your order is on the way." },
  { label: "Delivered", icon: PackageCheck, remaining: 0, update: "Your courier confirmed the drop-off." },
];

// Road coordinates follow the illustration's 3:2 viewBox.
const route = "M380 837 C565 804 798 758 949 677 C1100 596 1219 534 1250 400";
const lime = "#96ed08";

export default function DeliveryTrackingPreview() {
  const [stage, setStage] = useState(1);
  const delivered = stage === 2;
  const EndIcon = delivered ? Check : House;
  return (
    <figure className="mx-auto w-full min-w-0 max-w-2xl overflow-hidden rounded-[1.65rem] border border-white/[0.14] bg-[#101210] lg:col-start-1 lg:row-span-2 lg:row-start-1">
      <div className="relative">
        <Image
          src="/images/delivery-visibility/neighborhood.webp"
          width={1320}
          height={880}
          alt="An illustrated delivery route from a lakeside bakery to a nearby home."
          unoptimized
          loading="lazy"
          className="block h-auto w-full"
        />
        <svg
          viewBox="0 0 1536 1024"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g style={{ filter: "drop-shadow(0px 6px 8px rgb(0 0 0 / 0.45))" }}>
            <path d={route} stroke="#131910" strokeOpacity={0.84} strokeWidth={25} />
            <path d={route} stroke="#fff" strokeWidth={10} strokeDasharray="20 27" />
            <path
              d={route}
              pathLength={100}
              stroke={lime}
              strokeWidth={15}
              strokeDasharray="100 100"
              strokeDashoffset={stages[stage].remaining}
              className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300"
            />
            <g transform="translate(380 837)">
              <circle r="52" fill={stage === 0 ? lime : "#101510"} stroke={lime} strokeWidth="8" />
              <Store x="-29" y="-29" width="58" height="58" color={stage === 0 ? "#0b100a" : "white"} />
            </g>
            <g transform="translate(1250 400)">
              <circle r="52" fill={delivered ? lime : "#101510"} stroke={delivered ? lime : "white"} strokeWidth="8" />
              <EndIcon x="-29" y="-29" width="58" height="58" color={delivered ? "#0b100a" : "white"} strokeWidth={delivered ? 3 : 2} />
            </g>
            {stage === 1 && (
              <g transform="translate(949 677)">
                <circle r="97" fill={lime} fillOpacity={0.24} />
                <circle r="68" fill={lime} stroke="#101510" strokeWidth="9" />
                <Bike x="-42" y="-42" width="84" height="84" color="#0b100a" strokeWidth={2.2} />
              </g>
            )}
          </g>
        </svg>
        <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/85 px-3 py-1.5 text-xs font-bold text-white sm:left-5 sm:top-5 sm:px-4 sm:py-2 sm:text-sm">
          Tracking demo
        </span>
      </div>

      <figcaption className="p-3 sm:p-5">
        <div role="group" aria-label="Select a sample delivery stage" className="grid grid-cols-3 gap-1 rounded-2xl bg-black/60 p-1">
          {stages.map(({ label, icon: Icon }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={stage === index}
              onClick={() => setStage(index)}
              className="flex min-h-12 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[0.8125rem] font-bold leading-5 text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:bg-[#96ed08] aria-pressed:text-black aria-pressed:hover:text-black min-[30rem]:flex-row min-[30rem]:gap-2 min-[30rem]:text-sm"
            >
              <Icon aria-hidden="true" size={18} />
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite" aria-atomic="true" className="mt-3 text-balance text-center text-sm leading-5 text-white/80">
          {stages[stage].update}
        </p>
      </figcaption>
    </figure>
  );
}
