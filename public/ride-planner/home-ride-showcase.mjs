const RIDES=Object.freeze([
  ["Basic", "Everyday rides for up to four.", "akigo-car-basic.png"],
  ["Priority", "A pickup option for when time matters.", "akigo-car-basic.png"],
  ["Wait & Save", "For when your pickup time is flexible.", "akigo-car-basic.png"],
  ["Comfort", "More room for a comfortable ride.", "akigo-comfort-cars.png"],
  ["XL", "Extra seats and space for your group.", "akigo-comfort-XL.png"],
  ["XXL", "More room for larger groups.", "akigo-xxl.png"],
  ["Pet", "A ride for you and your pet.", "akigo-car-basic.png"],
  ["Executive", "A premium ride for work or special occasions.", "akigo-black-executive.png"],
  ["Executive SUV", "A premium SUV with extra space.", "akigo-comfort-XL.png"],
  ["Courier", "Delivery only. Send packages locally.", "akigo-delivery-box.png"],
  ["Car Seat", "A ride with a car-seat option.", "akigo-comfort-cars.png"],
  ["Airport Express", "An airport-oriented ride option.", "akigo-comfort-car.png"],
  ["Wheelchair Accessible", "Accessible vehicles where available.", "akigo-wheelchair-accessible.png"],
  ["Pickup Truck", "Delivery only. Extra room for larger items.", "akigo-pickup-truck.png"],
  ["AkiGO Black", "A premium sedan for a refined ride.", "akigo-black.png"],
  ["AkiGO Black SUV", "A premium SUV for your group.", "akigo-black-suv.png"],
  ["AkiGO Black Executive", "Executive-class vehicles where available.", "akigo-black-executive.png"],
  ["AkiGO Black Van", "A premium van for larger groups.", "akigo-black-van.png"],
]);

const assetRoot="/images/ride-vehicles/";
const styleUrl=new URL("./home-ride-showcase.css?v=4",import.meta.url).href;
const tag="akigo-home-ride-showcase";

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

function element(tagName,className,text) {
  const el=document.createElement(tagName);
  if(className)el.className=className;
  if(text!==undefined)el.textContent=text;
  return el;
}

