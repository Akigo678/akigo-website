import { createAddressLookup } from "./address-suggestions.mjs?v=1";
const SVG = (path) => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
const icons = {
  pickup: SVG('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/>'),
  dropoff: SVG('<path d="M19 9.6c0 4.6-7 10.7-7 10.7S5 14.2 5 9.6a7 7 0 0 1 14 0Z"/><circle cx="12" cy="9.5" r="2.3"/>'),
  arrow: SVG('<path d="M4 12h15m-6-6 6 6-6 6"/>'),
  clear: SVG('<path d="m6 6 12 12M18 6 6 18"/>'),
};
const demoPlaces = [
  "Downtown Orlando, Orlando, FL",
  "Orlando International Airport (MCO), Orlando, FL",
  "Lake Eola Park, Orlando, FL",
  "Kissimmee, FL",
  "Winter Park, FL",
  "Tampa, FL",
];
const pilotPlaces = [
  { label:"Orlando City Hall", terms:"400 s orange avenue orlando city hall downtown" },
  { label:"Orlando International Airport (MCO)", terms:"1 jeff fuqua boulevard orlando international airport mco" },
];
const queryKey = (s) => s.toLowerCase().replace(/[.,()]/g," ").replace(/\s+/g," ").trim();
function pilotMatches(value) {
  const query=queryKey(value);
  return query ? pilotPlaces.filter(({label,terms}) => [queryKey(label),terms].some((entry)=>entry.includes(query)))
    .map(({label})=>label) : [];
}
const demoCars = [
  { id: "basic", name: "AkiGO Basic", seats: 4, amountMinor: 1850 },
  { id: "comfort", name: "AkiGO Comfort", seats: 4, amountMinor: 2475 },
  { id: "xl", name: "AkiGO XL", seats: 6, amountMinor: 3220 },
];
const imagePaths = {
  basic: "/images/ride-vehicles/akigo-car-basic.png",
  comfort: "/images/ride-vehicles/akigo-comfort-car.png",
  xl: "/images/ride-vehicles/akigo-black-suv.png",
};
const clean = (v) => typeof v === "string" ? v.trim() : "";
const tripDraftKey = "akigo:web-ride-draft:v1";
const equal = (a, b) => a.toLowerCase().replace(/\s+/g, " ") === b.toLowerCase().replace(/\s+/g, " ");
const fieldHTML = (id, label, placeholder) => `
  <div class="field" data-field="${id}">
    <div class="box">
      ${icons[id]}
      <label for="${id}"><span class="sr-only">${label}</span>
        <input id="${id}" name="${id}" type="text" placeholder="${placeholder}"
          autocomplete="off" maxlength="180" required>
      </label>
      <button class="clear" type="button" aria-label="Clear ${label.toLowerCase()}" hidden>${icons.clear}</button>
    </div>
    <div class="suggest" hidden>
      <div class="suggest-options" id="${id}-suggest" role="listbox" aria-label="${label} suggestions"></div>
      <div class="suggest-credit" hidden></div>
    </div>
    <span class="sr-only suggest-status" aria-live="polite"></span>
  </div>`;
