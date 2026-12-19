"use client";

import { useState } from "react";
import styles from "./service-areas.module.css";

const states = [
  ["Alabama", "AL"],
  ["Alaska", "AK"],
  ["Arizona", "AZ"],
  ["Arkansas", "AR"],
  ["California", "CA"],
  ["Colorado", "CO"],
  ["Connecticut", "CT"],
  ["Delaware", "DE"],
  ["Florida", "FL"],
  ["Georgia", "GA"],
  ["Hawaii", "HI"],
  ["Idaho", "ID"],
  ["Illinois", "IL"],
  ["Indiana", "IN"],
  ["Iowa", "IA"],
  ["Kansas", "KS"],
  ["Kentucky", "KY"],
  ["Louisiana", "LA"],
  ["Maine", "ME"],
  ["Maryland", "MD"],
  ["Massachusetts", "MA"],
  ["Michigan", "MI"],
  ["Minnesota", "MN"],
  ["Mississippi", "MS"],
  ["Missouri", "MO"],
  ["Montana", "MT"],
  ["Nebraska", "NE"],
  ["Nevada", "NV"],
  ["New Hampshire", "NH"],
  ["New Jersey", "NJ"],
  ["New Mexico", "NM"],
  ["New York", "NY"],
  ["North Carolina", "NC"],
  ["North Dakota", "ND"],
  ["Ohio", "OH"],
  ["Oklahoma", "OK"],
  ["Oregon", "OR"],
  ["Pennsylvania", "PA"],
  ["Rhode Island", "RI"],
  ["South Carolina", "SC"],
  ["South Dakota", "SD"],
  ["Tennessee", "TN"],
  ["Texas", "TX"],
  ["Utah", "UT"],
  ["Vermont", "VT"],
  ["Virginia", "VA"],
  ["Washington", "WA"],
  ["Washington, DC", "DC"],
  ["West Virginia", "WV"],
  ["Wisconsin", "WI"],
  ["Wyoming", "WY"],
] as const;

function normalize(value: string) {
  return value.toLowerCase().replace(/[.,]/g, "").trim().replace(/\s+/g, " ");
}

export function findStates(query: string) {
  const text = normalize(query);
  if (!text) return states;
  const byCode = states.find(([, code]) => code.toLowerCase() === text);
  if (byCode) return [byCode];
  return states.filter(([name, code]) => normalize(name).includes(text) ||
    (code === "DC" && "district of columbia".includes(text)));
}

export default function StateDirectory() {
  const [query, setQuery] = useState("");
  const results = findStates(query);
  const hasFilter = normalize(query).length > 0;

  return (
    <section id="us-state-directory" className={styles.directory} aria-labelledby="us-state-heading">
      <div className={styles.directoryHeader}>
        <div>
          <h2 id="us-state-heading">Browse U.S. states</h2>
          <p>All 50 states and Washington, DC. Confirm route availability in Rider.</p>
        </div>
        <div className={styles.stateSearch}>
          <label htmlFor="service-area-state-search">Find a state</label>
          <div className={styles.searchField}>
            <span className={styles.searchIcon} aria-hidden="true" />
            <input
              id="service-area-state-search"
              type="search"
              placeholder="State name or abbreviation"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              maxLength={80}
            />
          </div>
        </div>
      </div>
      <p className={styles.results} role="status">
        {hasFilter &&
          (results.length === 0
            ? "No matches. Try a state name or abbreviation."
            : results.length === 1 ? "1 match" : `${results.length} matches`)}
      </p>
      {results.length > 0 && (
        <ul className={styles.states} aria-label="U.S. states and Washington, DC" role="list">
          {results.map(([name, code]) => (
            <li key={code}>
              <span>{name}</span>
              {code !== "DC" && <span className={styles.stateCode} aria-hidden="true">{code}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
