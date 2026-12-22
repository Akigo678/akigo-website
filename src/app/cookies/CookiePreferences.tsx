"use client";

import { Globe2, MapPin, RotateCcw } from "lucide-react";
import { useState } from "react";
import { parseLocation, resetPreference, usePreference } from "@/lib/website-preferences";

function Choice({ name }: { name: "language" | "location" }) {
  const value = usePreference(name);
  const [failedValue, setFailedValue] = useState<string | null>(null);
  const language = name === "language";
  const Icon = language ? Globe2 : MapPin;
  const title = language ? "Language" : "Location";
  const city = language ? null : parseLocation(value);
  const saved = typeof value === "string";
  let label = "Saved value unavailable";
  if (value === undefined) label = "Checking this browser…";
  else if (value === false) label = "Storage unavailable";
  else if (value === null) label = language ? "Default · English" : "No city saved";
  else if (language && value === "es") label = "Español";
  else if (language && value === "en") label = "English";
  else if (city) label = city.city + ", " + city.stateCode;

  return (
    <div className="akc-pref">
      <div className="akc-pref-icon"><Icon aria-hidden="true" size={21} /></div>
      <div>
        <h3>{title}</h3>
        <span role="status" aria-atomic="true">
          <span className="sr-only">{title} preference. </span>
          {saved && failedValue === value ? "Couldn’t reset. Check your browser settings." : label}
        </span>
      </div>
      <button type="button" disabled={!saved} onClick={() => setFailedValue(saved && !resetPreference(name) ? value : null)}>
        <RotateCcw size={15} aria-hidden="true" /> Reset {name}
      </button>
    </div>
  );
}

export default function CookiePreferences() {
  return (
    <div className="akc-prefs" role="group" aria-label="Saved choices on this browser">
      <Choice name="language" />
      <Choice name="location" />
      <noscript>Enable JavaScript to reset a single choice, or clear site data through your browser.</noscript>
    </div>
  );
}