class AkiGoHomeRideShowcase extends HTMLElement {
  connectedCallback() {
    if(this.showcaseEvents)return;
    if(!this.shadowRoot)this.render();
    const root=this.shadowRoot;
    const section=root.querySelector(".ride-showcase");
    const head=root.querySelector(".ride-showcase-head");
    const track=root.querySelector(".ride-track");
    const previous=root.querySelector(".prev");
    const next=root.querySelector(".next");
    const signal=(this.showcaseEvents=new AbortController()).signal;

    const update=()=>{
      const max=Math.max(0,track.scrollWidth-track.clientWidth);
      previous.disabled=track.scrollLeft<=2;
      next.disabled=track.scrollLeft>=max-2;
    };
    const syncRail=()=>{
      if(section.hidden)return;
      // clientWidth excludes the browser scrollbar, so the rail won't add page overflow.
      const width=document.documentElement.clientWidth;
      if(width<=0)return;
      const left=head.getBoundingClientRect().left;
      if(!Number.isFinite(left))return;
      const nextWidth=width+"px";
      const nextOffset=(-left).toFixed(3)+"px";
      if(track.style.getPropertyValue("--ride-rail-width")!==nextWidth)
        track.style.setProperty("--ride-rail-width",nextWidth);
      if(track.style.getPropertyValue("--ride-rail-offset")!==nextOffset)
        track.style.setProperty("--ride-rail-offset",nextOffset);
      update();
    };
    const move=direction=>{
      const children=track.children;
      if(children.length<2)return;
      const first=children[0].getBoundingClientRect();
      const second=children[1].getBoundingClientRect();
      const step=second.left-first.left;
      if(step<=0)return;
      const max=Math.max(0,track.scrollWidth-track.clientWidth);
      const target=direction<0 ? Math.ceil((track.scrollLeft-2)/step)-1
        : Math.floor((track.scrollLeft+2)/step)+1;
      track.scrollTo({left:Math.max(0,Math.min(max,target*step)),
        behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    };
    previous.addEventListener("click",()=>move(-1),{signal});
    next.addEventListener("click",()=>move(1),{signal});
    track.addEventListener("scroll",update,{passive:true,signal});
    track.addEventListener("click",event=>{
      const link=event.target?.closest?.(".ride-open");
      if(!link || event.defaultPrevented || event.button!==0 ||
         event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
         !isAppleMobile(navigator))return;
      event.preventDefault();
      this.cancelRiderLaunch?.();
      this.cancelRiderLaunch=openRiderApp(window,document,navigator);
    },{signal});
    track.addEventListener("keydown",event=>{
      if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
      event.preventDefault();
      move(event.key==="ArrowLeft"?-1:1);
    },{signal});
    window.addEventListener("resize",syncRail,{passive:true,signal});
    root.querySelector("link")?.addEventListener("load",syncRail,{once:true,signal});
    if(typeof ResizeObserver==="function"){
      this.showcaseResize=new ResizeObserver(syncRail);
      this.showcaseResize.observe(section);
      this.showcaseResize.observe(track);
    }
    syncRail();
  }

  disconnectedCallback() {
    this.cancelRiderLaunch?.();
    this.cancelRiderLaunch=undefined;
    this.showcaseEvents?.abort();
    this.showcaseResize?.disconnect();
    this.showcaseEvents=undefined;
    this.showcaseResize=undefined;
  }

  render() {
    const root=this.attachShadow({mode:"open"});
    const link=element("link");
    link.rel="stylesheet";
    link.href=styleUrl;
    const section=element("section","ride-showcase");
    section.hidden=true;
    section.setAttribute("aria-labelledby","ride-showcase-title");
    section.innerHTML=`
      <div class="ride-showcase-head">
        <h2 id="ride-showcase-title">Explore ride types</h2>
        <div class="ride-showcase-actions">
          <a href="/ride" class="all-rides">View all ride types <span aria-hidden="true">↗</span></a>
          <div class="ride-showcase-nav">
            <button class="prev" type="button" aria-label="Previous ride types" aria-controls="home-ride-track" disabled><span aria-hidden="true">←</span></button>
            <button class="next" type="button" aria-label="Next ride types" aria-controls="home-ride-track" disabled><span aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>
      <ul class="ride-track" id="home-ride-track" aria-label="All 18 AkiGO ride and delivery options" tabindex="0"></ul>`;
    const track=section.querySelector(".ride-track");
    for(const [name,description,file] of RIDES){
      const item=element("li","ride-showcase-card");
      const action=element("a","ride-open");
      action.href=/Android/i.test(navigator.userAgent)?"/download":RIDER_APP_STORE;
      action.setAttribute("aria-label",name+": open in AkiGO Rider");
      const frame=element("div","ride-vehicle-frame");
      const image=element("img");
      image.src=assetRoot+file;
      image.alt="";
      image.width=260;
      image.height=130;
      image.loading="lazy";
      image.decoding="async";
      frame.append(image);
      const copy=element("div","ride-showcase-copy");
      copy.append(element("h3",null,name),element("p",null,description),
        element("span","rider-open-label","Open in Rider ↗"));
      action.append(frame,copy);
      item.append(action);
      track.append(item);
    }
    link.addEventListener("load",()=>{section.hidden=false;},{once:true});
    root.append(link,section);
  }
}

export function mountHomeRideShowcase(plannerRoot) {
  if(plannerRoot.querySelector(tag))return;
  if(!customElements.get(tag))customElements.define(tag,AkiGoHomeRideShowcase);
  plannerRoot.append(document.createElement(tag));
}
