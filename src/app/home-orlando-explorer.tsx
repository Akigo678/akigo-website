"use client";

import { useState } from "react";
import { destinations, mapUrls, prefillOrlandoDropoff } from "./orlando-destinations";
import styles from "./home-orlando-explorer.module.css";

export default function HomeOrlandoExplorer() {
  const [group, selectGroup] = useState(0);
  const [placeIndex, selectPlace] = useState(0);
  const [status, setStatus] = useState<"idle" | "filled" | "unavailable">("idle");
  const places = destinations[group].places;
  const place = places[placeIndex];
  const urls = mapUrls(place.point);

  function useDropoff() {
    setStatus(prefillOrlandoDropoff(place, document) ? "filled" : "unavailable");
  }

  return (
    <section id="explore-orlando" className={styles.section} aria-labelledby="explore-orlando-title">
      <div className="site-container">
        <header className={styles.header}>
          <h2 id="explore-orlando-title" className="font-display">Explore <span>Orlando</span></h2>
          <p>Pick a destination, see where it is, and use it as the drop-off for your ride.</p>
        </header>
        <div className={styles.explorer}>
          <div className={styles.panel}>
            <div className={styles.cityPhoto} aria-hidden="true" />
            <div className={styles.controlArea}>
              <div className={styles.filters} role="group" aria-label="Destination categories">
                {destinations.map((category, index) => (
                  <button type="button" key={category.name} aria-pressed={group === index}
                    onClick={() => { if (group !== index) { selectGroup(index); selectPlace(0); setStatus("idle"); } }}>
                    {category.name}
                  </button>
                ))}
              </div>
              <ul className={styles.places} aria-label={`${destinations[group].name} destinations`}>
                {places.map((destination, index) => (
                  <li key={destination.id}>
                    <button type="button" aria-pressed={placeIndex === index}
                      onClick={() => { selectPlace(index); setStatus("idle"); }}>
                      <span><strong>{destination.name}</strong><small>{destination.area}</small></span>
                      <span className={styles.placeCue} aria-hidden="true">›</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.mapPanel}>
            <iframe className={styles.map} src={urls.embedded} title={`Map near ${place.name}`}
              loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
            <div className={styles.destination}>
              <div className={styles.destinationCopy}>
                <h3>{place.name}</h3>
                <p>{place.address}</p>
                {place.note && <p className={styles.note}>{place.note}</p>}
              </div>
              <div className={styles.actions}>
                <button type="button" onClick={useDropoff} className={styles.primary}>Use as drop-off <span aria-hidden="true">↗</span></button>
                <a href={urls.open} target="_blank" rel="noopener noreferrer">Open map <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className={styles.status} role="status">
              {status === "filled" && <>Drop-off added to your ride planner.</>}
              {status === "unavailable" && <>The website planner is unavailable. Enter this address in <a href="/download">AkiGO Rider</a>.</>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
