import { loadMapLibrary, routePath } from "./planner.mjs";
import { fetchProtectedEstimate, usesPublicEstimates } from "./ride-verify.mjs";

const DRAFT_KEY="akigo:web-ride-draft:v1";
const MAX_AGE=10*60*1000;
const CATALOG=Object.freeze([
  Object.freeze({"id":"basic","name":"Basic","image":"akigo-car-basic.png","delivery":false}),
  Object.freeze({"id":"priority","name":"Priority","image":"akigo-car-basic.png","delivery":false}),
  Object.freeze({"id":"waitSave","name":"Wait & Save","image":"akigo-car-basic.png","delivery":false}),
  Object.freeze({"id":"comfort","name":"Comfort","image":"akigo-comfort-cars.png","delivery":false}),
  Object.freeze({"id":"xl","name":"XL","image":"akigo-comfort-XL.png","delivery":false}),
  Object.freeze({"id":"xxl","name":"XXL","image":"akigo-xxl.png","delivery":false}),
  Object.freeze({"id":"pet","name":"Pet","image":"akigo-car-basic.png","delivery":false}),
  Object.freeze({"id":"executive","name":"Executive","image":"akigo-black-executive.png","delivery":false}),
  Object.freeze({"id":"executiveSUV","name":"Executive SUV","image":"akigo-black-suv.png","delivery":false}),
  Object.freeze({"id":"courier","name":"Courier","image":"akigo-delivery-box.png","delivery":true}),
  Object.freeze({"id":"carSeat","name":"Car Seat","image":"akigo-comfort-cars.png","delivery":false}),
  Object.freeze({"id":"airportExpress","name":"Airport Express","image":"akigo-comfort-car.png","delivery":false}),
  Object.freeze({"id":"wheelchairAccessible","name":"Wheelchair Accessible","image":"akigo-wheelchair-accessible.png","delivery":false}),
  Object.freeze({"id":"pickupTruck","name":"Pickup Truck","image":"akigo-pickup-truck.png","delivery":true}),
  Object.freeze({"id":"black","name":"AkiGO Black","image":"akigo-black.png","delivery":false}),
  Object.freeze({"id":"blackSUV","name":"AkiGO Black SUV","image":"akigo-black-suv.png","delivery":false}),
  Object.freeze({"id":"blackExecutive","name":"AkiGO Black Executive","image":"akigo-black-executive.png","delivery":false}),
  Object.freeze({"id":"blackVan","name":"AkiGO Black Van","image":"akigo-black-van.png","delivery":false}),
]);
const ALL_OPTIONS=new Map(CATALOG.map(item=>[item.id,item]));
const vehicle = (file)=>"/images/ride-vehicles/"+file;
const PASSENGERS=new Map(CATALOG.filter(item=>!item.delivery).map(item=>[item.id,item]));
const DELIVERY=CATALOG.filter(item=>item.delivery);
const DELIVERY_IDS=new Set(DELIVERY.map(item=>item.id));
function remainingPassengers(rides) {
  const quoted=new Set(rides.map(ride=>ride.id));
  return [...PASSENGERS.values()].filter(item=>!quoted.has(item.id));
}
const money=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
const UNAVAILABLE_COPY=Object.freeze({
  public_estimates_off:"Online estimates are temporarily unavailable. Check prices in the AkiGO Rider app or request a long-distance quote.",
  verification_required:"We couldn’t verify that request. Please try again.",
  quote_policy_not_loaded:"Online estimates are temporarily unavailable. Check prices in the AkiGO Rider app.",
  maps_key_not_loaded:"Online estimates are temporarily unavailable. Check prices in the AkiGO Rider app.",
  maps_access_denied:"We couldn’t check this route right now. Please try again later.",
  maps_rate_limited:"Google Maps couldn’t accept another route request. Try again later.",
  outside_us_estimate_area:"Instant estimates require verified addresses in a U.S. state or Washington, DC.",
  address_unverified:"We couldn’t verify one of the addresses. Edit your trip and select a full street address.",
  invalid_addresses:"Enter two different pickup and drop-off addresses.",
  route_unavailable:"We couldn’t verify a driving route for this trip.",
  airport_not_verified:"We couldn’t verify which airport fees apply, so no price was shown.",
  tolls_not_verified:"We couldn’t verify the tolls for this route, so no price was shown.",
  pricing_read_failed:"The fare service couldn’t read AkiGO’s pricing settings.",
  rates_not_available:"AkiGO didn’t return an eligible fare for this trip.",
});
const NO_RETRY=new Set(["public_estimates_off","outside_us_estimate_area","address_unverified","invalid_addresses","airport_not_verified","tolls_not_verified"]);

