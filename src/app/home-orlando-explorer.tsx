"use client";

import { useCallback, useState } from "react";
import { destinations, mapUrls, prefillOrlandoDropoff, type Destination } from "./orlando-destinations";
import OrlandoCategoryMap from "./orlando-category-map";
import styles from "./home-orlando-explorer.module.css";

export default function HomeOrlandoExplorer() {
  const [group, selectGroup] = useState(0);
  const [placeId, selectPlace] = useState(destinations[0].places[0].id);
  const [status, setStatus] = useState<"idle" | "filled" | "unavailable">("idle");
  const places = destinations[group].places;
  const place = places.find(destination => destination.id === placeId) ?? places[0];
  const urls = mapUrls(place.point);
  const changePlace = useCallback((id: string) => { selectPlace(id); setStatus("idle"); }, []);

  function useDropoff(destination: Destination) {
    selectPlace(destination.id);
    setStatus(prefillOrlandoDropoff(destination, document) ? "filled" : "unavailable");
  }

  return (
    <section id="explore-orlando" className={styles.section} aria-labelledby="explore-orlando-title">
      <div className="site-container">
        <header className={styles.header}>
          <h2 id="explore-orlando-title" className="font-display">Explore <span>Orlando</span></h2>
          <p>Pick a destination, see where it is, and use it as the drop-off for your ride.</p>
        </header>
        <div className={styles.filters} role="group" aria-label="Destination categories">
          {destinations.map((category, index) => (
            <button type="button" key={category.name} aria-pressed={group === index}
              onClick={() => { if (group !== index) { selectGroup(index); changePlace(category.places[0].id); } }}>
              {category.name}
            </button>
          ))}
        </div>
        <div className={styles.explorer}>
          <div className={styles.panel}>
            <div className={styles.controlArea}>
              <h3 className={styles.listHeading}>{destinations[group].name}</h3>
              <ul key={group} className={styles.places} aria-label={`${destinations[group].name} destinations`}>
                {places.map(destination => (
                  <li key={destination.id} className={styles.placeRow} data-selected={destination.id === place.id}>
                    <button className={styles.placeName} type="button" aria-pressed={destination.id === place.id}
                      onClick={() => changePlace(destination.id)}>
                      <span><strong>{destination.name}</strong><small>{destination.area}</small></span>
                    </button>
                    <button className={styles.go} type="button" aria-label={`Use ${destination.name} as drop-off`}
                      onClick={() => useDropoff(destination)}>
                      Go <span aria-hidden="true">↗</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.mapPanel}>
            <OrlandoCategoryMap places={places} place={place} select={changePlace} fallback={urls.embedded} />
            <div className={styles.destination}>
              <div className={styles.destinationCopy}>
                <h3>{place.name}</h3>
                <p>{place.address}</p>
                {place.note && <p className={styles.note}>{place.note}</p>}
              </div>
              <div className={styles.actions}>
                <button type="button" onClick={() => useDropoff(place)} className={styles.primary}>Use as drop-off <span aria-hidden="true">↗</span></button>
                <a href={urls.open} target="_blank" rel="noopener noreferrer">Open map <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className={styles.status} role="status">
              {status === "filled" && <>Drop-off added to your ride planner.</>}
              {status === "unavailable" && <>The website planner is unavailable. Enter this address in <a href="/download">AkiGO Rider</a>.</>}
            </div>
          </div>

          <aside className={styles.guides} aria-label="Orlando trip tips">
            <a className={styles.guide} href="https://www.flymco.com/ground-transportation/ride-share/"
              target="_blank" rel="noopener noreferrer">
              <div aria-hidden="true" className={`${styles.guidePhoto} ${styles.airportPhoto}`} />
              <div className={styles.guideCopy}>
                <h3>Orlando airport pickup &amp; drop-off</h3>
                <span>Check MCO terminal guidance <span aria-hidden="true">↗</span></span>
              </div>
            </a>
            <a className={styles.guide} href="/ride">
              <div aria-hidden="true" className={`${styles.guidePhoto} ${styles.cityPhoto}`} />
              <div className={styles.guideCopy}>
                <h3>Getting around Orlando</h3>
                <span>Explore AkiGO rides <span aria-hidden="true">→</span></span>
              </div>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
