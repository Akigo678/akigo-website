import { getAddressVerification } from "./ride-verify.mjs?v=address-1";

const ENDPOINT = "/api/ride-estimates/public/autocomplete";
const SESSION = /^[A-Za-z0-9_-]{32}$/;
const KEY = /^[a-zA-Z0-9_-]{10,100}$/;
const opts = { credentials: "omit", cache: "no-store", redirect: "error" };

function post(body, signal, timeout) {
  return fetch(ENDPOINT, {
    ...opts, method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.any([signal, AbortSignal.timeout(timeout)]),
  });
}

export function createAddressLookup(holder) {
  let life = new AbortController();
  let pending, current;
  let cooldown = 0;
  return {
    dispose() {
      life.abort();
      current = undefined;
      life = new AbortController();
    },
    async suggest(input, signal) {
      if (Date.now() < cooldown || signal.aborted) throw new Error("suggestions_unavailable");
      if (!current || current.expires <= Date.now()) {
        if (!pending) {
          const controller = life;
          pending = (async () => {
            const response = await fetch(ENDPOINT, {
              ...opts, signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]),
            });
            if (!response.ok) throw new Error("suggestions_unavailable");
            const { siteKey } = await response.json();
            if (typeof siteKey !== "string" || !KEY.test(siteKey)) throw new Error("suggestions_unavailable");
            const token = await getAddressVerification(siteKey, holder, controller.signal);
            const grant = await post({ verify: token }, controller.signal, 8000);
            if (!grant.ok) throw new Error("suggestions_unavailable");
            const { session, ttl } = await grant.json();
            if (typeof session !== "string" || !SESSION.test(session) || ttl !== 300_000 ||
                controller.signal.aborted) throw new Error("suggestions_unavailable");
            current = { session, expires: Date.now() + ttl - 15000 };
          })().catch(error => {
            cooldown = Date.now() + 15000;
            throw error;
          }).finally(() => { pending = undefined; });
        }
        await pending;
      }
      if (signal.aborted || !current) throw new Error("suggestions_unavailable");
      const grant = current;
      const res = await post({ input, session: grant.session }, signal, 8000);
      if (res.status === 401 && current === grant) current = undefined;
      if (res.status === 429 || res.status === 503) cooldown = Date.now() + 15000;
      if (!res.ok) throw new Error("suggestions_unavailable");
      const data = await res.json();
      if (data?.source !== "google" || !Array.isArray(data.suggestions)) throw new Error("suggestions_unavailable");
      return data.suggestions;
    },
  };
}