const make=(tag,cls,text)=>{
  const element=document.createElement(tag);
  if(cls) element.className=cls;
  if(text!==undefined) element.textContent=text;
  return element;
};
const clean=(value)=>typeof value==="string"?value.trim():"";
function getDraft(){
  try {
    const data=JSON.parse(sessionStorage.getItem(DRAFT_KEY)||"null");
    const expires=data?.expiresAt;
    const pickup=clean(data?.pickup),dropoff=clean(data?.dropoff);
    if(!Number.isFinite(expires)||expires<=Date.now()||expires>Date.now()+MAX_AGE||
       pickup.length<4||pickup.length>180||dropoff.length<4||dropoff.length>180||
       pickup.toLowerCase()===dropoff.toLowerCase()){
      sessionStorage.removeItem(DRAFT_KEY);
      return null;
    }
    return {pickup,dropoff};
  } catch {return null;}
}
function ridesFrom(value,delivery=false){
  if(value?.kind!=="estimates"||value.currency!=="USD"||!Array.isArray(value.options)) return [];
  const used=new Set();
  return value.options.slice(0,20).filter(item=>{
    if(!item || typeof item.id!=="string" || used.has(item.id) ||
       (delivery ? !DELIVERY_IDS.has(item.id) || item.deliveryOnly!==true || item.estimateOnly!==true
                 : !PASSENGERS.has(item.id) || item.deliveryOnly===true) ||
       !clean(item.name) || clean(item.name).length>60 || !Number.isSafeInteger(item.amountMinor) ||
       item.amountMinor<1 || item.amountMinor>10000000) return false;
    used.add(item.id);
    return true;
  });
}

function bindFarePane(host,heading,choices,list){
  const desktop=window.matchMedia("(min-width: 980px) and (min-height: 620px)");
  const viewport=window.visualViewport;
  let frame=0;
  const resize=()=>{
    if(!host.isConnected)return;
    if(!desktop.matches){
      choices.style.removeProperty("--fare-pane-height");
      list.removeAttribute("tabindex");
      return;
    }
    const bottom=viewport ? viewport.height+viewport.offsetTop : window.innerHeight;
    const top=Math.max(105,choices.getBoundingClientRect().top);
    choices.style.setProperty("--fare-pane-height",Math.max(180,Math.floor(bottom-top-18))+"px");
    list.setAttribute("tabindex","0");
  };
  const schedule=()=>{
    if(frame)return;
    frame=requestAnimationFrame(()=>{frame=0;resize();});
  };
  window.addEventListener("resize",schedule,{passive:true});
  window.addEventListener("scroll",schedule,{passive:true});
  viewport?.addEventListener("resize",schedule,{passive:true});
  viewport?.addEventListener("scroll",schedule,{passive:true});
  const observer=typeof ResizeObserver==="function" ? new ResizeObserver(schedule) : null;
  observer?.observe(heading);
  schedule();
  return ()=>{
    window.removeEventListener("resize",schedule);
    window.removeEventListener("scroll",schedule);
    viewport?.removeEventListener("resize",schedule);
    viewport?.removeEventListener("scroll",schedule);
    observer?.disconnect();
    if(frame)cancelAnimationFrame(frame);
  };
}

function revealFareSection(list,target){
  target.focus({preventScroll:true});
  if(list.hasAttribute("tabindex")){
    const top=list.scrollTop+target.getBoundingClientRect().top-list.getBoundingClientRect().top-8;
    list.scrollTo({top:Math.max(0,top),behavior:"instant"});
  }else{
    target.scrollIntoView({block:"start",behavior:"instant"});
  }
}

const RIDER_APP_STORE="https://apps.apple.com/us/app/akigo/id6802560351";
const RIDER_APP_LAUNCH="akigo://";

function isAppleMobile(nav){
  return /iPhone|iPad|iPod/i.test(nav.userAgent) ||
    (nav.platform==="MacIntel" && nav.maxTouchPoints>1);
}

