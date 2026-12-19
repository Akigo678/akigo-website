"use strict";

const { calculateAuthoritativeRidePricing } = require("./vendor/lib/authoritativePricing.js");

const { OFFERINGS, canEstimateCatalogOption, isBlackEstimatePreview, isDeliveryEstimatePreview, riderPricingKey } = require("./ride-catalog.cjs");
const { BLACK_RIDE_RATES } = require("./vendor/lib/blackRideRates.js");
const DIRECTIONS = new Set(["none","pickup","dropoff","both"]);
const METERS_PER_MILE = 1609.344;
const UNAVAILABLE = Object.freeze({kind:"unavailable"});
const LONG_DISTANCE = Object.freeze({kind:"long_distance"});

function isPlain(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return [Object.prototype,null].includes(Object.getPrototypeOf(value));
}
function address(value) {
  if (typeof value !== "string" || /[\x00-\x1f\x7f]/.test(value)) return "";
  const trimmed = value.trim().replace(/\s+/g," ");
  return trimmed.length >= 4 && trimmed.length <= 180 ? trimmed : "";
}
function validCoordinate(p) {
  return isPlain(p) && Number.isFinite(p.latitude) && Number.isFinite(p.longitude) &&
    Math.abs(p.latitude) <= 90 && Math.abs(p.longitude) <= 180;
}
function supportedMarket(j) {
  return isPlain(j) && j.countryCode === "US" && /^[A-Z]{2}$/.test(j.stateCode ?? "") &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(j.marketId ?? "") && j.resolvedFrom === "coordinates";
}
function validAirport(airport) {
  if (!isPlain(airport) || !DIRECTIONS.has(airport.direction)) return false;
  if (airport.direction === "none") return airport.code === "" && airport.zoneId === "";
  // Dual-airport trips are not supported until a provider can verify matching airport policy.
  return /^[A-Z]{3}$/.test(airport.code ?? "") && typeof airport.zoneId === "string" &&
    /^[\w-]{1,64}$/.test(airport.zoneId) && airport.verified === true &&
    (airport.direction !== "both" || airport.sameAirport === true);
}
function hasRiderRates(document, policy, rideType) {
  const override = policy.mergedPolicy.riderPricing?.[rideType];
  const product = {...document,...(isPlain(document.pricing) ? document.pricing : {})};
  // Use the pinned Rider Black rate card after any market override.
  // Do not quote a Black product if its required rates cannot be verified.
  const black = Object.hasOwn(BLACK_RIDE_RATES,rideType) ? BLACK_RIDE_RATES[rideType] : null;
  return ["baseFare","perMile","perMinute","minimumFare"].every((field) => {
    const cents = black?.[field+"Cents"];
    const standardBlackRate = Number.isSafeInteger(cents) && cents>=0 ? cents/100 : undefined;
    if (black && standardBlackRate===undefined && override?.[field]==null) return false;
    const value = override?.[field] ?? standardBlackRate ?? product[field];
    return typeof value === "number" && Number.isFinite(value) && value >= 0;
  });
}
function amountMinor(total) {
  if (!Number.isFinite(total)) return null;
  const amount = Math.round(total * 100);
  return Number.isSafeInteger(amount) && amount > 0 && amount <= 10000000 ? amount : null;
}

/**
 * Private, server-side processing module, not a public endpoint.
 * These providers must validate official service coverage and resolve route/price data
 * from read-only, trusted sources. Never feed browser-supplied coordinates, flags or rates
 * into the resolvedTrip or pricing dependencies.
 */
