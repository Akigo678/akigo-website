import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

export default function QuoteLayout({ children }: { children: ReactNode }) {
  return <>
    {children}
    {process.env.AKIGO_WEBSITE_QUOTE_LINK_ENABLED === "1" && (
      <aside aria-label="Existing quote" style={{background:"#0d130c",color:"#f8fbf6",textAlign:"center",padding:"1.3rem 1rem",lineHeight:1.6}}>
        Already requested a one-way quote?{" "}
        <a href="/long-distance-quote/link" style={{color:"#a8ef39",fontWeight:700,textDecoration:"underline",textUnderlineOffset:"0.2em"}}>
          Link your quote in AkiGO Rider
        </a>
      </aside>
    )}
  </>;
}
