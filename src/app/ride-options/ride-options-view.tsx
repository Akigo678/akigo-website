"use client";

import { useEffect, useRef } from "react";

export default function RideOptionsView({browserMapsKey}: {browserMapsKey:string}) {
  const target=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const mount=target.current;
    if(!mount) return;
    const view=document.createElement("akigo-ride-options");
    if(browserMapsKey) view.setAttribute("browser-maps-key",browserMapsKey);
    const moduleScript=document.createElement("script");
    moduleScript.type="module";
    moduleScript.src="/ride-planner/ride-options.mjs?v=akigo-ride-white-2-original-header";
    moduleScript.onerror=()=>{
      if(!view.isConnected) return;
      const link=document.createElement("a");
      link.href="/#ride-planner";
      link.textContent="Ride options couldn’t load. Return to your trip.";
      view.replaceWith(link);
    };
    mount.append(view,moduleScript);
    return ()=>{
      moduleScript.remove();
      mount.replaceChildren();
    };
  },[browserMapsKey]);

  return <div ref={target} />;
}
