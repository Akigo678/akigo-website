const RIDES=Object.freeze([
  ["Basic", "Everyday rides for up to four.", "akigo-car-basic.png"],
  ["Priority", "A pickup option for when time matters.", "akigo-car-basic.png"],
  ["Wait & Save", "For when your pickup time is flexible.", "akigo-car-basic.png"],
  ["Comfort", "More room for a comfortable ride.", "akigo-comfort-cars.png"],
  ["XL", "Extra seats and space for your group.", "akigo-comfort-XL.png"],
  ["XXL", "More room for larger groups.", "akigo-xxl.png"],
  ["Pet", "A ride for you and your pet.", "akigo-car-basic.png"],
  ["Executive", "A premium ride for work or special occasions.", "akigo-black-executive.png"],
  ["Executive SUV", "A premium SUV with extra space.", "akigo-black-suv.png"],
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

const assetRoot="/images/home-ride-types/";
const styleUrl=new URL("./home-ride-showcase.css?v=7",import.meta.url).href;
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

// Decorative vector backdrops. Coordinates are in the card's 400-unit viewBox.
function skyline(theme){
  let seed=778+theme;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const c=[
    ['#29294b','#b75c58','#ffac53','#ffc16c','#492f42','#231e35','#0c101a','#ffe29d'],
    ['#0f1d39','#4a4c9b','#b681b4','#fd9c94','#413557','#201e41','#090b1c','#ffa187'],
    ['#061124','#113358','#296897','#7bbad5','#1c344e','#0f1d30','#060d1b','#95dafa']
  ][theme];
  const [top,mid,low,glow,far,face,ink,lamps]=c;
  let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 172" width="800" height="344">';
  s+='<defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop stop-color="'+top+'"/><stop offset=".43" stop-color="'+mid+'"/><stop offset=".76" stop-color="'+low+'"/><stop offset="1" stop-color="'+glow+'"/></linearGradient>';
  s+='<radialGradient id="light"><stop stop-color="'+glow+'" stop-opacity=".92"/><stop offset="1" stop-color="'+glow+'" stop-opacity="0"/></radialGradient>';
  s+='<linearGradient id="fade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#060708" stop-opacity="0"/><stop offset="1" stop-color="#060708"/></linearGradient>';
  s+='<linearGradient id="glass"><stop stop-color="'+ink+'"/><stop offset="1" stop-color="'+face+'"/></linearGradient>';
  s+='<path id="frond" d="M0 0Q13-14 29 2L25 1L28 3L24 1L23 2L20 0L21 2L17 0L16-2L16 0L14-1L13-3L13-1L10-1L10-3L9-1L6-1L5-2L5-1Z"/>';
  s+='<g id="palm" fill="'+ink+'"><path d="M-5 99Q-9 54 0-2Q-4 56 1 99Z"/>';
  for(let j of [-46,-20,9,34,66,98,135,158,184,216])s+='<use href="#frond" transform="rotate('+j+') scale('+(j>99?'1 -1':'1')+')"/>';
  s+='</g></defs><path fill="url(#sky)" d="M0 0H400V172H0Z"/>';
  const sunX=theme===0?256:theme===1?286:145;
  s+='<ellipse cx="'+sunX+'" cy="102" rx="239" ry="122" fill="url(#light)" opacity="'+(theme===2?'.53':'.91')+'"/>';
  function rect(x,y,w,h,fill,op=1){
    s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" opacity="'+op+'"/>';
  }
  function dot(x,y,r,col,op=1){
    s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" opacity="'+op+'"/>';
  }
  if(theme===0){
    dot(sunX,84,33,'#ffba4a',.18);dot(sunX,84,28,'#fff5ad');
  }
  for(let i=0;i<(theme===0?14:42);i++) dot(Math.round(random()*400),Math.round(random()*85),random()>.84?.85:.45,'#ffffff',.5);
  for(let i=0;i<25;i++){
    let x=Math.round(random()*470)-65,y=15+Math.round(random()*83),w=Math.round(random()*80)+19;
    s+='<path d="M'+x+' '+y+'l'+w+' -1l-'+(w*.29).toFixed(1)+' -1l-'+(w*.27).toFixed(1)+' -2Z" fill="'+(i%2===0?glow:top)+'" opacity="'+(theme===2?.06:.16)+'"/>';
  }
  for(let l=0;l<2;l++){
    let x=-10;
    while(x<400){
      const w=5+Math.floor(random()*14),y=89+Math.floor(random()*37)+l*14;
      rect(x,y,w,160-y,l===0?far:face,l===0?.52:.67);
      if(random()>.5)rect(x+2,y-3,w*.6,3,face,.42);
      x+=w;
    }
  }
  function tower(x,y,w,kind=0){
    const floors=146-y,side=Math.floor(w*.3);
    if(kind===1){
      rect(x+2,y-5,w-4,5,face);rect(x+6,y-10,w-11,5,ink);
      rect(x+w/2,y-18,1,9,ink);dot(x+w/2,y-18,.95,'#ff8e6a');
    }
    if(kind===2){
      s+='<path fill="'+face+'" d="M'+x+' '+y+'l'+w+' -11v11Z"/>';
      s+='<path d="M'+x+' '+y+'l'+w+' -11" fill="none" stroke="'+lamps+'" stroke-width="1"/>';
    }
    rect(x,y,w,floors,'url(#glass)');rect(x,y,side,floors,ink);
    rect(x+w-1,y,1,floors,low,.65);
    if(kind===3||kind===0){rect(x+1,y-3,w-2,3,ink);rect(x,y,w,1.5,lamps,.86)}
    for(let j=y+4;j<143;j+=4){
      if(kind===3||kind===2)rect(x+side,j,w-side-1,1,low,.28);
      if(random()>.67)rect(x+side,j,Math.floor((w-side)*random()),1,lamps,.82);
      for(let i=x+2;i<x+w-1;i+=3){
        if(random()>.65)rect(i,j,1.5,1.35,random()>.42?lamps:'#fff0bc',random()>.59?.92:.4)
      }
    }
  }
  const clusters=[
    [[-5,83,27,0],[18,64,15,1],[37,91,37,3],[73,73,19,0],[97,54,32,1],[128,80,20,2],[156,89,32,3],[188,79,21,0],[283,91,20,1],[304,65,27,3],[330,73,18,0],[360,101,40,2]],
    [[-4,102,30,0],[33,89,17,3],[53,74,29,2],[76,100,22,1],[104,93,17,0],[136,98,18,3],[205,91,29,0],[222,110,21,3],[340,98,26,3],[365,78,21,0],[382,105,27,2]],
    [[-6,49,29,2],[22,81,18,3],[43,24,27,1],[68,66,22,2],[93,91,30,3],[120,63,28,0],[168,81,25,2],[193,55,27,3],[220,82,21,0],[241,33,34,2],[264,60,17,3],[285,83,26,0],[312,59,25,1],[338,38,33,3],[379,64,25,2]]
  ];
  for(const b of clusters[theme])tower(...b);
  if(theme===1){
    s+='<g transform="translate(283 82)"><g fill="none" stroke="#211c3b" stroke-width="3"><circle r="60"/><path d="M-30 68L0 0L27 68M-15 68L0 0L15 68"/></g><g fill="none" stroke="#ffbdaf"><circle r="59" stroke-width="1.35"/><circle r="55" stroke-width=".6"/><circle r="57" stroke-width="1" stroke-dasharray="1 2"/></g>';
    for(let i=0;i<30;i++){
      s+='<g transform="rotate('+(i*12)+')"><path d="M0 0L0 59L11.5 54" stroke="#1f1534" stroke-width=".8" fill="none"/><path d="M0 0L0 59" stroke="#ffb6c7" opacity=".72" stroke-width=".42"/><rect x="-2.9" y="59" width="5.8" height="4.1" rx="1.1" stroke="#ffc3ae" stroke-width=".55" fill="#22172d"/></g>';
    }
    s+='<circle r="5" fill="#201831" stroke="#ffbbbf" stroke-width="2"/></g>';
  }
  for(let x=-6;x<=410;x+=7)dot(x,135-Math.ceil(random()*8),6+Math.floor(random()*7),ink);
  rect(0,132,400,40,ink);
  for(let i=0;i<100;i++)dot(Math.floor(random()*401),129+Math.floor(random()*7),i%7===0?1.15:.6,lamps,.85);
  const palms=[[[19,47,1.12],[62,76,.75],[363,55,.99],[393,24,1.32]],[[9,36,1.2],[47,56,1.03],[85,82,.62],[370,63,1.02],[401,44,1.1]],[]];
  for(const [x,y,z] of palms[theme])s+='<use href="#palm" transform="translate('+x+' '+y+') scale('+z+') rotate('+(x>250?-6:6)+')"/>';
  rect(0,99,400,73,'url(#fade)');
  return s+'</svg>';
}
const icons={
  All:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  Everyday:'<path d="M3 17v-5l2-2 2-5h10l2 5 2 2v5zm1 0v2m16-2v2M5 10h14M6 14h1m10 0h1M2 9h2m16 0h2"/>',
  Groups:'<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1m0-15a3.5 3.5 0 0 1 0 6.5m2 3a5.2 5.2 0 0 1 4 5"/>',
  Premium:'<path d="m3 6 5 5 4-7 4 7 5-5-2 11H5zm3 14h12"/>',
  Specialty:'<path d="M10 4c1.4 6.9 2.1 7.6 9 9-6.9 1.4-7.6 2.1-9 9-1.4-6.9-2.1-7.6-9-9 6.9-1.4 7.6-2.1 9-9Zm9-2v6m-3-3h6"/>',
  Delivery:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5v4"/>',
  next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  prev:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  out:'<path d="M5 19 19 5M6 5h13v13"/>',
};
const svgIcon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(k==='out'?2.35:1.8)+'" stroke-linejoin="round" stroke-linecap="round">'+icons[k]+'</svg>';
const categories=['All','Everyday','Groups','Premium','Specialty','Delivery'];
// Each option retains the same image file, description and Rider destination.
const collections=[
  [0,4,7,3,1,2,11,6,5,10,12,8,14,15,16,17,9,13],
  [0,3,1,2],[4,5,8,17],[7,8,14,15,16,17],[6,12,11,10],[9,13]
];
// Photo width, vertical offset and the skyline mask along the roof of each model.
const layout={
  'car-basic':[103,23,'0 65%,6% 51%,8% 42%,16% 33%,23% 26%,27% 24%,36% 22%,45% 22%,55% 24%,60% 27%,66% 33%,72% 40%,82% 42%,89% 46%,92% 56%,100% 70%'],
  'comfort-XL':[102,24,'0 60%,6% 48%,8% 37%,14% 23%,17% 19%,22% 16%,32% 15%,50% 17%,57% 18%,62% 22%,67% 29%,72% 36%,87% 40%,92% 45%,100% 62%'],
  'black-executive':[90,22,'0 57%,4% 38%,19% 20%,24% 17%,33% 15%,46% 15%,57% 17%,62% 20%,76% 36%,84% 38%,92% 43%,100% 57%'],
  'black':[91,19,'0 58%,4% 42%,21% 22%,27% 20%,40% 20%,52% 22%,56% 24%,72% 40%,89% 46%,100% 61%'],
  'black-suv':[88,24,'0 53%,5% 37%,18% 28%,25% 23%,36% 9%,41% 7%,67% 5%,80% 6%,87% 9%,92% 15%,97% 33%,100% 60%'],
  'black-van':[87,15.5,'0 39%,5% 18%,16% 13%,36% 7%,44% 6%,67% 9%,71% 11%,78% 22%,86% 37%,100% 54%'],
  'xxl':[93,11.5,'0 50%,4% 32%,8% 21%,40% 15%,52% 16%,63% 19%,69% 22%,75% 31%,85% 46%,94% 56%,100% 65%'],
  'comfort-cars':[100,20,'0 67%,11% 46%,18% 39%,26% 35%,41% 20%,48% 18%,61% 17%,73% 19%,80% 24%,89% 36%,100% 65%'],
  'comfort-car':[99,7,'0 54%,9% 40%,24% 28%,38% 26%,53% 28%,60% 32%,72% 43%,89% 51%,100% 64%'],
  'pickup-truck':[89,12,'0 41%,4% 33%,16% 32%,21% 20%,27% 16%,40% 15%,56% 17%,62% 19%,72% 29%,92% 35%,100% 59%'],
  'wheelchair-accessible':[90,10,'0 51%,5% 23%,9% 21%,33% 15%,50% 17%,66% 21%,74% 27%,84% 37%,97% 44%,100% 59%'],
  'delivery-box':[54,11,'0 57%,16% 23%,51% 13%,85% 22%,87% 36%,100% 65%']
};
class AkiGoHomeRideShowcase extends HTMLElement {
  connectedCallback(){
    if(this.events)return;
    this.events=new AbortController();
    const signal=this.events.signal;
    if(!this.shadowRoot)this.render();
    const root=this.shadowRoot;
    const $=query=>root.querySelector(query);
    const track=$('.ride-track'),prev=$('.prev'),next=$('.next'),footer=$('.ride-footer');
    const filterBar=$('.ride-filters'),announce=$('.sr-only');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const metrics=()=>{
      const step=track.children[1]?.getBoundingClientRect().left-track.children[0]?.getBoundingClientRect().left || track.clientWidth;
      const count=track.children.length;
      const visible=Number(track.style.getPropertyValue('--n'))||1;
      const max=Math.max(0,track.scrollWidth-track.clientWidth);
      const end=track.scrollLeft>=max-2;
      const start=end?count-visible:Math.min(count-visible,Math.max(0,Math.round(track.scrollLeft/step)));
      return {step,count,visible,max,start,end};
    };
    const update=()=>{
      if(!track.clientWidth)return;
      const {count,visible,max,start,end}=metrics();
      footer.hidden=max<=2;
      prev.disabled=track.scrollLeft<=2;
      next.disabled=end;
      $('.page-count b').textContent=visible===1?String(start+1):(start+1)+'–'+Math.min(start+visible,count);
      $('.page-count span').textContent=count;
      const progress=$('.rail i');
      progress.style.width=(100*visible/count)+'%';
      progress.style.transform='translateX('+(max>0?Math.min(1,Math.max(0,track.scrollLeft/max))*(count-visible)*100/visible:0)+'%)';
    };
    const sizeTrack=()=>{
      // clientWidth excludes the vertical scrollbar. Keep short filters at a readable size.
      const width=document.documentElement.clientWidth;
      if(!width)return;
      const count=track.children.length;
      const visible=Math.min(count,Math.max(1,Math.round((width+20)/400)));
      const span=visible<count?width:Math.min(width,visible*560+(visible-1)*20);
      track.style.setProperty('--track-width',span+'px');
      track.style.setProperty('--n',String(visible));
      update();
    };
    const move=(dir)=>{
      const {step,start,max,visible}=metrics();
      track.scrollTo({left:Math.min(max,Math.max(0,(start+dir*visible)*step)),behavior:reduced.matches?'instant':'smooth'});
    };
    prev.addEventListener('click',()=>move(-1),{signal});
    next.addEventListener('click',()=>move(1),{signal});
    filterBar.addEventListener('click',event=>{
      const b=event.target.closest('.filter');
      if(!b||b.classList.contains('active'))return;
      const index=Number(b.dataset.index);
      for(const button of filterBar.children){
        button.classList.toggle('active',button===b);
        button.setAttribute('aria-pressed',String(button===b));
      }
      this.fill(collections[index]);
      sizeTrack();
      track.scrollLeft=0;
      update();
      announce.textContent=categories[index]+', '+collections[index].length+' options.';
    },{signal});
    track.addEventListener('scroll',update,{signal,passive:true});
    // Leave touch and trackpad scrolling native. Mouse users can also drag the cards.
    let drag=null,swallowClick=false;
    track.addEventListener('pointerdown',e=>{
      swallowClick=false;
      if(e.pointerType!=='mouse'||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||footer.hidden)return;
      drag={id:e.pointerId,x:e.clientX,left:track.scrollLeft};
    },{signal});
    track.addEventListener('dragstart',e=>e.preventDefault(),{signal});
    track.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id||!(e.buttons&1))return;
      const delta=drag.x-e.clientX;
      if(!swallowClick){
        if(Math.abs(delta)<6)return;
        track.setPointerCapture(e.pointerId);
        track.classList.add('is-dragging');
        swallowClick=true;
      }
      track.scrollLeft=drag.left+delta;
    },{signal});
    const finishDrag=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const {left}=drag;
      drag=null;
      if(!swallowClick)return;
      const {step,max}=metrics();
      const delta=track.scrollLeft-left;
      const jump=Math.sign(delta)*Math.floor(Math.abs(delta)/step+.8);
      const target=(Math.round(left/step)+jump)*step;
      track.classList.remove('is-dragging');
      track.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:reduced.matches?'instant':'smooth'});
    };
    for(const name of ['pointerup','pointercancel','lostpointercapture']){
      window.addEventListener(name,finishDrag,{signal});
    }
    track.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
      e.preventDefault();
      const items=[...track.querySelectorAll('a')];
      let index=items.indexOf(e.target);
      if(index===-1)index=metrics().start;
      index=e.key==='Home'?0:e.key==='End'?items.length-1:index+(e.key==='ArrowRight'?1:-1);
      const target=items[Math.min(items.length-1,Math.max(index,0))];
      target.focus({preventScroll:true});
      const {step}=metrics();
      track.scrollTo({left:items.indexOf(target)*step,behavior:reduced.matches?'instant':'smooth'});
    },{signal});
    track.addEventListener('click',event=>{
      if(swallowClick&&event.detail){event.preventDefault();return;}
      const link=event.target?.closest?.('.ride-open');
      if(!link || event.defaultPrevented || event.button!==0 ||event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !isAppleMobile(navigator))return;
      event.preventDefault();
      this.cancelRiderLaunch?.();
      this.cancelRiderLaunch=openRiderApp(window,document,navigator);
    },{signal});
    if(typeof ResizeObserver==='function'){
      this.observer=new ResizeObserver(sizeTrack);
      this.observer.observe(document.documentElement);
      this.observer.observe(this);
    }
    window.addEventListener('resize',sizeTrack,{signal});
    root.querySelector('link')?.addEventListener('load',sizeTrack,{signal,once:true});
    sizeTrack();
  }
  disconnectedCallback(){
    this.events?.abort();
    this.events=null;
    this.observer?.disconnect();
    this.cancelRiderLaunch?.();
    this.cancelRiderLaunch=undefined;
  }
  fill(indices){
    const track=this.shadowRoot.querySelector('.ride-track');
    track.setAttribute('aria-label',indices.length+' AkiGO options');
    const fragment=document.createDocumentFragment();
    indices.forEach((index,i)=>{
      const [name,description,file]=RIDES[index];
      const item=element('li','ride-showcase-card');
      const action=element('a','ride-open');
      action.href=/Android/i.test(navigator.userAgent)?'/download':RIDER_APP_STORE;
      const frame=element('div','ride-vehicle-frame');
      frame.setAttribute('aria-hidden','true');
      const vehicle=element('div','ride-vehicle');
      const model=file.slice(6,-4);
      vehicle.dataset.model=model;
      const [width,y,roof]=layout[model];
      vehicle.style.setProperty('--w',width+'%');
      vehicle.style.setProperty('--y',y+'%');
      vehicle.style.setProperty('--roof',roof);
      const sky=element('img','ride-sky');
      sky.alt='';
      sky.src=this.skies[i%3];
      const img=element('img');
      img.alt='';
      img.draggable=false;
      img.src=assetRoot+'akigo-'+model+'.webp';
      img.decoding='async';
      if(i>2)img.loading='lazy';
      vehicle.append(img);
      frame.append(sky,vehicle);
      const copy=element('div','ride-showcase-copy');
      const cta=element('span','rider-open-label','Open in Rider');
      cta.insertAdjacentHTML('beforeend',svgIcon('out'));
      copy.append(element('h3',null,name),element('p',null,name==='Executive'?'For work trips and special occasions.':description),cta);
      action.append(frame,copy);item.append(action);fragment.append(item);
    });
    track.replaceChildren(fragment);
  }
  render(){
    const root=this.attachShadow({mode:'open'});
    this.skies=[0,1,2].map(i=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(skyline(i)));
    const style=element('link');style.rel='stylesheet';style.href=styleUrl;
    const s=element('section','ride-showcase');
    s.hidden=true;
    s.setAttribute('aria-labelledby','ride-showcase-title');
    s.innerHTML='<div class="ride-showcase-head"><h2 id="ride-showcase-title">Explore <span>ride types</span></h2>'+
      '<a class="all-rides" href="/ride">View all ride types '+svgIcon('out')+'</a></div>'+
      '<div class="ride-filters" role="group" aria-label="Filter ride and delivery options"></div>'+
      '<ul class="ride-track" id="home-ride-track" tabindex="0"></ul>'+
      '<div class="ride-footer"><div class="rail" aria-hidden="true"><i></i></div>'+
      '<div class="page-count" aria-hidden="true"><b></b> / <span></span></div>'+
      '<div class="ride-showcase-nav"><button type="button" class="prev" aria-controls="home-ride-track" aria-label="Previous ride types" disabled>'+svgIcon('prev')+'</button>'+
      '<button type="button" class="next" aria-controls="home-ride-track" aria-label="Next ride types">'+svgIcon('next')+'</button></div></div>'+
      '<p class="sr-only" role="status"></p>';
    const bar=s.querySelector('.ride-filters');
    categories.forEach((name,index)=>{
      const b=element('button','filter'+(index===0?' active':''));
      b.type='button';b.dataset.index=index;
      b.setAttribute('aria-pressed',String(!index));
      b.setAttribute('aria-controls','home-ride-track');
      b.innerHTML=svgIcon(name)+name;
      bar.append(b);
    });
    style.addEventListener('load',()=>s.hidden=false,{once:true});
    root.append(style,s);
    this.fill(collections[0]);
  }
}
export function mountHomeRideShowcase(plannerRoot) {
  if(plannerRoot.querySelector(tag))return;
  if(!customElements.get(tag))customElements.define(tag,AkiGoHomeRideShowcase);
  plannerRoot.append(document.createElement(tag));
}