const newNode = (type, className, label) => {
  const node = document.createElement(type);
  if (className) node.className = className;
  if (label != null) node.textContent = label;
  return node;
};
function optionsFrom(value) {
  if (value?.kind !== "estimates" || value.currency !== "USD" || !Array.isArray(value.options)) return [];
  return value.options.slice(0, 16).filter((x) =>
    x && typeof x.id === "string" && /^[a-z0-9_-]{1,32}$/i.test(x.id) &&
    clean(x.name).length > 0 && clean(x.name).length <= 60 &&
    Number.isSafeInteger(x.amountMinor) && x.amountMinor > 0 && x.amountMinor <= 10000000);
}
let mapsPromise;
function loadMapLibrary(browserKey) {
  if (globalThis.google?.maps?.Map) return Promise.resolve(globalThis.google.maps);
  if (!/^[A-Za-z0-9_-]{20,100}$/.test(browserKey)) return Promise.reject(new Error("No browser map key."));
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve,reject)=>{
    const cb = "akigoRideMapReady_" + crypto.getRandomValues(new Uint32Array(1))[0].toString(36);
    const script = document.createElement("script");
    const timeout = setTimeout(()=>fail(),12000);
    function fail() {
      clearTimeout(timeout);
      delete globalThis[cb];
      script.remove();
      mapsPromise=undefined;
      reject(new Error("Map is unavailable."));
    }
    globalThis[cb] = ()=>{
      if(!globalThis.google?.maps?.Map) { fail(); return; }
      clearTimeout(timeout);
      delete globalThis[cb];
      resolve(globalThis.google.maps);
    };
    const url = new URL("https://maps.googleapis.com/maps/api/js");
    url.search = new URLSearchParams({key:browserKey,v:"quarterly",loading:"async",
      callback:cb,auth_referrer_policy:"origin"});
    script.src=url.href;
    script.async=true;
    script.onerror=fail;
    document.head.append(script);
  });
  return mapsPromise;
}
function routePath(value) {
  if (typeof value!=="string" || value.length>30000 || !/^[\x3f-\x7e]{4,}$/.test(value)) return [];
  let i=0, lat=0, lng=0;
  const path=[];
  function delta() {
    let v=0, shift=0, digit;
    do {
      if(i>=value.length || shift>30) throw new Error();
      digit=value.charCodeAt(i++)-63;
      v+=(digit&31)*2**shift;
      shift+=5;
    } while(digit>=32);
    return v%2===0?v/2:-(v+1)/2;
  }
  try {
    while(i<value.length) {
      lat+=delta(); lng+=delta();
      if(Math.abs(lat)>9e6 || Math.abs(lng)>18e6 || path.length>=5000) return [];
      path.push({lat:lat/1e5,lng:lng/1e5});
    }
  } catch { return []; }
  return path.length>=2?path:[];
}
class AkiGoRidePlanner extends HTMLElement {
  disconnectedCallback() { this.restoreEvents?.abort(); this.addressLookup?.dispose(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    const demo = this.hasAttribute("demo");
    const pilot = this.hasAttribute("local-pilot") && !demo;
    const publicPlanner = this.hasAttribute("public-planner") && !demo;
    const opensRideOptions = pilot || publicPlanner;
    const browserKey = this.getAttribute("browser-maps-key") ?? "";
    const host = this;
    // Make homepage ride links land on the planner, even on same-page navigation.
    if (!demo && window.location.pathname === "/" && !document.getElementById("ride-planner")) {
      host.id = "ride-planner";
      host.style.scrollMarginTop = "120px";
    }
    const suggestEnabled = demo || opensRideOptions || this.hasAttribute("autocomplete-enabled");
    const demoAssets = demo ? window.AKIGO_DEMO_ASSETS ?? {} : {};
    const root = this.attachShadow({mode:"open"});
    if (demo && document.getElementById("demo-planner-css")) {
      root.append(newNode("style", "", document.getElementById("demo-planner-css").textContent));
    } else {
      const css = newNode("link");
      css.rel = "stylesheet";
      css.href = "/ride-planner/planner.css";
      root.append(css);
    }
    const section = newNode("section", "planner");
    section.setAttribute("aria-label", "Plan a ride with AkiGO");
    section.innerHTML = `
      <div class="planner-entry">
        <h2 id="planner-heading">Plan your next ride</h2>
        <form class="formcard" aria-labelledby="planner-heading">
          <div class="fields">
            ${fieldHTML("pickup","Pickup location","Pickup location")}
            ${fieldHTML("dropoff","Drop-off location","Drop-off location")}
            <button class="price-button" type="submit"><span>See prices</span>${icons.arrow}</button>
          </div>
          <p class="error" id="planner-error" role="alert" hidden></p>
          ${publicPlanner ? '<p class="preview-note">No suggestion? Enter the full street address, city, and state.</p>' : ""}
          <div class="planner-links">
            ${!demo && window.location.pathname === "/" ? '<a class="long-link" href="/service-areas" data-home-service-areas>See service areas <span aria-hidden="true">→</span></a>' : ""}
            <a class="long-link" href="${demo ? "https://akigo.org" : ""}/long-distance-quote#quote-form">Request a long-distance quote ${icons.arrow}</a>
            ${opensRideOptions ? '<button class="pilot-sample" type="button">Try City Hall → Orlando Airport</button>' : ""}
          </div>
          ${demo ? '<p class="preview-note">Sample fares. Try Downtown Orlando → Orlando International Airport.</p>' : ""}
        </form>
      </div>
      <div class="results" tabindex="-1" aria-labelledby="ride-results-heading" hidden>
        <div class="result-header">
          <div><h3 id="ride-results-heading">Compare rides</h3><p class="result-note">${demo ? 'Illustrative prices, not live fare estimates.' : 'Estimated fares. Final price and availability may change.'}</p></div>
          <button class="edit" type="button">Edit trip</button>
        </div>
        <div class="result-grid">
          <div class="rides"></div>
          <div class="journey">
            <h4>Your route</h4>
            <ol class="stops">
              <li class="origin"><span class="station" aria-hidden="true"></span><span></span></li>
              <li class="destination"><span class="station" aria-hidden="true"></span><span></span></li>
            </ol>
            <div class="map-box" role="region" aria-label="Map of the driving route" hidden></div>
            <p class="result-note map-status" hidden role="status"></p>
            <div class="tagline" hidden></div>
          </div>
        </div>
        ${demo ? "" : '<div class="ride-cta"><a class="long-link" href="/download">Get AkiGO Rider</a><span>Enter your trip in the Rider app to book.</span></div>'}
      </div>
      <div class="outcome" tabindex="-1" aria-labelledby="planner-outcome" hidden><h3 id="planner-outcome"></h3><p></p><a class="long-link">Request a long-distance quote ${icons.arrow}</a></div>`;
    root.append(section);
    let addressLookup;
    if (publicPlanner) {
      const addressVerification = newNode("div", "address-verification");
      addressVerification.hidden = true;
      section.querySelector("form").after(addressVerification);
      addressLookup = createAddressLookup(addressVerification);
      this.addressLookup = addressLookup;
    }
    if (!demo && window.location.pathname === "/") {
      // The homepage showcase never blocks the planner or the shared map helpers.
      void import("./home-ride-showcase.mjs?v=5")
        .then(({mountHomeRideShowcase}) => {
          if (host.isConnected) mountHomeRideShowcase(root);
        })
        .catch(() => {});
    }
    const q = (s) => section.querySelector(s);
    const form = q("form");
    const button = q(".price-button");
    const buttonText = q(".price-button span");
    const error = q(".error");
    const results = q(".results");
    const outcome = q(".outcome");
    let activeRequest;
    let mapWork = 0;
    let mapCleanup = () => {};
    function clearMap() {
      mapWork++;
      mapCleanup();
      mapCleanup=()=>{};
      q(".map-box").hidden=true;
      q(".map-box").replaceChildren();
      q(".map-status").hidden=true;
    }
    async function drawMap(encoded) {
      const view=q(".map-box");
      const status=q(".map-status");
      const path=routePath(encoded);
      if(!browserKey || !path.length) return;
      const job=++mapWork;
      status.hidden=false;
      status.textContent="Loading route map…";
      try {
        const maps=await loadMapLibrary(browserKey);
        if(job!==mapWork || !host.isConnected || results.hidden) return;
        view.hidden=false;
        const map=new maps.Map(view,{mapTypeControl:false,streetViewControl:false,fullscreenControl:false,
          gestureHandling:"cooperative",clickableIcons:false});
        const route=new maps.Polyline({path,map,clickable:false,strokeColor:"#476d15",strokeWeight:6,strokeOpacity:1});
        const ends=[path[0],path[path.length-1]].map((center,index)=>new maps.Circle({
          center,map,radius:80,fillColor:index?"#17221b":"#a1f21a",
          fillOpacity:1,strokeColor:"#f6ffed",strokeWeight:2,clickable:false,
        }));
        const bounds=new maps.LatLngBounds();
        for(const point of path) bounds.extend(point);
        map.fitBounds(bounds,24);
        mapCleanup=()=>{route.setMap(null); for(const end of ends) end.setMap(null);};
        status.hidden=true;
      } catch {
        if(job!==mapWork || !host.isConnected) return;
        view.hidden=true;
        status.textContent="Map unavailable. Your route details are still shown.";
      }
    }
    function errorText(message) {
      error.textContent = message;
      error.hidden = !message;
    }
    function resetResult() {
      activeRequest?.abort();
      activeRequest = undefined;
      button.disabled = false;
      buttonText.textContent = "See prices";
      results.hidden = outcome.hidden = true;
      errorText("");
      clearMap();
    }
    function setupField(id) {
      const field = q(`[data-field="${id}"]`);
      const input = field.querySelector("input");
      const panel = field.querySelector(".suggest");
      const list = field.querySelector(".suggest-options");
      const credit = field.querySelector(".suggest-credit");
      const status = field.querySelector(".suggest-status");
      const clear = field.querySelector(".clear");
      let highlighted = -1;
      let timer;
      let request;
      let found = [];
      if (suggestEnabled) {
        input.setAttribute("role","combobox");
        input.setAttribute("aria-autocomplete","list");
        input.setAttribute("aria-controls",list.id);
        input.setAttribute("aria-expanded","false");
      }
      const hide = () => {
        clearTimeout(timer);
        request?.abort();
        request = undefined;
        panel.hidden = true;
        list.replaceChildren();
        credit.replaceChildren();
        credit.hidden = true;
        status.textContent = "";
        found = [];
        highlighted = -1;
        if (suggestEnabled) input.setAttribute("aria-expanded","false");
        input.removeAttribute("aria-activedescendant");
      };
      function select(value) {
        input.value = value;
        hide();
        clear.hidden = false;
        input.focus();
        resetResult();
      }
      function paint(suggestions,source) {
        found = suggestions;
        highlighted = -1;
        input.removeAttribute("aria-activedescendant");
        if (!found.length) { hide(); status.textContent="No address suggestions."; return; }
        credit.replaceChildren();
        credit.hidden=false;
        if(source==="google"){
          const logo=newNode("img");
          logo.src="/ride-planner/google-maps-attribution-white.png";
          logo.alt="Google Maps";
          credit.append(logo);
        } else if (source==="pilot"){
          credit.textContent="Orlando example locations";
        } else {
          credit.hidden=true;
        }
        list.replaceChildren(...found.map((value, index) => {
          const item = newNode("button", "", value);
          item.type = "button";
          item.prepend(newNode("span","suggest-pin",""));
          item.firstChild.innerHTML=icons.dropoff;
          item.id = `${id}-option-${index}`;
          item.tabIndex = -1;
          item.setAttribute("role","option");
          item.setAttribute("aria-selected","false");
          item.addEventListener("pointerdown", (event) => event.preventDefault());
          item.addEventListener("click", () => select(value));
          return item;
        }));
        panel.hidden = false;
        input.setAttribute("aria-expanded","true");
        status.textContent=found.length + (found.length===1 ? " suggestion available." : " suggestions available.");
      }
      input.addEventListener("input", () => {
        hide();
        clear.hidden = !input.value;
        resetResult();
        const value = clean(input.value);
        if (!suggestEnabled || value.length < 3 || value.length > 140) return;
        timer = setTimeout(async () => {
          if (demo) {
            paint(demoPlaces.filter((place) => place.toLowerCase().includes(value.toLowerCase())));
            return;
          }
          const controller = new AbortController();
          const deadline = addressLookup ? null : setTimeout(() => controller.abort(), 5000);
          request = controller;
          try {
            if (addressLookup) {
              const suggestions = await addressLookup.suggest(value, controller.signal);
              if (request !== controller || controller.signal.aborted || clean(input.value) !== value ||
                  root.activeElement !== input) return;
              paint(suggestions.filter((s) => typeof s === "string" && s.length <= 180).slice(0,5), "google");
              return;
            }
            const response = pilot
              ? await fetch("/api/ride-estimates/autocomplete", {
                  method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({input:value}),
                  signal:controller.signal,cache:"no-store",
                })
              : await fetch("/api/locations/autocomplete?" + new URLSearchParams({input:value}), {
                  signal:controller.signal,cache:"no-store",
                });
            if (!response.ok) throw new Error();
            const payload = await response.json();
            if (request !== controller || controller.signal.aborted || clean(input.value) !== value ||
                root.activeElement !== input) return;
            if (!Array.isArray(payload?.suggestions) || (pilot && payload.source !== "google")) throw new Error();
            paint(payload.suggestions.filter((s) => typeof s === "string" && s.length <= 180).slice(0,5),"google");
          } catch {
            if (request === controller && clean(input.value) === value && root.activeElement === input) {
              if (pilot || addressLookup) {
                const local = pilotMatches(value);
                if (local.length) paint(local, "pilot");
                else status.textContent = "Suggestions unavailable. Type the full address, city, and state.";
              } else status.textContent="Suggestions unavailable. You can still type an address.";
            }
          } finally { clearTimeout(deadline); if (request === controller) request = undefined; }
        }, addressLookup ? 500 : 260);
      });
      input.addEventListener("blur", hide);
      input.addEventListener("keydown", (event) => {
        if (panel.hidden) return;
        if (event.key === "Escape") { event.preventDefault(); hide(); return; }
        if (event.key === "Enter" && highlighted >= 0) {
          event.preventDefault();
          select(found[highlighted]);
          return;
        }
        const delta = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
        if (!delta || !found.length) return;
        event.preventDefault();
        highlighted = highlighted < 0 && delta < 0 ? found.length - 1 : (highlighted + delta + found.length) % found.length;
        [...list.children].forEach((item, index) => item.setAttribute("aria-selected", String(index === highlighted)));
        input.setAttribute("aria-activedescendant", list.children[highlighted].id);
      });
      clear.addEventListener("click", () => {
        input.value = "";
        hide();
        clear.hidden = true;
        input.focus();
        resetResult();
      });
      return {input,hide};
    }
    const pickupField = setupField("pickup");
    const dropoffField = setupField("dropoff");
    if (opensRideOptions && location.hash === "#ride-planner") {
      try {
        const draft = JSON.parse(sessionStorage.getItem(tripDraftKey) || "null");
        if (draft && Number.isFinite(draft.expiresAt) && Date.now() < draft.expiresAt &&
            typeof draft.pickup === "string" && typeof draft.dropoff === "string" &&
            draft.pickup.length <= 180 && draft.dropoff.length <= 180) {
          pickupField.input.value = draft.pickup;
          dropoffField.input.value = draft.dropoff;
          for (const field of [pickupField,dropoffField]) {
            field.input.closest(".field").querySelector(".clear").hidden = !field.input.value;
          }
        }
      } catch { /* Editing still works when tab storage is unavailable. */ }
      if (!document.getElementById("ride-planner")) host.id = "ride-planner";
      requestAnimationFrame(() => {
        if (!host.isConnected) return;
        host.scrollIntoView({block:"center",behavior:"instant"});
        pickupField.input.focus({preventScroll:true});
      });
    }
    q(".pilot-sample")?.addEventListener("click",()=>{
      resetResult();
      pickupField.input.value="Orlando City Hall";
      dropoffField.input.value="Orlando International Airport (MCO)";
      for(const field of [pickupField,dropoffField]) {
        field.input.closest(".field").querySelector(".clear").hidden=false;
      }
      button.focus();
    });
    q(".edit").addEventListener("click", () => {
      resetResult();
      pickupField.input.focus();
    });
    const longLink = q(".outcome a");
    longLink.href = (demo ? "https://akigo.org" : "") + "/long-distance-quote#quote-form";
    function showOutcome(isLong) {
      q(".outcome h3").textContent = isLong ? "Request a quote for this trip" : "Live prices aren’t available for this route";
      q(".outcome p").textContent = isLong
        ? "AkiGO reviews long-distance routes and driver availability before offering a fare."
        : "AkiGO does not have an instant estimate for this route. If you’re planning a longer trip, you can request a quote for review.";
      outcome.hidden = false;
      outcome.focus();
    }
    function showEstimates(payload, options, pickup, dropoff) {
      const currency = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
      const images = (id) => Object.hasOwn(imagePaths, id) ? demoAssets[id] || imagePaths[id] : demoAssets.basic || imagePaths.basic;
      q(".rides").replaceChildren(...options.map((opt) => {
        const row = newNode("article","ride");
        const image = newNode("img");
        image.src = images(opt.id);
        image.alt = "";
        const detail = newNode("div","ride-name");
        detail.append(newNode("div","",opt.name));
        if (Number.isSafeInteger(opt.seats) && opt.seats >= 1 && opt.seats <= 20) {
          detail.append(newNode("div","ride-meta",opt.seats + (opt.seats === 1 ? " passenger" : " passengers")));
        }
        row.append(image, detail, newNode("span","amount",currency.format(opt.amountMinor / 100)));
        return row;
      }));
      q(".origin span:last-child").textContent = pickup;
      q(".destination span:last-child").textContent = dropoff;
      const stats = q(".tagline");
      stats.replaceChildren();
      if (Number.isFinite(payload.distanceMiles) && payload.distanceMiles > 0 && payload.distanceMiles <= 10000) {
        stats.append(newNode("span","",payload.distanceMiles.toLocaleString("en-US",{maximumFractionDigits:1}) + " mi"));
      }
      if (Number.isSafeInteger(payload.durationMinutes) && payload.durationMinutes > 0 && payload.durationMinutes <= 10000) {
        stats.append(newNode("span","",payload.durationMinutes + " min drive"));
      }
      stats.hidden = !stats.childElementCount;
      results.hidden = false;
      results.focus();
      void drawMap(payload.encodedPolyline);
    }
    if (opensRideOptions) {
      this.restoreEvents = new AbortController();
      window.addEventListener("pageshow",event => {
        if (event.persisted && host.isConnected) resetResult();
      },{signal:this.restoreEvents.signal});
    }
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (activeRequest) return;
      const pickup = clean(pickupField.input.value);
      const dropoff = clean(dropoffField.input.value);
      pickupField.hide();
      dropoffField.hide();
      resetResult();
      if (pickup.length < 4 || dropoff.length < 4 || pickup.length > 180 || dropoff.length > 180 || equal(pickup,dropoff)) {
        errorText("Enter two different locations to see prices.");
        (pickup.length < 4 ? pickupField : dropoffField).input.focus();
        return;
      }
      if (opensRideOptions) {
        try {
          sessionStorage.setItem(tripDraftKey,JSON.stringify({pickup,dropoff,expiresAt:Date.now()+10*60*1000}));
          button.disabled=true;
          buttonText.textContent="Opening rides…";
          window.location.assign("/ride-options");
        } catch {
          button.disabled=false;
          buttonText.textContent="See prices";
          errorText("Couldn’t open ride options. Allow this site to use temporary tab storage and try again.");
        }
        return;
      }
      const controller = new AbortController();
      activeRequest = controller;
      const deadline = setTimeout(() => controller.abort(), 12000);
      button.disabled = true;
      buttonText.textContent = "Checking prices…";
      try {
        let payload;
        if (demo) {
          const localExample = (equal(pickup,demoPlaces[0]) && equal(dropoff,demoPlaces[1])) ||
            (equal(pickup,demoPlaces[1]) && equal(dropoff,demoPlaces[0]));
          payload = localExample
            ? {kind:"estimates",currency:"USD",options:demoCars,distanceMiles:13.8,durationMinutes:24}
            : {kind: /\btampa\b/i.test(pickup + " " + dropoff) ? "long_distance" : "unavailable"};
        } else {
          const response = await fetch("/api/ride-estimates", {
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({pickup,dropoff}),
            signal:controller.signal,
            cache:"no-store",
          });
          if (!response.ok) throw new Error();
          payload = await response.json();
        }
        if (activeRequest !== controller || controller.signal.aborted) return;
        if (payload?.kind === "long_distance" || payload?.kind === "unavailable") {
          showOutcome(payload.kind === "long_distance");
          return;
        }
        const options = optionsFrom(payload);
        if (!options.length) throw new Error();
        showEstimates(payload,options,pickup,dropoff);
      } catch {
        if (activeRequest === controller) errorText("Couldn’t check prices right now. Please try again.");
      } finally {
        clearTimeout(deadline);
        if (activeRequest === controller) {
          activeRequest = undefined;
          button.disabled = false;
          buttonText.textContent = "See prices";
        }
      }
    });
  }
}
if (!customElements.get("akigo-ride-planner")) customElements.define("akigo-ride-planner", AkiGoRidePlanner);

export {loadMapLibrary, routePath};
