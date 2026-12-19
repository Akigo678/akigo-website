"use strict";

const {createWebsiteRideEstimator}=require("./ride-estimates.cjs");
const {createGoogleTripProvider}=require("./google-trip-provider.cjs");
const {createFirestorePriceProvider}=require("./firestore-price-provider.cjs");
const PILOT_CITIES = new Set(["orlando","kissimmee"]);
const US_ESTIMATE_STATES = new Set((
  "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO " +
  "MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY"
).split(" "));
function inUsEstimateArea(place) {
  return place.countryCode==="US" && US_ESTIMATE_STATES.has(place.stateCode);
}
const {OFFERINGS,readPassengerCatalog}=require("./ride-catalog.cjs");
const CITY="400 S Orange Ave, Orlando, FL 32801";
const AIRPORT="1 Jeff Fuqua Blvd, Orlando, FL 32827";
const SAFE=/^[A-Za-z0-9_-]{1,100}$/;
const clean=(value)=>typeof value==="string"?value.trim().replace(/\s+/g," "):"";
const keyName=(value)=>clean(value).replace(/[.,()]/g," ").replace(/\s+/g," ").toLowerCase();
const NO_AIRPORT=Object.freeze({code:"",zoneId:"",direction:"none"});
const unavailable=(reason)=>({kind:"unavailable",reason});
const MAP_CODES=new Set(["maps_access_denied","maps_rate_limited","address_unverified","route_unavailable"]);

function matchesPilotInput(input) {
  if(!input || typeof input!=="object" || Array.isArray(input)||Object.keys(input).length!==2) return false;
  if(typeof input.pickup!=="string" || typeof input.dropoff!=="string") return false;
  return [input.pickup,input.dropoff].every(value=>value.length<=180 &&
     clean(value).length>=4 && !/[\x00-\x1f\x7f]/.test(value)) && keyName(input.pickup)!==keyName(input.dropoff);
}
function canonical(value) {
  const key=keyName(value);
  if(key==="orlando city hall") return CITY;
  if(["mco","orlando international airport","orlando international airport mco"].includes(key)) return AIRPORT;
  return clean(value);
}
function airportClass(place){
  const name=clean(place.formattedAddress);
  if (/\b(?:1|one)\s+jeff fuqua\s+(?:boulevard|blvd)\b|\borlando international airport\b/i.test(name)) return "MCO";
  return place.types?.includes("airport") || /\bairport\b/i.test(name) ? "unknown" : "none";
}
function inPilot(place) {
  return place.countryCode==="US" && place.stateCode==="FL" && PILOT_CITIES.has(keyName(place.city));
}
async function estimateLocalAirportRide({input,db,apiKey,mileagePath,publicNoDistanceCutoff=false,fetchImpl=globalThis.fetch,marketResolver}) {
  if(!matchesPilotInput(input)) return unavailable("invalid_addresses");
  // Only the protected public website route can opt out of distance-based quote review.
  // The older local pilot must still load a valid mileage policy document.
  const noCutoff = publicNoDistanceCutoff === true;
  const [policyCollection,policyDoc,...extra]=String(mileagePath||"").split("/");
  if (!noCutoff && (extra.length || !SAFE.test(policyCollection||"") || !SAFE.test(policyDoc||"") ||
     ["adminSettings","marketPricing","airportDirectory","rideTypes","rides"].includes(policyCollection))) {
    return unavailable("quote_policy_not_loaded");
  }
  let policyRows;
  try{
    const refs = [
      ...(noCutoff ? [] : [db.collection(policyCollection).doc(policyDoc)]),
      db.collection("airportDirectory").doc("MCO"),
      db.collection("marketPricing").doc("US")
    ];
    policyRows=await db.getAll(...refs);
  } catch {return unavailable("pricing_read_failed");}
  const [settings,airport,national] = noCutoff ? [null,...policyRows] : policyRows;
  const mileage=settings?.data();
  const mco=airport?.data();
  if(!noCutoff && (!settings?.exists || !mileage || !Number.isSafeInteger(mileage.minimumMiles) ||
     mileage.minimumMiles<1 || mileage.minimumMiles>5000 ||
     !Number.isSafeInteger(mileage.version) || mileage.version<1)) return unavailable("quote_policy_not_loaded");
  if(!national?.exists || national.data()?.enabled===false) return unavailable("pricing_read_failed");
  let reason="rates_not_available";
  let planningEstimate=false;
  const readTrip=createGoogleTripProvider({googleMapsApiKey:apiKey,fetchImpl,
    classifyTrip({pickup,destination,route}){
      let eligible=inUsEstimateArea(pickup) && inUsEstimateArea(destination);
      planningEstimate=eligible && !(inPilot(pickup) && inPilot(destination));
      if(!eligible) reason="outside_us_estimate_area";
      const first=airportClass(pickup),last=airportClass(destination);
      let airportInfo=NO_AIRPORT;
      if(first!=="none"||last!=="none"){
        if(first==="unknown"||last==="unknown"||!airport?.exists||mco?.code!=="MCO"||mco.active!==true) {
          reason="airport_not_verified";
          eligible=false;
        } else {
          const direction=first==="MCO"&&last==="MCO"?"both": first==="MCO"?"pickup":"dropoff";
          airportInfo={code:"MCO",zoneId:"MCO",direction,verified:true,sameAirport:direction==="both"};
        }
      }
      if(eligible && route.hasTolls && (!route.tollPriceKnown || route.tollCurrency!=="USD")) reason="tolls_not_verified";
      // Like Rider, quote enabled service types independently of the route’s airport fee classification.
      const ids=Object.keys(OFFERINGS);
      return {instantEligible:eligible,eligibleRideTypes:ids,manualQuoteThresholdMiles:noCutoff ? null : mileage.minimumMiles,airport:airportInfo};
    }});
  async function resolveTrip(addresses){
    try {return await readTrip(addresses);}
    catch (error) {
      reason=MAP_CODES.has(error?.code)?error.code:"route_unavailable";
      throw error;
    }
  }
  async function loadPricing(trip){
    try {
      const docs=await readPassengerCatalog(db,trip.ids);
      if (!Object.keys(docs).length) return null;
      const reader=createFirestorePriceProvider({db,googleMapsApiKey:apiKey,rideTypeDocIds:docs,
        ...(typeof marketResolver==="function"?{marketResolver}:{})});
      return await reader(trip);
    } catch(error){reason="pricing_read_failed";throw error;}
  }
  const result=await createWebsiteRideEstimator({resolveTrip,loadPricing,includeLongDistancePreviews:true,allowNoManualQuoteCutoff:noCutoff})({
    pickup:canonical(input.pickup), dropoff:canonical(input.dropoff),
  });
  if(result.kind==="unavailable") return unavailable(reason);
  if(planningEstimate && result.kind==="estimates") {
    return {...result,estimateScope:"us_planning",
      options:result.options.map(option=>({...option,estimateOnly:true}))};
  }
  return result;
}
module.exports={estimateLocalAirportRide,matchesPilotInput};
