"use strict";

const GEOCODE = "https://maps.googleapis.com/maps/api/geocode/json";
const ROUTES = "https://routes.googleapis.com/directions/v2:computeRoutes";
const ALLOWED_TYPES = new Set(["street_address","premise","subpremise","establishment",
  "point_of_interest","airport","transit_station","train_station","bus_station",
  "light_rail_station","subway_station","parking"]);
const MASK = ["routes.distanceMeters","routes.duration","routes.legs.distanceMeters",
  "routes.travelAdvisory.tollInfo","routes.polyline.encodedPolyline"].join(",");
const failure = (code="route_unavailable") => Object.assign(new Error("Route information is unavailable."),{code});
function httpFailure(code) {
  return code===401||code===403?"maps_access_denied":code===429?"maps_rate_limited":"route_unavailable";
}
function providerFailure(error) {
  if(["maps_access_denied","maps_rate_limited","address_unverified","route_unavailable"].includes(error?.code)) return error;
  return failure();
}

function point(value) {
  return value && Number.isFinite(value.lat) && Number.isFinite(value.lng) &&
     Math.abs(value.lat) <= 90 && Math.abs(value.lng) <= 180 ?
     { latitude:value.lat, longitude:value.lng } : null;
}

function matchingPlace(payload) {
  if(payload?.status==="REQUEST_DENIED") throw failure("maps_access_denied");
  if(payload?.status==="OVER_QUERY_LIMIT"||payload?.status==="OVER_DAILY_LIMIT") throw failure("maps_rate_limited");
  if (payload?.status !== "OK" || !Array.isArray(payload.results) || payload.results.length !== 1)
    throw failure("address_unverified");
  const item = payload.results[0];
  const components = Array.isArray(item?.address_components) ? item.address_components : [];
  const get = (t, k) => components.find((c) => c.types?.includes(t))?.[k] || "";
  const types = Array.isArray(item?.types) ? item.types.filter((t)=>typeof t==="string") : [];
  const coordinates = point(item?.geometry?.location);
  const stateCode = get("administrative_area_level_1","short_name");
  if (item?.partial_match === true || get("country","short_name") !== "US" ||
      !/^[A-Z]{2}$/.test(stateCode) || !coordinates ||
      typeof item?.place_id !== "string" || !item.place_id ||
      !types.some((type) => ALLOWED_TYPES.has(type)) ||
      !["ROOFTOP","RANGE_INTERPOLATED","GEOMETRIC_CENTER"].includes(item?.geometry?.location_type)) {
    throw failure("address_unverified");
  }
  return {
    placeId:item.place_id, types, coordinates, stateCode, countryCode:"US",
    city:get("locality","long_name") || get("postal_town","long_name"),
    formattedAddress: typeof item.formatted_address === "string" ? item.formatted_address : "",
  };
}
function firstRoute(payload) {
  const r = Array.isArray(payload?.routes) && payload.routes[0];
  const meters = r?.distanceMeters;
  const match = typeof r?.duration === "string" && /^(\d+(?:\.\d{1,9})?)s$/.exec(r.duration);
  const seconds = match ? Number(match[1]) : 0;
  if (!Number.isSafeInteger(meters) || meters <= 0 || !Number.isFinite(seconds) || seconds <= 0) throw failure();
  const rawTolls = r.travelAdvisory?.tollInfo;
  const hasTolls = rawTolls !== null && rawTolls !== undefined;
  const prices = Array.isArray(rawTolls?.estimatedPrice) ? rawTolls.estimatedPrice : [];
  const usd = prices.find((x) => x?.currencyCode === "USD");
  const unitsText = usd?.units === undefined ? "0" : String(usd.units);
  const units = /^\d{1,9}$/.test(unitsText) ? Number(unitsText) : NaN;
  const nanos = usd?.nanos === undefined ? 0 : usd.nanos;
  const tollPriceKnown = hasTolls && Boolean(usd) && Number.isSafeInteger(units) &&
    Number.isInteger(nanos) && nanos >= 0 && nanos < 1000000000;
  const polyline = r.polyline?.encodedPolyline;
  return {
    ...(typeof polyline === "string" && polyline.length <= 30000 &&
        /^[\x3f-\x7e]{4,}$/.test(polyline) ? {encodedPolyline:polyline} : {}),
    distanceMeters:meters,distanceMiles:Number((meters / 1609.344).toFixed(2)),
    durationMinutes:Math.max(1,Math.ceil(seconds/60)),source:"google_routes_v2",
    hasTolls,tollPriceKnown,tollCurrency:tollPriceKnown?"USD":null,
    tollAmount:tollPriceKnown?Math.round((units+nanos/1000000000)*100)/100:0,
  };
}

/** Server only. Call after the request has passed your guest quota and abuse controls. */
function createGoogleTripProvider({googleMapsApiKey,classifyTrip,fetchImpl=globalThis.fetch}) {
  if (typeof googleMapsApiKey !== "string" || !googleMapsApiKey.trim() ||
      typeof classifyTrip !== "function" || typeof fetchImpl !== "function") {
    throw new TypeError("Maps credentials and a server-side coverage classifier are required.");
  }
  const apiKey = googleMapsApiKey.trim();
  async function geocode(address) {
    const search = new URLSearchParams({address,components:"country:US",key:apiKey});
    try {
      const response = await fetchImpl(GEOCODE+"?"+search,{
        method:"GET",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(6500),
      });
      if (!response.ok) throw failure(httpFailure(response.status));
      return matchingPlace(await response.json());
    } catch(error) { throw providerFailure(error); }
  }
  return async ({pickup,dropoff}) => {
    const [from,to] = await Promise.all([geocode(pickup),geocode(dropoff)]);
    if (from.placeId === to.placeId) throw failure();
    let route;
    try {
      const response = await fetchImpl(ROUTES,{
        method:"POST",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(10000),
        headers:{"Content-Type":"application/json","Accept":"application/json",
          "X-Goog-Api-Key":apiKey,"X-Goog-FieldMask":MASK},
        body:JSON.stringify({
          origin:{location:{latLng:from.coordinates}},destination:{location:{latLng:to.coordinates}},
          travelMode:"DRIVE",routingPreference:"TRAFFIC_AWARE",extraComputations:["TOLLS"],
          routeModifiers:{avoidTolls:false,vehicleInfo:{emissionType:"GASOLINE"}},
        }),
      });
      if (!response.ok) throw failure(httpFailure(response.status));
      route = firstRoute(await response.json());
    } catch(error) { throw providerFailure(error); }
    // The classifier uses verified places to resolve official eligibility, airport zone,
    // and the separate manual-quote threshold. It cannot overwrite Maps route facts.
    const policy = await classifyTrip({pickup:from,destination:to,route});
    if (!policy || typeof policy !== "object") throw failure();
    return {
      verifiedUsAddresses:true,pickupLocation:from.coordinates,destinationLocation:to.coordinates,
      route,manualQuoteThresholdMiles:policy.manualQuoteThresholdMiles,
      instantEligible:policy.instantEligible===true,
      eligibleRideTypes:policy.eligibleRideTypes,airport:policy.airport,
    };
  };
}
module.exports = {createGoogleTripProvider};
