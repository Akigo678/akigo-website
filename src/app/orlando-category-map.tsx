"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize, Minus, Plus } from "lucide-react";
import type { PinnedDestination } from "./orlando-destinations";
import styles from "./home-orlando-explorer.module.css";

type Point = PinnedDestination["point"];
type LeafletMap = {
  remove(): void;
  zoomIn(): void;
  zoomOut(): void;
  getZoom(): number;
  getBounds(): unknown;
  latLngToContainerPoint(p: Point): { x: number; y: number };
  on(event: string, run: () => void): void;
  off(event: string, run: () => void): void;

  fitBounds(points: readonly Point[], options: { padding: [number, number]; maxZoom: number; animate: boolean }): void;
  setView(point: Point, zoom: number): LeafletMap;
  panInside(point: Point, options: { padding: [number, number]; animate: boolean }): void;
  invalidateSize(options?: { pan: boolean }): void;
};
type MapLayer = { remove(): void; addTo(map: LeafletMap): void; on(event: string, effect: () => void): MapLayer };
type Marker = {
  addTo(map: LeafletMap): Marker;
  on(event: string, effect: () => void): Marker;
  remove(): void;
  setZIndexOffset(offset: number): Marker;
  getElement(): HTMLElement | undefined;
};
type Leaflet = {
  map(element: HTMLElement, options: Record<string, unknown>): LeafletMap;
  latLngBounds(extent: readonly Point[]): { contains(bounds: unknown): boolean };
  imageOverlay(url: string, bounds: readonly Point[], options: Record<string, unknown>): MapLayer;
  tileLayer(url: string, options: Record<string, unknown>): MapLayer;
  divIcon(options: Record<string, unknown>): unknown;
  marker(point: Point, options: Record<string, unknown>): Marker;
};

let loading: Promise<Leaflet> | undefined;
function loadMap(): Promise<Leaflet> {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    css.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    css.crossOrigin = "anonymous";
    const js = document.createElement("script");
    js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    js.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    js.crossOrigin = "anonymous";
    const failed = () => {
      window.clearTimeout(deadline);
      css.remove();
      js.remove();
      reject(new Error("Interactive map not available"));
    };
    const deadline = window.setTimeout(failed, 7000);
    css.onerror = failed;
    js.onerror = failed;
    css.onload = () => document.head.append(js);
    js.onload = () => {
      const api = (window as typeof window & { L?: Leaflet }).L;
      if (!api) return failed();
      window.clearTimeout(deadline);
      resolve(api);
    };
    document.head.append(css);
  });
  return loading;
}

const extent: readonly Point[] = [[27.99440141104615, -81.9140625], [28.92163128242129, -80.859375]];
const localMap = "/images/home-orlando/orlando-map.webp";
const credits = '<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>';

function fit(map: LeafletMap, places: readonly PinnedDestination[]) {
  if (places.length === 1) map.setView(places[0].point, 12);
  else if (places.length) map.fitBounds(places.map(p => p.point), { padding: [54, 56], maxZoom: 12, animate: false });
  else map.setView([28.46, -81.46], 11);
}

