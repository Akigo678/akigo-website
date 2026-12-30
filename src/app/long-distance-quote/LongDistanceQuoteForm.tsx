"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LongDistanceLocationFields from "@/components/marketing/LongDistanceLocationFields";

const field = "mt-2 block box-border h-12 min-h-12 min-w-0 w-full max-w-full rounded-xl border border-white/15 bg-black/50 px-4 text-base text-white [color-scheme:dark] appearance-auto outline-none focus:border-[#96ed08]";

export default function LongDistanceQuoteForm() {
  const [busy, setBusy] = useState(false);
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState<QuoteReceipt | null>(null);
  const inFlight = useRef(false);
  const [tripType, setTripType] = useState("one_way");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || inFlight.current) return;
    inFlight.current = true;
    setReceipt(null);
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const response = await fetch("/api/long-distance-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, privacyConsent: consent }),
      });
      const result = await response.json() as { ok?: boolean; message?: string; referenceId?: string };
      if (!response.ok || result?.ok !== true) {
        throw new Error(typeof result?.message === "string" && result.ok === false
          ? result.message : "We couldn’t confirm your request. Check your email before trying again.");
      }
      if (typeof result.referenceId !== "string" || !/^AKG-QUOTE-\d{8}-[0-9A-F]{8}$/.test(result.referenceId)) {
        setMessage(payload.website ? "Thank you." : "We couldn’t confirm your quote reference. Check your email before trying again.");
        return;
      }
      setReceipt({ reference: result.referenceId, next: quoteNextStep(result.message) });
      form.reset();
      setConsent(false);
      setTripType("one_way");
    } catch (error) {
      setMessage(error instanceof Error && !(error instanceof SyntaxError || error instanceof TypeError)
        ? error.message : "We couldn’t confirm your request. Check your email before trying again.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <form data-quote-confirmation="receipt-v1" onSubmit={submit} className="rounded-[1.75rem] border border-[#96ed08]/25 bg-[#10130d] p-6 sm:p-9">
      <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em]">Tell us about your trip</h2>
      <p className="mt-3 text-sm leading-6 text-white/65">Fields marked * are required. We will review your trip before providing any price.</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block min-w-0 text-sm font-semibold">Full name *<input name="name" required autoComplete="name" maxLength={120} className={field} /></label>
        <label className="block min-w-0 text-sm font-semibold">Email address *<input type="email" name="email" required autoComplete="email" maxLength={254} className={field} /></label>
        <label className="block min-w-0 text-sm font-semibold">Phone number (optional)<input type="tel" name="phone" maxLength={32} autoComplete="tel" className={field} /></label>
        <label className="block min-w-0 text-sm font-semibold">Passengers *<input type="number" name="passengers" min={1} max={20} defaultValue={1} required className={field} /></label>
        <LongDistanceLocationFields name="pickup" title="Pickup location" />
        <LongDistanceLocationFields name="destination" title="Destination location" />
        <label className="block min-w-0 text-sm font-semibold">Travel date *<input type="date" name="departureDate" required className={field} /></label>
        <label className="block min-w-0 text-sm font-semibold">Pickup time (at pickup location) *<input type="time" name="departureTime" required className={field} /></label>
        <label className="block min-w-0 text-sm font-semibold">Trip type *
          <select name="tripType" className={field} required value={tripType} onChange={(event) => setTripType(event.target.value)}>
            <option value="one_way">One-way trip</option>
            <option value="round_trip">Round trip</option>
          </select>
        </label>
        {tripType === "round_trip" && (
          <>
            <label className="block min-w-0 text-sm font-semibold">Return date *<input type="date" name="returnDate" required className={field} /></label>
            <label className="block min-w-0 text-sm font-semibold">Return pickup time *<input type="time" name="returnTime" required className={field} /></label>
          </>
        )}
        <label className="block min-w-0 text-sm font-semibold">Preferred vehicle *
          <select name="vehicleType" className={field} required defaultValue="Any suitable vehicle">
            {["Any suitable vehicle", "Basic", "Comfort", "XL", "XXL", "Executive", "Executive SUV"].map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Additional details (optional)
          <textarea name="notes" rows={4} maxLength={1500} placeholder="Luggage, return timing, stops, accessibility needs, or anything else we should know." className={`${field} py-3`} />
        </label>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-white/65">
        <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[#96ed08]" />
        <span>I agree that AkiGO may use the details provided to review and respond to my request, as described in its <Link href="/privacy" className="text-[#96ed08] underline">Privacy Policy</Link>.</span>
      </label>
      <button type="submit" disabled={busy} className="mt-7 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#96ed08] px-7 font-bold text-black hover:bg-[#baff4c] disabled:opacity-50">
        {busy ? "Submitting…" : "Request my quote"} <ArrowRight size={19} />
      </button>
      {message && <p role="status" aria-live="polite" className="mt-5 text-sm leading-6 text-white">{message}</p>}
      {receipt && <QuoteConfirmation key={receipt.reference} receipt={receipt} />}
      <p className="mt-6 text-xs leading-6 text-white/45">Submitting this form does not book a ride, guarantee a driver, set a final price, or authorize any payment. Please do not include card numbers or passwords.</p>
    </form>
  );
}

type QuoteReceipt = { reference: string; next: "email" | "recover" | "review" };

function quoteNextStep(message: unknown): QuoteReceipt["next"] {
  // The public API exposes instructions, never the private code or email delivery details.
  if (message === "Request received. Check your email for the code to link it in AkiGO Rider.") return "email";
  if (typeof message === "string" && message.startsWith("Request received. Save your reference and request a code at ")) return "recover";
  return "review";
}

function QuoteConfirmation({ receipt }: { receipt: QuoteReceipt }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reopen = useRef<HTMLButtonElement>(null);
  const referenceText = useRef<HTMLElement>(null);
  const [copyState, setCopyState] = useState<"Copy" | "Copied" | "Select">("Copy");

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || typeof modal.showModal !== "function") return;
    if (!modal.open) modal.showModal();
    return () => { if (modal.open) modal.close(); };
  }, []);

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(receipt.reference);
      setCopyState("Copied");
    } catch {
      const node = referenceText.current;
      if (node && dialog.current?.open) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        setCopyState("Select");
      }
    }
  }

  function showReceipt() {
    setCopyState("Copy");
    const modal = dialog.current;
    if (modal && !modal.open && typeof modal.showModal === "function") modal.showModal();
  }

  return (
    <>
      <div className="aq-receipt">
        <p role="status">Quote request received. <strong>{receipt.reference}</strong></p>
        <button type="button" ref={reopen} onClick={showReceipt}>View confirmation</button>
      </div>
      <dialog ref={dialog} className="aq-confirm" aria-labelledby="aq-confirm-title" aria-describedby="aq-summary aq-terms"
        onClose={() => { if (!dialog.current?.open) reopen.current?.focus(); }}>
        <div className="aq-art" aria-hidden="true">
          <svg viewBox="0 0 500 130" width="500" height="130" fill="none" preserveAspectRatio="xMidYMid slice">
            <g stroke="#a4ca85" className="aq-streets" strokeWidth="1.3" opacity=".13">
              <path d="M-3 17 57 42 99-14M14 127 90 28 133 51 178-12M104 132 150 65 201 91 166 139M152 76 100 46M140 10 76 105M69 26 39-5M123 15 81-7M24 29 9 65 57 83M31 78-8 130M190 37 156 15M396-8 329 75 406 123 464 50 429 29 406 58 476 106M463-3 420 38M500 35 469 13 453 32 505 65M485 55 435 126M378 103 400 76 372 57 348 85M340 35 366 53M296-8 337 35 294 86 343 122M354-11 325 21M400 93 386 112M480 136 509 99M313 65 363 2"/>
              <path strokeWidth="4.5" d="M-6 61C88 88 100 117 134 79L203-11M-8 118 32 65 101 6M339-10C402 39 418 22 505 96M293 130 409-11"/>
            </g>
            <path className="aq-route" d="M108 63C122 62 142 95 170 84S206 54 251 64C301 75 320 37 349 52S362 79 397 76" stroke="#a2e94b" strokeWidth="2.1" strokeDasharray="3 7" strokeLinecap="round"/>
            <g className="aq-route"><circle cx="106" cy="63" r="10" fill="#a1ef32" opacity=".13"/><circle cx="106" cy="63" r="5" stroke="#a3f436" strokeWidth="2.5" fill="#172211"/>
            <path fillRule="evenodd" fill="#a4f336" d="M397 76c-2-3-10-10-10-17a10 10 0 1 1 20 0c0 7-8 14-10 17Zm0-13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/></g>
            <circle cx="250" cy="67" r="51" fill="#9CF117" opacity=".065"/>
            <circle cx="250" cy="67" r="43" fill="#233616" stroke="#a0ec33" strokeOpacity=".3"/>
            <circle cx="250" cy="67" r="35" fill="#9df31a"/>
            <path d="m235 67 10 10 20-21" stroke="#102002" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <button type="button" className="aq-dismiss" aria-label="Close confirmation" onClick={() => dialog.current?.close()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
        </button>
        <div className="aq-content">
          <h2 id="aq-confirm-title" className="font-display">Your quote request was submitted successfully!</h2>
          <p id="aq-summary">We’ll review your trip details and check driver availability before offering a fare.</p>
          <div className="aq-reference">
            <div><span>Quote reference</span><code ref={referenceText}>{receipt.reference}</code></div>
            <button type="button" onClick={copyReference} aria-label={copyState === "Copied" ? "Reference copied" : "Copy quote reference"}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {copyState === "Copied" ? <path d="m4 12 5 5L20 6"/> : <><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2h1"/></>}
              </svg>
              <span aria-live="polite">{copyState === "Copied" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          {copyState === "Select" && <p role="status" className="aq-manual">Select the reference above and use your device’s Copy option.</p>}
          <div className="aq-next">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {receipt.next === "review" ? <><circle cx="12" cy="12" r="9.4"/><path d="M12 7v5l3 2"/></> : <><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></>}
            </svg>
            {receipt.next === "email" ? (
              <div><h3>Check your email</h3><p>In AkiGO Rider, go to <strong>Rides → My Quotes → Link a website quote</strong>. Enter your private code within 24 hours.</p></div>
            ) : receipt.next === "recover" ? (
              <div><h3>Link your request in AkiGO Rider</h3><p>Save your reference, then <a href="/long-distance-quote/link">request a link code</a> using the email address you entered.</p></div>
            ) : (
              <div><h3>Keep your reference</h3><p>If you have questions while we review your request, include this number when you <a href="/contact">contact AkiGO</a>.</p></div>
            )}
          </div>
          <p id="aq-terms">Your ride isn’t booked yet. No payment was taken.</p>
          <button type="button" className="aq-done" onClick={() => dialog.current?.close()}>Done</button>
        </div>
      </dialog>
      <style>{`
        .aq-receipt{margin-top:20px;color:#f6f9f5;font-size:14px;line-height:1.6;overflow-wrap:anywhere}
        .aq-receipt strong{display:block;color:#a6ef47;user-select:all}
        .aq-receipt button,.aq-confirm a{color:#adf651;text-decoration:underline;text-underline-offset:3px}
        .aq-receipt button{padding:7px 0;border:0;background:transparent;cursor:pointer}
        html:has(dialog.aq-confirm[open]),body:has(dialog.aq-confirm[open]){overflow:hidden}
        dialog.aq-confirm{position:fixed;inset:0;margin:auto;width:min(500px,calc(100% - 28px));max-width:none;height:fit-content;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);padding:0;overscroll-behavior:contain;overflow:auto;color:#f8faf7;color-scheme:dark;border:1px solid #394237;border-radius:26px;background:#111410;box-shadow:0 25px 90px #0009;font-family:inherit;text-align:left;isolation:isolate}
        dialog.aq-confirm:not([open]){display:none}
        dialog.aq-confirm::backdrop{background:rgba(1,4,2,.77);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}
        .aq-confirm,.aq-confirm *{box-sizing:border-box}
        .aq-confirm :is(h2,h3,p){margin:0;padding:0}
        .aq-confirm button{font:inherit;border:none;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px}
        .aq-confirm :focus-visible,.aq-receipt button:focus-visible{outline:3px solid #f6fff1;outline-offset:3px}
        .aq-confirm .aq-art{height:126px;background:radial-gradient(ellipse at 50% 33%,#304621 0,transparent 72%),linear-gradient(#192116,#111410);overflow:hidden;pointer-events:none}
        .aq-confirm .aq-art svg{width:100%;height:100%;display:block;mask-image:linear-gradient(#000 83%,transparent 101%)}
        .aq-confirm .aq-streets{mask-image:linear-gradient(#000 56%,transparent 93%)}
        .aq-confirm .aq-dismiss{position:absolute;top:10px;right:10px;width:44px;border-radius:50%;color:#d5dbd0;background:radial-gradient(circle,#242923 0 53%,#40473c 54% 56%,transparent 57%)}
        .aq-confirm .aq-dismiss:hover{color:white;background:#343a30}
        .aq-confirm .aq-content{padding:0 32px 29px}
        .aq-confirm h2{font-size:clamp(24px,6.9vw,32px);letter-spacing:-.045em;font-weight:780;line-height:1.12;text-align:center;text-wrap:balance;color:#fbfcfa}
        .aq-confirm #aq-summary{font-size:15.5px;line-height:1.5;text-wrap:pretty;color:#b8c0b6;text-align:center;max-width:385px;margin:13px auto 0}
        .aq-confirm .aq-reference{display:flex;align-items:center;justify-content:space-between;gap:7px;margin:23px 0 0;border:1px solid #343c30;border-radius:15px;background:#0b0e0a;padding:15px 13px 15px 18px}
        .aq-confirm .aq-reference>div{min-width:0}
        .aq-confirm .aq-reference>div span{display:block;color:#b4bdb0;font-size:13px;font-weight:500;line-height:1.5;margin-bottom:3px}
        .aq-confirm .aq-reference code{display:block;color:#f5f8f1;font:600 15px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:-.025em;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}
        .aq-confirm .aq-reference button{background:#20281b;color:#b0f657;border-radius:10px;padding:0 12px;font-weight:650;font-size:14px;flex-shrink:0}
        .aq-confirm .aq-reference button:hover{background:#303e26}
        .aq-confirm .aq-next{display:flex;align-items:flex-start;gap:13px;margin:23px 1px 0}
        .aq-confirm .aq-next svg{flex-shrink:0;color:#a3f535;margin-top:1px}
        .aq-confirm h3{font-size:16px;letter-spacing:-.018em;line-height:1.45;font-weight:700;color:#f6f9f3}
        .aq-confirm .aq-next p,.aq-confirm .aq-manual{margin-top:5px;color:#bdc4b9;font-size:14px;line-height:1.55;text-wrap:pretty}
        .aq-confirm strong{color:#ebeee8;font-weight:600}
        .aq-confirm #aq-terms{margin-top:21px;border-top:1px solid #30352d;padding-top:17px;color:#b5bdb2;text-align:center;font-size:13px;line-height:1.5;text-wrap:balance}
        .aq-confirm .aq-done{width:100%;min-height:54px;margin:16px 0 0;border-radius:28px;background:#96ed08;color:#0a1103;font-size:16px;font-weight:750}
        .aq-confirm .aq-done:hover{background:#aff842}
        @media(max-width:500px){
          .aq-confirm .aq-content{padding:0 20px 20px}
          .aq-confirm .aq-art{height:109px}
          .aq-confirm #aq-summary{font-size:14px;margin-top:10px}
          .aq-confirm .aq-reference{padding:11px 8px 11px 13px;margin-top:18px;gap:4px}
          .aq-confirm .aq-reference code{font-size:clamp(11px,3.4vw,15px)}
          .aq-confirm .aq-reference button{width:44px;padding:0}
          .aq-confirm .aq-reference button span{width:1px;height:1px;clip-path:inset(50%);overflow:hidden;position:absolute}
          .aq-confirm .aq-next{margin-top:18px;gap:10px}
          .aq-confirm #aq-terms{margin-top:17px;padding-top:14px}
        }
        @media(max-width:390px){.aq-confirm .aq-route{transform:translateX(15%) scaleX(.70)}}
        @media(max-width:360px){.aq-confirm .aq-content{padding:0 14px 16px}.aq-confirm .aq-reference{padding-left:9px}}
        @media(max-width:360px) and (max-height:590px){
          .aq-confirm #aq-summary,.aq-confirm .aq-next p,.aq-confirm #aq-terms{font-size:13px;line-height:1.4}
          .aq-confirm .aq-done{margin-top:12px;min-height:46px}
          .aq-confirm #aq-terms{padding-top:10px;margin-top:10px}
          .aq-confirm .aq-next{gap:7px}
        }
        @media(max-height:620px){.aq-confirm .aq-art{height:88px}.aq-confirm .aq-art svg{width:100%;height:100%;mask-image:none}.aq-confirm .aq-next,.aq-confirm .aq-reference{margin-top:14px}}
      `}</style>
    </>
  );
}
