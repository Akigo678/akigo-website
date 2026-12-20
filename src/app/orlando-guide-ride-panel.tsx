"use client";

import { useEffect, useRef, useState } from "react";
import HomeRidePlanner from "../components/marketing/HomeRidePlanner";
import { destinations, isPinned, type PinnedDestination } from "./orlando-destinations";
import styles from "./orlando-guide-pages.module.css";

const knownPlaces = new Map(destinations.flatMap(group => group.places.filter(isPinned)).map(place => [place.id, place]));
const airportLocation = knownPlaces.get("mco");
const airportIdeas = ["lake-eola", "universal", "discovery-cove", "caribe"];
const cityIdeas = ["lake-eola", "kia", "dr-phillips", "universal", "icon-park", "city-works"];

function plannerFields(container: HTMLElement | null) {
  const fields = container?.querySelector("akigo-ride-planner")?.shadowRoot;
  return {
    pickup: fields?.querySelector<HTMLInputElement>('input[name="pickup"]'),
    dropoff: fields?.querySelector<HTMLInputElement>('input[name="dropoff"]'),
  };
}

function plannerValue(place: PinnedDestination) {
  return place.dropoff ?? `${place.name}, ${place.address}`;
}
function updateField(field: HTMLInputElement, place: PinnedDestination) {
  field.value = plannerValue(place);
  field.dispatchEvent(new Event("input", { bubbles: true }));
}

export default function OrlandoGuideRidePanel({ airport }: { airport: boolean }) {
  const planner = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const [feedback, setFeedback] = useState("");
  const suggested = (airport ? airportIdeas : cityIdeas).flatMap(id => {
    const place = knownPlaces.get(id);
    return place ? [place] : [];
  });

  useEffect(() => {
    if (!airport || !airportLocation || initialized.current) return;
    const defaultDropoff = airportLocation;
    const fill = () => {
      const { dropoff } = plannerFields(planner.current);
      if (!dropoff || dropoff.disabled || dropoff.readOnly) return false;
      initialized.current = true;
      if (!dropoff.value.trim()) updateField(dropoff, defaultDropoff);
      return true;
    };
    if (fill()) return;
    const interval = window.setInterval(() => { if (fill()) window.clearInterval(interval); }, 200);
    const deadline = window.setTimeout(() => window.clearInterval(interval), 12000);
    return () => { window.clearInterval(interval); window.clearTimeout(deadline); };
  }, [airport]);

  function applyTrip(dropoffPlace: PinnedDestination, pickupPlace?: PinnedDestination) {
    const { pickup, dropoff } = plannerFields(planner.current);
    if (!dropoff || dropoff.disabled || dropoff.readOnly || (pickupPlace && (!pickup || pickup.disabled || pickup.readOnly))) {
      setFeedback("The ride planner isn’t available here right now. Try the homepage planner or AkiGO Rider.");
      return;
    }
    initialized.current = true;
    if (pickupPlace && pickup) updateField(pickup, pickupPlace);
    updateField(dropoff, dropoffPlace);
    planner.current?.scrollIntoView({ block: "center" });
    const field = pickup && !pickup.value.trim() && !pickup.disabled ? pickup : dropoff;
    field.focus({ preventScroll: true });
    setFeedback(`Trip updated: ${dropoffPlace.name} is the drop-off.`);
  }

  return (
    <>
      <div id="orlando-guide-planner" className={styles.plannerSlot} ref={planner}>
        <HomeRidePlanner />
      </div>
      <section className={styles.suggestions} aria-labelledby="orlando-guide-suggestions">
        <h2 id="orlando-guide-suggestions">{airport ? "Where to from MCO?" : "Popular places to visit"}</h2>
        <ul className={styles.places}>
          {suggested.map(place => (
            <li key={place.id}>
              <div>
                <h3>{place.name}</h3>
                <p>{place.area}</p>
              </div>
              <button type="button" onClick={() => applyTrip(place, airport ? airportLocation : undefined)}
                aria-label={airport ? `Plan a ride from MCO to ${place.name}` : `Use ${place.name} as drop-off`}>
                {airport ? "Plan this route" : "Use as drop-off"}
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.status} role="status">
          {feedback}
          {feedback.startsWith("The ride planner") && <> <a href="/#ride-planner">Homepage planner</a> · <a href="/download">AkiGO Rider</a></>}
        </div>
      </section>
    </>
  );
}
