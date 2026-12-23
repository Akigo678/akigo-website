"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUp, ArrowUpRight, BedDouble, BusFront, FerrisWheel, MapPin, Search, SearchX, Ticket, Utensils, X } from "lucide-react";
import { branchSearchUrl, destinations, isPinned, mapUrls, prefillOrlandoDropoff,
  type PinnedDestination } from "./orlando-destinations";
import OrlandoCategoryMap from "./orlando-category-map";
import styles from "./home-orlando-explorer.module.css";

const icons = [FerrisWheel, BusFront, BedDouble, Ticket, Utensils];
const directory = destinations.flatMap(group => group.places);
const fold = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const catalog = directory.map(p => ({
  p, text: fold([p.name, p.area, isPinned(p) ? p.address : p.searchQuery].join(" "))
}));

export default function HomeOrlandoExplorer() {
  const [group, setGroup] = useState(0);
  const [query, setQuery] = useState("");
  const [placeId, setPlaceId] = useState("");
  const [status, setStatus] = useState<"idle" | "filled" | "unavailable">("idle");
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const term = fold(query);
  const places = useMemo(() => {
    if (!term) return destinations[group].places;
    const words = term.split(" ");
    return catalog.filter(({ text }) => words.every(word => text.includes(word))).map(({ p }) => p);
  }, [group, term]);
  const place = places.find(p => p.id === placeId) ?? places[0];
  const pins = useMemo(() => places.filter(isPinned), [places]);
  const selectedPin = place && isPinned(place) ? place : undefined;
  const urls = selectedPin && mapUrls(selectedPin.point);
  const numbers = useMemo(() => new Map(places.map((p, i) => [p.id, i + 1])), [places]);
  const update = useCallback((id: string) => { setPlaceId(id); setStatus("idle"); }, []);
  const selectPin = useCallback((id: string) => {
    update(id);
    const ul = list.current;
    const row = ul && Array.from(ul.children).find(el => el.getAttribute("data-id") === id);
    if (ul && row) {
      const offset = row.getBoundingClientRect().top - ul.getBoundingClientRect().top;
      if (offset < 0 || offset + row.clientHeight > ul.clientHeight)
        ul.scrollTop += offset - (ul.clientHeight - row.clientHeight) / 2;
    }
  }, [update]);

  function filter(text: string, category = group) {
    setGroup(category);
    setQuery(text);
    update("");
    if (list.current) list.current.scrollTop = 0;
  }
  function useDropoff(destination: PinnedDestination) {
    setPlaceId(destination.id);
    setStatus(prefillOrlandoDropoff(destination, document) ? "filled" : "unavailable");
  }
  function showPlace(id: string) {
    update(id);
    if (window.matchMedia("(max-width: 47.99rem)").matches) {
      requestAnimationFrame(() => {
        panel.current?.focus({preventScroll:true});
        panel.current?.scrollIntoView({block:"nearest"});
      });
    }
  }
  const clear = () => { filter(""); search.current?.focus(); };
  const heading = term ? "Search results" : destinations[group].name;

  return (
    <section id="explore-orlando" className={styles.section} aria-labelledby="explore-orlando-title">
      <div className="site-container">
        <header className={styles.header}>
          <div>
            <h2 id="explore-orlando-title" className="font-display">Explore <span>Orlando<svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none"><path d="M1 16Q123 -9 296 10Q303 12 296 14Q161 4 6 20Q-2 20 1 16Z" /></svg></span></h2>
            <p>Find a destination on the map and set it as your drop-off.</p>
          </div>
          <div aria-hidden="true" className={styles.skyline} />
        </header>
        <div className={styles.toolbar}>
          <div className={styles.search} role="search" aria-label="Orlando destinations">
            <Search size={20} aria-hidden="true" />
            <input ref={search} type="search" placeholder="Search all destinations" aria-label="Search all destinations"
              value={query} onChange={e => filter(e.target.value)} onKeyDown={e => {
                if (e.key === "Escape" && query) { e.preventDefault(); clear(); }
                if (e.key === "Enter" && places.length) list.current?.querySelector("button")?.focus();
              }} />
            {query && <button type="button" onClick={clear} aria-label="Clear search"><X size={18} /></button>}
          </div>
          <div className={styles.filters} role="group" aria-label="Destination categories">
            {destinations.map((category, i) => {
              const Icon = icons[i] ?? MapPin;
              return <button type="button" key={category.name} aria-pressed={!term && group === i} onClick={() => filter("", i)}>
                <Icon size={19} strokeWidth={1.85} aria-hidden="true" />{category.name}
              </button>;
            })}
          </div>
        </div>
        <div className={styles.explorer}>
          <div className={styles.panel}>
            <div className={styles.listHeading}>
              <h3>{heading}</h3>
              <span aria-live="polite">{places.length} {places.length === 1 ? "place" : "places"}</span>
            </div>
            <ul ref={list} className={styles.places} aria-label={heading}>
              {places.map((destination, index) => (
                <li className={styles.placeRow} key={destination.id} data-id={destination.id} data-selected={destination.id === place?.id}>
                  <button type="button" className={styles.placeName} aria-pressed={destination.id === place?.id}
                    onClick={() => showPlace(destination.id)}>
                    <span className={styles.number} aria-hidden="true">{index + 1}</span>
                    <span><strong>{destination.name}</strong><small>{destination.area}</small></span>
                  </button>
                  {isPinned(destination) ?
                    <button type="button" className={styles.go} title="Use as drop-off" aria-label={`Use ${destination.name} as drop-off`}
                      onClick={() => useDropoff(destination)}>Go <ArrowUpRight size={15} aria-hidden="true" /></button> :
                    <a className={styles.go} target="_blank" rel="noopener noreferrer" href={branchSearchUrl(destination)}
                      onClick={() => update(destination.id)} aria-label={`Find a location for ${destination.name} in Google Maps`}>
                      Find <ArrowUpRight size={15} aria-hidden="true" />
                    </a>}
                </li>
              ))}
            </ul>
            {!places.length && <div className={styles.none}><SearchX size={25} aria-hidden="true" /><strong>No matches found</strong><p>Try another name or address.</p><button type="button" onClick={clear}>Clear search</button></div>}
          </div>
          <div ref={panel} className={styles.mapPanel} tabIndex={-1} role="group" aria-label="Destination details">
            <OrlandoCategoryMap places={pins} numbers={numbers} place={selectedPin} select={selectPin} fallback={urls?.embedded} />
            {place && <div className={styles.destination}>
              <div className={styles.destinationCopy} aria-live="polite" aria-atomic="true">
                <MapPin size={23} aria-hidden="true" />
                <div>
                  <h3>{place.name}</h3>
                  <p>{isPinned(place) ? place.address : "Choose a branch in Google Maps, then enter its address in the ride planner."}</p>
                  {place.note && <p className={styles.note}>{place.note}</p>}
                </div>
              </div>
              <div className={styles.actions}>
                {isPinned(place) && urls ? <>
                  <button type="button" onClick={() => useDropoff(place)} className={styles.primary}>
                    Use as drop-off <ArrowRight size={18} aria-hidden="true" />
                  </button>
                  <a href={place.mapLink ?? urls.open} target="_blank" rel="noopener noreferrer">Open map <ArrowUpRight size={16} aria-hidden="true" /></a>
                </> : !isPinned(place) && <a className={styles.primary} href={branchSearchUrl(place)} target="_blank" rel="noopener noreferrer">
                  Find a location <ArrowUpRight size={18} aria-hidden="true" />
                </a>}
              </div>
            </div>}
            <div className={styles.status} role="status">
              {status === "filled" && <>Drop-off added to your ride planner.</>}
              {status === "unavailable" && <>The website planner is unavailable. Enter this address in <a href="/download">AkiGO Rider</a>.</>}
            </div>
            <button type="button" className={styles.toList} onClick={() => {
              const item = list.current?.querySelector('button[aria-pressed=true]') as HTMLButtonElement | null;
              (item || search.current)?.focus();
              list.current?.parentElement?.scrollIntoView({block:"center"});
            }}><ArrowUp size={15} aria-hidden="true" /> Back to list</button>
          </div>
        </div>
        <aside className={styles.guides} aria-label="Orlando travel guides">
          <a className={styles.guide} href="/ride/orlando-airport">
            <div aria-hidden="true" className={`${styles.guidePhoto} ${styles.airportPhoto}`} />
            <div className={styles.guideCopy}>
              <h3>Orlando airport pickup &amp; drop-off</h3>
              <span>Learn more <ArrowRight size={16} aria-hidden="true" /></span>
            </div>
          </a>
          <a className={styles.guide} href="/ride/orlando">
            <div aria-hidden="true" className={`${styles.guidePhoto} ${styles.cityPhoto}`} />
            <div className={styles.guideCopy}>
              <h3>Getting around Orlando</h3>
              <span>Learn more <ArrowRight size={16} aria-hidden="true" /></span>
            </div>
          </a>
        </aside>
      </div>
    </section>
  );
}