// Mobile browsers do not report whether an app is installed.
// Cancel the fallback when the page is backgrounded or the user leaves.
function openRiderApp(win,doc,nav){
  if(!isAppleMobile(nav)){
    win.location.assign(/Android/i.test(nav.userAgent)?"/download":RIDER_APP_STORE);
    return ()=>{};
  }
  let timer=null;
  const cancel=()=>{
    if(timer!==null)win.clearTimeout(timer);
    timer=null;
    doc.removeEventListener("visibilitychange",onVisibilityChange);
    win.removeEventListener("pagehide",cancel);
  };
  const onVisibilityChange=()=>{
    if(doc.visibilityState==="hidden")cancel();
  };
  doc.addEventListener("visibilitychange",onVisibilityChange);
  win.addEventListener("pagehide",cancel);
  timer=win.setTimeout(()=>{
    cancel();
    if(doc.visibilityState==="visible"&&doc.hasFocus()){
      win.location.assign(RIDER_APP_STORE);
    }
  },2200);
  try {
    // Launch from the tap itself. Do not send addresses, prices, or a booking request.
    win.location.assign(RIDER_APP_LAUNCH);
  } catch {
    cancel();
    win.location.assign(RIDER_APP_STORE);
  }
  return cancel;
}

function addOptionPicker(card,item,detail,price,quoteStatus){
  const hit=make("label","ride-hit");
  const input=make("input","ride-radio");
  input.type="radio";
  input.name="ride-option";
  input.value=item.id;
  input.dataset.quoteStatus=quoteStatus;
  const description=[];
  const seats=detail.querySelector(".seats");
  if(seats){
    seats.id="ride-option-"+item.id+"-detail";
    description.push(seats.id);
  }
  if(price){
    price.id="ride-option-"+item.id+"-price";
    description.push(price.id);
  }
  input.setAttribute("aria-label",item.name);
  if(description.length)input.setAttribute("aria-describedby",description.join(" "));
  hit.append(input);
  card.classList.add("selectable-ride");
  card.prepend(hit);
}

function mountRideRequest(host,picker,footer){
  const button=footer.querySelector(".request-ride");
  const quote=footer.querySelector(".custom-quote");
  const note=footer.querySelector(".request-note");
  const store=footer.querySelector(".request-store");
  const android=/Android/i.test(navigator.userAgent);
  store.href=android?"/download":RIDER_APP_STORE;
  store.textContent=android?"App availability":"App Store";
  let selected=null;
  let manualQuote=false;
  let cancelLaunch=()=>{};

  function setManualQuote(required){
    cancelLaunch();
    manualQuote=required;
    quote.hidden=!required;
    button.hidden=required;
    store.hidden=required;
    if(required)note.textContent="Long-distance trips require a custom quote.";
  }

  function reset(){
    setManualQuote(false);
    selected=null;
    const checked=picker.querySelector('input[name="ride-option"]:checked');
    if(checked)checked.checked=false;
    button.disabled=true;
    button.textContent="Request a ride";
    note.textContent="Select a ride to continue.";
  }

  picker.addEventListener("change",event=>{
    const input=event.target;
    if(!input.matches?.('input[name="ride-option"]:checked'))return;
    const option=ALL_OPTIONS.get(input.value);
    if(!option)return;
    cancelLaunch();
    selected=option;
    if(manualQuote){
      note.textContent=option.name+" selected. A custom quote is required.";
      return;
    }
    button.disabled=false;
    button.textContent="Request "+option.name;
    note.textContent=option.delivery ? "Check delivery pricing and availability in Rider."
      : input.dataset.quoteStatus!=="quoted" ? "Check pricing and availability in Rider."
      : "Book in the Rider app. Final fare and vehicle may vary.";
  });

  button.addEventListener("click",()=>{
    if(manualQuote||!selected||button.disabled||!host.isConnected)return;
    const appTrip=getDraft();
    if(!appTrip){
      reset();
      note.textContent="This trip expired. Edit your trip to check prices again.";
      return;
    }
    cancelLaunch();
    cancelLaunch=openRiderApp(window,document,navigator);
  });
  return {reset,setManualQuote,dispose:()=>cancelLaunch()};
}

