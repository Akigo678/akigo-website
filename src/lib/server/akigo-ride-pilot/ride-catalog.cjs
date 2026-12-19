"use strict";

// Passenger products with their own supported keys in the reviewed Rider fare engine.
const OFFERINGS = Object.freeze(Object.fromEntries([
  ["basic", "AkiGO Basic", 4], ["priority", "Priority", 4], ["waitSave", "Wait & Save", 4],
  ["comfort", "AkiGO Comfort", 4], ["xl", "AkiGO XL", 6], ["xxl", "AkiGO XXL", 10],
  ["pet", "Pet", 4], ["executive", "Executive", 4], ["executiveSUV", "Executive SUV", 6],
  ["carSeat", "Car Seat", 4], ["airportExpress", "Airport Express", 4],
  ["wheelchairAccessible", "Wheelchair Accessible", 4],
  ["black", "AkiGO Black", 4], ["blackSUV", "AkiGO Black SUV", 6],
  ["blackExecutive", "AkiGO Black Executive", 4], ["blackVan", "AkiGO Black Van", null],
  ["courier", "Courier", null], ["pickupTruck", "Pickup Truck", null],
].map(([id,name,seats])=>[id,Object.freeze({id,name,seats})])));
const normalized = (id)=>id.toLowerCase().replace(/[_-]/g,"");
const names = new Map(Object.keys(OFFERINGS).map(id=>[normalized(id),id]));
names.set("waitandsave","waitSave");
const SAFE_ID = /^[A-Za-z0-9_-]{1,90}$/;
const HIDDEN = new Set(["disabled","inactive","archived","deleted","draft","test"]);
const STATUS_FIELDS = ["enabled","active","isEnabled","isActive","archived","deleted",
  "status","isDeliveryOnly","deliveryOnly","testOnly","scheduledOnly"];

// Rider Ride Options maps the product ID to a pricing key separately.
// Retain the pickupTruck catalog document; only its pricing key is XL.
const DELIVERY_PRICING_KEYS = new Map([["courier","courier"],["pickupTruck","xl"]]);
const isDeliveryEstimatePreview = id=>DELIVERY_PRICING_KEYS.has(id);
const riderPricingKey = id=>DELIVERY_PRICING_KEYS.get(id) || id;

const LOCAL_BLACK_PREVIEW_IDS = new Set(["black","blackSUV","blackExecutive","blackVan"]);

function isBlackEstimatePreview(id) {
  return LOCAL_BLACK_PREVIEW_IDS.has(id);
}

function catalogRecordCanBeQuoted(data,allowDelivery=false) {
  return Boolean(data) && data.deleted !== true && data.archived !== true &&
    (allowDelivery || (data.isDeliveryOnly !== true && data.deliveryOnly !== true)) && data.testOnly !== true &&
    data.scheduledOnly !== true && !HIDDEN.has(String(data.status??"").trim().toLowerCase());
}

function passengerOptionEnabled(data) {
  return catalogRecordCanBeQuoted(data) &&
    (data.enabled ?? data.active ?? data.isEnabled ?? false) === true &&
    data.enabled !== false && data.active !== false && data.isActive !== false &&
    data.isEnabled !== false;
}

function canEstimateCatalogOption(id,data) {
  // These four named Black products may receive local previews without booking availability.
  // In particular, blackCar is not an alias for the black catalog entry.
  if (isDeliveryEstimatePreview(id)) return catalogRecordCanBeQuoted(data,true);
  return isBlackEstimatePreview(id) ? catalogRecordCanBeQuoted(data) : passengerOptionEnabled(data);
}
async function readPassengerCatalog(db, ids) {
  const selected = new Set(ids);
  const result = await db.collection("rideTypes").orderBy("sortOrder","asc")
    .limit(101).select(...STATUS_FIELDS).get();
  if (result.docs.length>100) throw new Error("Unexpected ride catalog size");
  const docs = new Map(), ambiguous = new Set();
  for (const doc of result.docs) {
    if (typeof doc.id!=="string" || !SAFE_ID.test(doc.id)) continue;
    const key = names.get(normalized(doc.id));
    if (!selected.has(key) || ambiguous.has(key) || !canEstimateCatalogOption(key,doc.data())) continue;
    if (docs.has(key)) {docs.delete(key);ambiguous.add(key);continue;}
    docs.set(key,doc.id);
  }
  // This endpoint estimates fares only. Live ride-type status gates visibility.
  return Object.fromEntries(docs);
}
module.exports = {OFFERINGS, canEstimateCatalogOption, isBlackEstimatePreview, isDeliveryEstimatePreview, riderPricingKey, readPassengerCatalog};
