import { useSyncExternalStore } from "react";

const keys = { language: "akigo-language", location: "akigo-selected-location" } as const;
type Preference = keyof typeof keys;
const changeEvent = "akigo-preferences-changed";

export type WebsiteLocation = { city: string; state: string; stateCode: string; country: "US" };

// Exclude device coordinates and any extra fields a location provider returns.
function placeOnly({ city, state, stateCode }: WebsiteLocation): WebsiteLocation {
  return { city, state, stateCode, country: "US" };
}

export function parseLocation(raw: unknown): WebsiteLocation | null {
  if (typeof raw !== "string") return null;
  try {
    const p = JSON.parse(raw);
    if (typeof p?.city === "string" && p.city.trim() &&
        typeof p.state === "string" && typeof p.stateCode === "string" && p.stateCode.trim()) {
      return placeOnly(p);
    }
  } catch {
    // An unreadable saved item can still be reset by its key.
  }
  return null;
}

function read(name: Preference) {
  try {
    return window.localStorage.getItem(keys[name]);
  } catch {
    return false as const;
  }
}

function subscribe(update: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key === keys.language || event.key === keys.location) update();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(changeEvent, update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(changeEvent, update);
    window.removeEventListener("pageshow", update);
  };
}

// undefined during server rendering, false when blocked, null when unset.
export function usePreference(name: Preference) {
  return useSyncExternalStore<string | null | false | undefined>(subscribe, () => read(name), () => undefined);
}

function change(name: Preference, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(keys[name]);
    else window.localStorage.setItem(keys[name], value);
  } catch {
    return false;
  }
  // A native storage event reaches other tabs only.
  window.dispatchEvent(new Event(changeEvent));
  return read(name) === value;
}

export function saveLanguage(code: "en" | "es") {
  return change("language", code);
}

export function saveLocation(location: WebsiteLocation) {
  return change("location", JSON.stringify(placeOnly(location)));
}

export function resetPreference(name: Preference) {
  return change(name, null);
}
