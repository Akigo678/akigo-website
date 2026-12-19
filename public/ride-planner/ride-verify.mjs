const PUBLIC_ESTIMATE = "/api/ride-estimates/public";
const TURNSTILE = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptLoad;
export function usesPublicEstimates(loc = globalThis.location) {
  return loc?.origin === "https://akigo.org" || loc?.origin === "https://www.akigo.org";
}

function loadWidget() {
  if (typeof window.turnstile?.render === "function") return Promise.resolve(window.turnstile);
  if (scriptLoad) return scriptLoad;
  scriptLoad = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE;
    script.async = true;
    function fail() {
      clearTimeout(timer);
      script.remove();
      reject(new Error("verification_unavailable"));
    }
    const timer = setTimeout(fail, 10_000);
    script.onerror = fail;
    script.onload = () => {
      if (typeof window.turnstile?.render !== "function") return fail();
      clearTimeout(timer);
      resolve(window.turnstile);
    };
    document.head.append(script);
  }).catch(error => {
    scriptLoad = undefined;
    throw error;
  });
  return scriptLoad;
}

function verification(api, siteKey, holder, signal, action = "ride_estimate") {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(new Error("verification_unavailable"));
    const container = document.createElement("div");
    holder.append(container);
    holder.hidden = false;
    let widget;
    let finished = false;
    const timer = setTimeout(() => finish(new Error("verification_unavailable")), 4 * 60_000);
    const canceled = () => finish(new Error("verification_unavailable"));
    signal.addEventListener("abort", canceled, { once:true });
    function finish(error, token) {
      if (finished) return;
      finished = true;
      signal.removeEventListener("abort", canceled);
      clearTimeout(timer);
      try { if (widget != null) api.remove(widget); } catch { /* Local cleanup still runs. */ }
      container.remove();
      holder.hidden = true;
      if (error) reject(error); else resolve(token);
    }
    try {
      widget = api.render(container, {
        sitekey: siteKey, action, appearance: "interaction-only",
        callback: token => finish(null, token),
        "error-callback": canceled,
        "expired-callback": canceled,
        "timeout-callback": canceled,
      });
      if (finished && widget != null) api.remove(widget);
    } catch { canceled(); }
  });
}

export async function getAddressVerification(siteKey, holder, signal) {
  const api = await loadWidget();
  return verification(api, siteKey, holder, signal, "ride_autocomplete");
}

export async function fetchProtectedEstimate({ draft, holder, onStatus, signal }) {
  const out = await fetch(PUBLIC_ESTIMATE, { cache:"no-store", credentials:"omit", redirect:"error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]) });
  if (out.status === 404) return out;
  if (!out.ok) throw new Error("verification_unavailable");
  const config = await out.json();
  if (typeof config?.siteKey !== "string" || !/^[A-Za-z0-9_-]{10,100}$/.test(config.siteKey)) {
    throw new Error("verification_unavailable");
  }
  onStatus("Verifying your request…");
  const api = await loadWidget();
  const token = await verification(api, config.siteKey, holder, signal);
  onStatus("Checking prices…");
  return fetch(PUBLIC_ESTIMATE, { method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({ pickup:draft.pickup, dropoff:draft.dropoff, verification:token }),
    credentials:"omit", cache:"no-store", redirect:"error",
    signal:AbortSignal.any([signal, AbortSignal.timeout(28_000)]) });
}