export default function OrlandoCategoryMap({ places, numbers, place, select, fallback }: {
  places: readonly PinnedDestination[];
  numbers: ReadonlyMap<string, number>;
  place?: PinnedDestination;
  select(id: string): void;
  fallback?: string;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [model, setModel] = useState<{ api: Leaflet; map: LeafletMap }>();
  const markers = useRef(new Map<string, Marker>());
  const [ready, setReady] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const target = shell.current;
    if (!target || attempted) return;
    if (!("IntersectionObserver" in window)) { setAttempted(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); setAttempted(true); }
    }, { rootMargin: "250px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [attempted]);

  useEffect(() => {
    const element = canvas.current;
    if (!attempted || !element) return;
    let disposed = false;
    let observer: ResizeObserver | undefined;
    let instance: LeafletMap | undefined;
    const timer = window.setTimeout(() => { if (!disposed) setFailed(true); }, 9500);
    const visible = () => {
      window.clearTimeout(timer);
      if (!disposed) { setReady(true); setFailed(false); }
    };
    loadMap().then(api => {
      if (disposed || !element.isConnected) return;
      const map = api.map(element, { scrollWheelZoom: false, zoomControl: false, zoomSnap: 0.1, minZoom: 8,
        maxZoom: 19, attributionControl: true, zoomAnimation: false, fadeAnimation: false });
      instance = map;
      const bounds = api.latLngBounds(extent);
      let useTiles = false;
      let imageError = false;
      const detail = api.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, noWrap: true, referrerPolicy: "strict-origin-when-cross-origin",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      }).on("tileload", visible);
      const overview = api.imageOverlay(localMap, extent, { alt: "", attribution: credits });
      const chooseLayer = () => {
        if (disposed) return;
        const needTiles = imageError || map.getZoom() > 12.05 || !bounds.contains(map.getBounds());
        if (needTiles === useTiles) return;
        useTiles = needTiles;
        if (useTiles) { overview.remove(); detail.addTo(map); }
        else { detail.remove(); overview.addTo(map); }
      };
      overview.on("load", visible).on("error", () => { imageError = true; chooseLayer(); }).addTo(map);
      map.on("moveend resize", chooseLayer);
      if ("ResizeObserver" in window) {
        observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
        observer.observe(element);
      }
      setModel({ api, map });
    }).catch(() => { window.clearTimeout(timer); if (!disposed) setFailed(true); });
    return () => { disposed = true; window.clearTimeout(timer); observer?.disconnect(); instance?.remove(); };
  }, [attempted]);

  useEffect(() => {
    if (!model) return;
    const { api, map } = model;
    const items = markers.current;
    fit(map, places);
    for (const stop of places) {
      const icon = api.divIcon({ className: "akigo-orlando-pin", iconSize: [30, 30], iconAnchor: [15, 15],
        html: '<i></i><b>' + (numbers.get(stop.id) ?? "") + '</b><span></span>' });
      const marker = api.marker(stop.point, { icon, title: stop.name, alt: stop.name, keyboard: true });
      marker.on("click", () => select(stop.id));
      items.set(stop.id, marker.addTo(map));
      const el = marker.getElement();
      el?.setAttribute("aria-label", stop.name);
      const text = el?.querySelector("span");
      if (text) text.textContent = stop.name;
    }
    const resize = () => fit(map, places);
    map.on("resize", resize);
    return () => { map.off("resize", resize); for (const marker of items.values()) marker.remove(); items.clear(); };
  }, [model, places, numbers, select]);

  useEffect(() => {
    if (!model) return;
    const { map } = model;
    if (place) map.panInside(place.point, { padding: [69, 66], animate: false });
    // Preserve the selected point. Move nearby badges just far enough apart to tap.
    const arrange = () => {
      const occupied: { x: number; y: number }[] = [];
      const ordered = place ? [place, ...places.filter(p => p.id !== place.id)] : places;
      const width = canvas.current?.clientWidth ?? 0;
      const height = canvas.current?.clientHeight ?? 0;
      const rect = canvas.current?.getBoundingClientRect();
      let tooltip: DOMRect | undefined;
      const blocked = (x: number, y: number) =>
        (x > width - 69 && y < 161) || y > height - (width < 330 ? 48 : 32) ||
        (rect && tooltip && x > tooltip.left - rect.left - 15 && x < tooltip.right - rect.left + 15 &&
          y > tooltip.top - rect.top - 15 && y < tooltip.bottom - rect.top + 15);
      for (const stop of ordered) {
        const selected = stop.id === place?.id;
        const marker = markers.current.get(stop.id);
        const el = marker?.getElement();
        if (!marker || !el) continue;
        el.classList.toggle("akigo-orlando-pin-active", selected);
        el.setAttribute("aria-pressed", String(selected));
        el.setAttribute("role", "button");
        marker.setZIndexOffset(selected ? 1500 : 0);
        const { x, y } = map.latLngToContainerPoint(stop.point);
        let dx = 0, dy = 0;
        if (!selected && x > 0 && y > 0 && x < width && y < height &&
            (blocked(x, y) || occupied.some(p => Math.hypot(p.x - x, p.y - y) < 33))) {
          let best = Infinity;
          for (let i = 0; i < 72; i++) {
            const radius = 18 + 13 * Math.floor(i / 12), angle = i * Math.PI / 6;
            const ox = Math.round(Math.cos(angle) * radius), oy = Math.round(Math.sin(angle) * radius);
            if (occupied.some(p => Math.hypot(p.x - x - ox, p.y - y - oy) < 33)) continue;
            const edge = x + ox < 18 || x + ox > width - 18 || y + oy < 18 || blocked(x + ox, y + oy);
            const score = radius + (edge ? 120 : 0) + Math.abs(oy) * .08;
            if (score < best) { dx = ox; dy = oy; best = score; }
          }
        }
        occupied.push({ x: x + dx, y: y + dy });
        const badge = el.querySelector("b");
        const line = el.querySelector("i");
        const label = el.querySelector("span");
        if (badge) badge.style.transform = `translate(${dx}px,${dy}px)`;
        if (line) { line.style.width = Math.hypot(dx, dy) + "px"; line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`; }
        if (selected && label) {
          const half = label.offsetWidth / 2;
          const shift = Math.max(half + 8 - x, Math.min(0, width - x - half - 8));
          label.style.left = (15 + shift - (y < 212 ? Math.max(0, x + shift + half - width + 63) : 0)) + "px";
          tooltip = label.getBoundingClientRect();
        }
      }
    };
    arrange();
    map.on("moveend resize", arrange);
    return () => map.off("moveend resize", arrange);
  }, [model, places, place]);

  return <div ref={shell} className={styles.mapShell}>
    {!ready && failed && (fallback ? <iframe className={styles.mapFallback} src={fallback}
      title={`Map near ${place?.name || "Orlando"}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      : <p className={styles.mapLoading}>Select a destination with a street address to view its map.</p>)}
    {!ready && !failed && attempted && <p className={styles.mapLoading} role="status">Loading map…</p>}
    <div ref={canvas} className={styles.mapCanvas} data-ready={ready} role="region" aria-label="Orlando destinations map" aria-hidden={!ready} />
    {ready && model && <div className={styles.zoom}>
      <button type="button" onClick={() => fit(model.map, places)} title="Show all pins" aria-label="Show all pins"><Maximize size={17} /></button>
      <button type="button" onClick={() => model.map.zoomIn()} title="Zoom in" aria-label="Zoom in"><Plus size={20} /></button>
      <button type="button" onClick={() => model.map.zoomOut()} title="Zoom out" aria-label="Zoom out"><Minus size={20} /></button>
    </div>}
  </div>;
}
