"use client";

import { useEffect, useRef, useState } from "react";
import type { PinnedDestination } from "./orlando-destinations";
import styles from "./home-orlando-explorer.module.css";

type Point = PinnedDestination["point"];
type LeafletMap = {
  remove(): void;
  fitBounds(points: readonly Point[], options: { padding: [number, number]; maxZoom: number; animate: boolean }): void;
  setView(point: Point, zoom: number): LeafletMap;
  panInside(point: Point, options: { padding: [number, number]; animate: boolean }): void;
  invalidateSize(options?: { pan: boolean }): void;
};
type MapLayer = { addTo(map: LeafletMap): void; on(event: string, effect: () => void): MapLayer };
type Marker = {
  addTo(map: LeafletMap): Marker;
  on(event: string, effect: () => void): Marker;
  remove(): void;
  getElement(): HTMLElement | undefined;
};
type Leaflet = {
  map(element: HTMLElement, options: Record<string, unknown>): LeafletMap;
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

export default function OrlandoCategoryMap({ places, place, select, fallback, fallbackName }: {
  places: readonly PinnedDestination[];
  place: PinnedDestination | undefined;
  select(id: string): void;
  fallback: string;
  fallbackName: string;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const model = useRef<{ api: Leaflet; map: LeafletMap } | null>(null);
  const markers = useRef<globalThis.Map<string, Marker>>(new Map());
  const [initialized, init] = useState(false);
  const [tilesReady, setTilesReady] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [fallbackReady, setFallbackReady] = useState(false);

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
    let map: LeafletMap | undefined;
    const fallbackTimer = window.setTimeout(() => { if (!disposed) setFallbackReady(true); }, 9000);
    loadMap().then(api => {
      if (disposed || !element.isConnected) return;
      map = api.map(element, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      model.current = { api, map };
      const layer = api.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, noWrap: true, referrerPolicy: "strict-origin-when-cross-origin",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      });
      layer.on("tileload", () => {
        window.clearTimeout(fallbackTimer);
        if (!disposed) setTilesReady(true);
      });
      layer.addTo(map);
      if ("ResizeObserver" in window) {
        observer = new ResizeObserver(() => map?.invalidateSize({ pan: false }));
        observer.observe(element);
      }
      init(true);
    }).catch(() => {
      window.clearTimeout(fallbackTimer);
      if (!disposed) setFallbackReady(true);
    });
    return () => { disposed = true; window.clearTimeout(fallbackTimer); observer?.disconnect(); model.current = null; map?.remove(); };
  }, [attempted]);

  useEffect(() => {
    const active = model.current;
    if (!initialized || !active || !places.length) return;
    const items = markers.current;
    const icon = active.api.divIcon({ className: "akigo-orlando-pin", iconSize: [23, 23], iconAnchor: [11, 12] });
    if (places.length === 1) active.map.setView(places[0].point, 14);
    else active.map.fitBounds(places.map(stop => stop.point), { padding: [42, 40], maxZoom: 14, animate: false });
    for (const stop of places) {
      const marker = active.api.marker(stop.point, { icon, title: stop.name, alt: stop.name, keyboard: true });
      marker.on("click", () => select(stop.id));
      items.set(stop.id, marker.addTo(active.map));
      marker.getElement()?.setAttribute("aria-label", stop.name);
    }
    return () => { for (const marker of items.values()) marker.remove(); items.clear(); };
  }, [initialized, places, select]);

  useEffect(() => {
    const active = model.current;
    if (!initialized || !active) return;
    for (const [id, marker] of markers.current) {
      marker.getElement()?.classList.toggle("akigo-orlando-pin-active", place?.id === id);
    }
    if (place) active.map.panInside(place.point, { padding: [40, 40], animate: false });
    else if (places.length === 1) active.map.setView(places[0].point, 14);
    else if (places.length) active.map.fitBounds(places.map(stop => stop.point), { padding: [42, 40], maxZoom: 14, animate: false });
  }, [initialized, places, place]);

  return (
    <div ref={shell} className={styles.mapShell}>
      {!tilesReady && fallbackReady && <iframe className={styles.mapFallback} src={fallback} title={`Map near ${fallbackName}`}
        loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />}
      {!tilesReady && !fallbackReady && attempted && <p className={styles.mapLoading} role="status">Loading map…</p>}
      <div ref={canvas} className={styles.mapCanvas} data-ready={tilesReady} role="region"
        aria-label="Orlando destinations map" aria-hidden={!tilesReady} />
    </div>
  );
}