function createWebsiteRideEstimator({ resolveTrip, loadPricing, includeLongDistancePreviews=false, allowNoManualQuoteCutoff=false }) {
  if (typeof resolveTrip !== "function" || typeof loadPricing !== "function") {
    throw new TypeError("Two server-side providers are required.");
  }

  return async function estimateRide(input) {
    if (!isPlain(input) || Object.keys(input).length !== 2 ||
        !Object.hasOwn(input,"pickup") || !Object.hasOwn(input,"dropoff")) return UNAVAILABLE;
    const pickup = address(input.pickup);
    const dropoff = address(input.dropoff);
    if (!pickup || !dropoff || pickup.toLowerCase() === dropoff.toLowerCase()) return UNAVAILABLE;
    let fallback = UNAVAILABLE;
    try {
      const trip = await resolveTrip({pickup,dropoff});
      if (!isPlain(trip) || trip.verifiedUsAddresses !== true ||
          !validCoordinate(trip.pickupLocation) || !validCoordinate(trip.destinationLocation) ||
          (trip.pickupLocation.latitude === trip.destinationLocation.latitude &&
           trip.pickupLocation.longitude === trip.destinationLocation.longitude)) return UNAVAILABLE;
      const r = trip.route;
      if (!isPlain(r) || r.source !== "google_routes_v2" ||
          !Number.isSafeInteger(r.distanceMeters) || r.distanceMeters <= 0 || r.distanceMeters > 6500 * METERS_PER_MILE ||
          !Number.isFinite(r.distanceMiles) || r.distanceMiles <= 0 ||
          Number((r.distanceMeters / METERS_PER_MILE).toFixed(2)) !== r.distanceMiles ||
          !Number.isSafeInteger(r.durationMinutes) || r.durationMinutes <= 0 || r.durationMinutes > 10000) {
        return UNAVAILABLE;
      }

      // This is the quote-request threshold from authoritative service policy,
      // not the engine's separate long-trip surcharge threshold.
      const hasNoCutoff = allowNoManualQuoteCutoff === true && trip.manualQuoteThresholdMiles === null;
      if (!hasNoCutoff && (!Number.isFinite(trip.manualQuoteThresholdMiles) ||
          trip.manualQuoteThresholdMiles <= 0 || trip.manualQuoteThresholdMiles > 6500)) return UNAVAILABLE;
      const manualQuoteRequired = !hasNoCutoff &&
        r.distanceMeters >= trip.manualQuoteThresholdMiles * METERS_PER_MILE;
      if (manualQuoteRequired && includeLongDistancePreviews !== true) return LONG_DISTANCE;
      const summary = {distanceMiles:r.distanceMiles,durationMinutes:r.durationMinutes,
        ...(typeof r.encodedPolyline==="string" && r.encodedPolyline.length<=30000 &&
          /^[\x3f-\x7e]{4,}$/.test(r.encodedPolyline) ? {encodedPolyline:r.encodedPolyline} : {})};
      if (manualQuoteRequired) fallback = {...LONG_DISTANCE,...summary};
      if (trip.instantEligible !== true || !validAirport(trip.airport) ||
          typeof r.hasTolls !== "boolean" || !Number.isFinite(r.tollAmount) || r.tollAmount < 0 ||
          (r.hasTolls && (r.tollPriceKnown !== true || r.tollCurrency !== "USD")) ||
          (!r.hasTolls && r.tollAmount !== 0)) return fallback;

      const candidateTypes = Array.isArray(trip.eligibleRideTypes) ? trip.eligibleRideTypes : [];
      const ids = Object.keys(OFFERINGS).filter((id) => candidateTypes.includes(id));
      if (ids.length === 0) return fallback;

      const data = await loadPricing({pickupLocation:trip.pickupLocation,
        destinationLocation:trip.destinationLocation, zoneId:trip.airport.zoneId || null, ids});
      if (!isPlain(data) || !isPlain(data.marketPolicy) || !supportedMarket(data.marketPolicy.jurisdiction) ||
          !isPlain(data.marketPolicy.mergedPolicy) ||
          !Array.isArray(data.marketPolicy.appliedMarketDocuments) ||
          !data.marketPolicy.appliedMarketDocuments.includes("US") ||
          !isPlain(data.legacyPricing) || !isPlain(data.rideTypes)) return fallback;
      if (trip.airport.zoneId &&
          data.marketPolicy.jurisdiction.zoneId.toLowerCase() !== trip.airport.zoneId.toLowerCase()) return fallback;
      const shownIds=Array.isArray(data.availableIds) ? data.availableIds.filter(id=>ids.includes(id)) : ids;
      const options = await Promise.all(shownIds.map(async (id) => {
        try {
          const document = data.rideTypes[id];
          const pricingKey=riderPricingKey(id);
          if (!isPlain(document) || document.id !== id ||
              !canEstimateCatalogOption(id,document) ||
              !hasRiderRates(document,data.marketPolicy,pricingKey)) return null;
          const result = await calculateAuthoritativeRidePricing({
            marketPolicy: data.marketPolicy,
            input: {
              rideTypeKey:pricingKey,
              rideTypeDocument:document,
              legacyPricing:data.legacyPricing,
              pickupLocation:trip.pickupLocation, destinationLocation:trip.destinationLocation,
              zoneId:trip.airport.zoneId || null,
              distanceMiles:r.distanceMiles, durationMinutes:r.durationMinutes, tollAmount:r.tollAmount,
              airport:trip.airport.direction !== "none",
              airportCode:trip.airport.code || null,
              airportDirection:trip.airport.direction,
              pickupDistanceMiles:0, scheduled:false, event:false, weather:false, night:false,
              demandMultiplier:1, couponDiscount:0, incentiveBonus:0,
            },
          });
          const minor = amountMinor(result.customerTotal);
          if (minor === null) return null;
          const deliveryOnly=isDeliveryEstimatePreview(id);
          return {...OFFERINGS[id],amountMinor:minor,
            ...(deliveryOnly?{deliveryOnly:true}:{}),
            ...(manualQuoteRequired||deliveryOnly||isBlackEstimatePreview(id)?{estimateOnly:true}:{})};
        } catch {
          // One misconfigured product must not take down other confirmed offerings.
          return null;
        }
      }));
      const visible = options.filter(Boolean);
      if (!visible.length) return fallback;
      return {kind:"estimates",currency:"USD",...summary,options:visible,
        ...(manualQuoteRequired?{manualQuoteRequired:true,estimateScope:"us_planning"}:{})};
    } catch {
      // Do not surface private route inputs or upstream payloads in public responses.
      return fallback;
    }
  };
}

module.exports = { createWebsiteRideEstimator };