class AkiGoRideOptions extends HTMLElement{
  connectedCallback(){
    if(this.shadowRoot) return;
    const host=this;
    const root=this.attachShadow({mode:"open"});
    const css=make("link");
    css.rel="stylesheet";
    css.href="/ride-planner/ride-options.css?v=all18-inline";
    const mapCss=make("link");
    mapCss.rel="stylesheet";
    mapCss.href="/ride-planner/ride-options-map.css?v=9";
    // akigo-ride-light-theme-v1: presentation only.
    const lightCss=document.createElement("link");
    lightCss.rel="stylesheet";
    lightCss.href="/ride-planner/ride-options-light.css?v=2";
    root.append(css,mapCss,lightCss);
    if(!document.head.querySelector("link[data-akigo-ride-light-shell]")){
      const lightShell=document.createElement("link");
      lightShell.rel="stylesheet";
      lightShell.href="/ride-planner/ride-options-light-shell.css?v=3-original-header";
      lightShell.setAttribute("data-akigo-ride-light-shell","");
      document.head.append(lightShell);
    }
    const body=make("section","options");
    body.setAttribute("aria-labelledby","options-heading");
    body.innerHTML=`
      <div class="layout route-layout">
        <header class="ride-heading">
          <div class="title-row">
            <h1 id="options-heading">Ride options</h1>
            <button class="view-catalog" type="button" hidden>View all 18 options</button>
          </div>
          <a class="route-edit plan-trip" href="/#ride-planner" hidden>Plan a trip</a>
        </header>
        <aside class="trip" aria-label="Route map panel" hidden>
          <div class="map" aria-label="Driving route map" role="region" hidden></div>
          <p class="map-status" role="status" hidden></p>
        </aside>
        <section class="route-details" aria-labelledby="trip-heading" hidden>
          <div class="route-summary-heading">
            <h2 id="trip-heading">Your route</h2>
            <a class="route-edit" href="/#ride-planner" aria-label="Edit trip: pickup and drop-off">Edit trip</a>
          </div>
          <ol class="stops">
            <li><span aria-hidden="true" class="point"></span><div><span class="stop-label">Pickup</span><strong id="route-from"></strong></div></li>
            <li><span aria-hidden="true" class="point destination"></span><div><span class="stop-label">Drop-off</span><strong id="route-to"></strong></div></li>
          </ol>
          <p class="distance" hidden></p>
        </section>
        <section class="choices" aria-label="Trip estimates and AkiGO options" aria-busy="true">
          <div class="ride-scroll" role="region" aria-label="Ride and delivery options">
            <fieldset class="request-cards">
              <legend class="sr-only">Choose a ride or delivery option</legend>
              <p class="state" role="status">Checking prices…</p>
              <slot name="estimate-verification"></slot>
              <div class="cards" hidden>
                <div class="quote-list"></div>
              </div>
              <button class="retry" type="button" hidden>Try again</button>
              <a class="manual" href="/long-distance-quote#quote-form" hidden>Request a long-distance quote</a>
              <section class="catalog" aria-labelledby="other-rides-heading" hidden>
                <h2 id="other-rides-heading" tabindex="-1">Other ride options</h2>
                <ul class="catalog-list other-rides"></ul>
              </section>
              <section class="catalog delivery-catalog" aria-labelledby="delivery-heading" hidden>
                <div class="catalog-heading">
                  <h2 id="delivery-heading" tabindex="-1">Delivery options</h2>
                  <a class="delivery-link" href="/deliver">Explore AkiGO delivery</a>
                </div>
                <ul class="catalog-list delivery-options"></ul>
              </section>
            </fieldset>
          </div>
          <div class="ride-footer" hidden>
            <button class="rider request-ride" type="button" aria-describedby="rider-fare-note" disabled>Request a ride</button>
            <a class="rider custom-quote" href="/long-distance-quote#quote-form" aria-describedby="rider-fare-note" hidden>Request a long-distance quote</a>
            <p class="fine" id="rider-fare-note">
              <span class="request-note" aria-live="polite">Select a ride to continue.</span>
              <a class="request-store" href="/download">App Store</a>
            </p>
          </div>
        </section>
      </div>
    `;
    const lightMap=body.querySelector(".trip .map");
    if(lightMap){
      const lightTitle=document.createElement("div");
      lightTitle.className="ride-light-map-header";
      lightTitle.innerHTML="<h2>Route preview</h2>";
      const lightLegend=document.createElement("div");
      lightLegend.className="ride-light-map-key";
      lightLegend.innerHTML="<span>Pickup</span><span>Drop-off</span>";
      lightMap.before(lightTitle);
      lightMap.after(lightLegend);
    }
    root.append(body);
    const verificationHolder = make("div");
    verificationHolder.slot = "estimate-verification";
    verificationHolder.hidden = true;
    host.append(verificationHolder);
    const lifetime = new AbortController();
    this.stopEstimate = () => lifetime.abort();
    const q=(s)=>body.querySelector(s);
    const status=q(".state"),choices=q(".choices"),cards=q(".cards");
    const rideList=q(".ride-scroll"),footer=q(".ride-footer");
    this.disposeFarePane=bindFarePane(host,q(".ride-heading"),choices,rideList);
    const retry=q(".retry"),manual=q(".manual"),trip=q(".trip");
    const state=(message)=>{
      status.hidden=!message;
      status.textContent=message;
    };
    const catalog=q(".catalog"), delivery=q(".delivery-catalog"), viewCatalog=q(".view-catalog");
    viewCatalog.addEventListener("click",()=>{
      const target=catalog.hidden ? q("#delivery-heading") : q("#other-rides-heading");
      if(target) revealFareSection(rideList,target);
    });
    function catalogCard(item,estimate,selectable){
      const card=make("li",estimate?"ride-card":"catalog-card");
      const car=make("img","car");
      car.src=vehicle(item.image);
      car.alt="";
      car.width=260;
      car.height=130;
      car.loading="lazy";
      const info=make("div","car-detail");
      const status=item.delivery ? "Delivery only" : "No estimate for this trip";
      info.append(make("h3","",item.name),make("p","seats",status));
      card.append(car,info);
      let price=null;
      if(estimate){
        price=make("div","price");
        price.append(make("strong","",money.format(estimate.amountMinor/100)),make("span","","Estimate only"));
        card.append(price);
      }
      if(selectable)addOptionPicker(card,item,info,price,estimate?"preview":"missing");
      return card;
    }
    function renderCatalog(rides=[],deliveryQuotes=[],selectable=false){
      const deliveryById=new Map(deliveryQuotes.map(row=>[row.id,row]));
      const remaining=remainingPassengers(rides);
      q("#other-rides-heading").textContent=rides.length?"Other ride options":"AkiGO ride options";
      q(".other-rides").replaceChildren(...remaining.map(item=>catalogCard(item,null,selectable)));
      q(".delivery-options").replaceChildren(...DELIVERY.map(item=>catalogCard(item,deliveryById.get(item.id),selectable)));
      catalog.hidden=remaining.length===0;
      delivery.hidden=false;
      viewCatalog.hidden=false;
    }
    function showAppFallback(){
      const selectable=Boolean(getDraft());
      renderCatalog([],[],selectable);
      footer.hidden=!selectable;
    }
    const request=mountRideRequest(host,rideList,footer);
    this.disposeRideRequest=request.dispose;
    const initial=getDraft();
    if(!initial){
      q(".plan-trip").hidden=false;
      state("Enter a pickup and drop-off to see ride options.");
      renderCatalog();
      choices.setAttribute("aria-busy","false");
      return;
    }
    q("#route-from").textContent=initial.pickup;
    q("#route-to").textContent=initial.dropoff;
    q(".route-details").hidden=false;
    let busy=false, mapGeneration=0, removeMap=()=>{};
    this.disposeRouteMap=()=>{mapGeneration++;removeMap();};
    async function showMap(encoded){
      const mapBox=q(".map"),mapStatus=q(".map-status");
      const browserKey=host.getAttribute("browser-maps-key")||"";
      const points=routePath(encoded);
      trip.hidden=false;
      mapStatus.hidden=false;
      if(!browserKey){
        mapStatus.textContent="Map preview isn’t configured on this local site.";
        return;
      }
      if(points.length<2){
        mapStatus.textContent="Map preview unavailable for this route.";
        return;
      }
      const turn=++mapGeneration;
      mapStatus.textContent="Loading route map…";
      const overlays=[];
      const viewport=window.visualViewport;
      const wide=window.matchMedia("(min-width: 980px) and (min-height: 540px)");
      let frame=0, fitFrame=0;
      const syncSize=()=>{
        if(!host.isConnected||turn!==mapGeneration)return;
        if(!wide.matches){
          mapBox.style.removeProperty("--route-visible-height");
          return;
        }
        const stickyTop=parseFloat(window.getComputedStyle(trip).top)||0;
        const top=Math.max(stickyTop,mapBox.getBoundingClientRect().top,0);
        const bottom=viewport?viewport.height+viewport.offsetTop:window.innerHeight;
        const height=Math.max(225,Math.floor(bottom-top-18));
        mapBox.style.setProperty("--route-visible-height",height+"px");
      };
      const scheduleSize=()=>{
        if(frame)return;
        frame=requestAnimationFrame(()=>{frame=0;syncSize();});
      };
      function clearOverlays(){
        window.removeEventListener("scroll",scheduleSize);
        window.removeEventListener("resize",scheduleSize);
        viewport?.removeEventListener("resize",scheduleSize);
        viewport?.removeEventListener("scroll",scheduleSize);
        if(frame)cancelAnimationFrame(frame);
        if(fitFrame)cancelAnimationFrame(fitFrame);
        for(const overlay of overlays) overlay.setMap(null);
        mapBox.style.removeProperty("--route-visible-height");
        mapBox.replaceChildren();
      }
      try{
        const maps=await loadMapLibrary(browserKey);
        if(!host.isConnected||turn!==mapGeneration)return;
        mapBox.hidden=false;
        syncSize();
        const map=new maps.Map(mapBox,{
          center:points[0],zoom:12,maxZoom:17,mapTypeControl:false,streetViewControl:false,
          fullscreenControl:false,clickableIcons:false,gestureHandling:"cooperative",zoomControl:true,
          ...(maps.ColorScheme?.LIGHT ? {colorScheme:maps.ColorScheme.LIGHT} : {}),
        });
        overlays.push(new maps.Polyline({
          path:points,map,clickable:false,strokeColor:"#ffffff",strokeWeight:10,strokeOpacity:0.92,zIndex:1,
        }));
        const endpoint=(offset,fillColor)=>({
          offset,
          icon:{
            path:maps.SymbolPath?.CIRCLE??"M 0,-1 A 1,1 0 1,1 0,1 A 1,1 0 1,1 0,-1 Z",
            scale:6,fillColor,fillOpacity:1,strokeColor:"#255936",strokeWeight:2,strokeOpacity:1,
          },
        });
        overlays.push(new maps.Polyline({
          path:points,map,clickable:false,strokeColor:"#255936",strokeWeight:4,strokeOpacity:1,zIndex:2,
          icons:[endpoint("0%","#ffffff"),endpoint("100%","#a2ed1f")],
        }));
        const bounds=new maps.LatLngBounds();
        for(const point of points)bounds.extend(point);
        removeMap=clearOverlays;
        window.addEventListener("scroll",scheduleSize,{passive:true});
        window.addEventListener("resize",scheduleSize,{passive:true});
        viewport?.addEventListener("resize",scheduleSize,{passive:true});
        viewport?.addEventListener("scroll",scheduleSize,{passive:true});
        map.fitBounds(bounds,44);
        fitFrame=requestAnimationFrame(()=>{
          fitFrame=0;
          if(host.isConnected&&turn===mapGeneration){
            syncSize();
            map.fitBounds(bounds,44);
          }
        });
        mapStatus.hidden=true;
      }catch{
        if(!host.isConnected||turn!==mapGeneration)return;
        clearOverlays();
        mapBox.hidden=true;
        mapStatus.textContent="Map unavailable. Your pickup and drop-off are shown above.";
      }
    }
    function renderRides(rides,selectable){
      q(".quote-list").replaceChildren(...rides.map(ride=>{
        const item=PASSENGERS.get(ride.id);
        const card=make("article","ride-card");
        const car=make("img","car");
        car.src=vehicle(item.image);
        car.alt="";
        car.width=260;
        car.height=130;
        const detail=make("div","car-detail");
        detail.append(make("h3","",item.name));
        if(Number.isSafeInteger(ride.seats)&&ride.seats>0&&ride.seats<=20) {
          detail.append(make("p","seats",ride.seats+" passenger"+(ride.seats===1?"":"s")));
        }
        const fare=make("div","price");
        fare.append(make("strong","",money.format(ride.amountMinor/100)),make("span","",ride.estimateOnly===true?"Estimate only":"Est. total"));
        card.append(car,detail,fare);
        if(selectable)addOptionPicker(card,item,detail,fare,ride.estimateOnly===true?"preview":"quoted");
        return card;
      }));
    }
    function showRouteSummary(payload){
      const stats=[];
      if(Number.isFinite(payload.distanceMiles)&&payload.distanceMiles>0&&payload.distanceMiles<=10000) {
        stats.push(payload.distanceMiles.toLocaleString("en-US",{maximumFractionDigits:1})+" mi");
      }
      if(Number.isInteger(payload.durationMinutes)&&payload.durationMinutes>0&&payload.durationMinutes<=10000) {
        stats.push(payload.durationMinutes+" min drive");
      }
      q(".distance").textContent=stats.join(" · ");
      q(".distance").hidden=stats.length===0;
      if(stats.length)void showMap(payload.encodedPolyline);
    }
    async function load(){
      if(busy) return;
      const draft=getDraft();
      if(!draft){
        state("This trip expired. Edit your trip to check again.");
        request.reset();
        cards.hidden=true;
        renderRides([],false);
        footer.hidden=true;
        renderCatalog();
        retry.hidden=true;
        choices.setAttribute("aria-busy","false");
        return;
      }
      busy=true;
      choices.setAttribute("aria-busy","true");
      state("Checking prices…");
      retry.hidden=true;
      manual.hidden=true;
      cards.hidden=true;
      request.reset();
      renderRides([],false);
      footer.hidden=true;
      renderCatalog();
      q(".distance").hidden=true;
      mapGeneration++;
      removeMap();
      trip.hidden=true;
      q(".map").hidden=true;
      q(".map-status").hidden=true;
      try{
        const response=usesPublicEstimates()
          ? await fetchProtectedEstimate({ draft, holder:verificationHolder, onStatus:state, signal:lifetime.signal })
          : await fetch("/api/ride-estimates",{
          method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify(draft),cache:"no-store",signal:AbortSignal.timeout(16000),
        });
        if(!host.isConnected) return;
        if(response.status===429){
          state("Please wait a moment before checking prices again.");
          showAppFallback();
          retry.hidden=false;
          return;
        }
        const payload=await response.json().catch(()=>null);
        if(!host.isConnected) return;
        if(payload?.kind==="long_distance"){
          state("No planning estimate for this long trip. You can still request a custom quote.");
          showAppFallback();
          request.setManualQuote(true);
          manual.hidden=!footer.hidden;
          showRouteSummary(payload);
          return;
        }
        if(!response.ok||payload?.kind==="unavailable"){
          const reason = payload?.reason;
          state(Object.hasOwn(UNAVAILABLE_COPY,reason) ? UNAVAILABLE_COPY[reason] :
            "Prices are unavailable for this trip right now.");
          retry.hidden=NO_RETRY.has(reason);
          manual.hidden=reason!=="outside_us_estimate_area";
          showAppFallback();
          return;
        }
        const rides=ridesFrom(payload);
        const deliveryQuotes=ridesFrom(payload,true);
        if(!rides.length&&!deliveryQuotes.length) throw Error();
        const selectable=Boolean(getDraft());
        renderRides(rides,selectable);
        renderCatalog(rides,deliveryQuotes,selectable);
        showRouteSummary(payload);
        cards.hidden=rides.length===0;
        footer.hidden=!selectable;
        const longTrip=payload.manualQuoteRequired===true;
        if(longTrip){
          request.setManualQuote(true);
          manual.hidden=!footer.hidden;
        }
        state(longTrip
          ? "Planning estimates only. A custom quote is required for this long trip."
          : payload.estimateScope==="us_planning"
            ? "Planning estimates only. Local fees may vary. Check service availability in Rider."
            : rides.length?"":"Passenger estimates aren’t available for this trip.");
      }catch(error){
        if(!host.isConnected)return;
        state(error?.message === "verification_unavailable"
          ? "The security check couldn’t load or finish. Try again, or check prices in the AkiGO Rider app."
          : "Couldn’t check prices. Please try again.");
        cards.hidden=true;
        request.reset();
        renderRides([],false);
        showAppFallback();
        retry.hidden=false;
      }finally{
        busy=false;
        choices.setAttribute("aria-busy","false");
      }
    }
    retry.addEventListener("click",load);
    void load();
  }

  disconnectedCallback(){
    this.stopEstimate?.();
    this.disposeRideRequest?.();
    this.disposeFarePane?.();
    this.disposeRouteMap?.();
  }
}

if(!customElements.get("akigo-ride-options")) customElements.define("akigo-ride-options",AkiGoRideOptions);
