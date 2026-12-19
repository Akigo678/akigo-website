"use strict";

const {resolveMarketPolicy} = require("./vendor/lib/authoritativePricing.js");
const { OFFERINGS, canEstimateCatalogOption } = require("./ride-catalog.cjs");
const IDS = Object.keys(OFFERINGS);
const SAFE_ID = /^[A-Za-z0-9_-]{1,90}$/;

function readOnlyMarketDb(db) {
  return Object.freeze({collection(name){
    if (name !== "marketPricing") throw new Error("Unsupported pricing read");
    const coll = db.collection("marketPricing");
    return {
      doc(id) {
        if (!SAFE_ID.test(id)) throw new Error("Invalid market pricing document");
        return {get:()=>coll.doc(id).get()};
      },
      where(field,op,value) {
        if (field!=="stateCode" || op!=="==" || !/^[A-Z]{2}$/.test(value)) {
          throw new Error("Unsupported pricing search");
        }
        return {get:()=>coll.where(field,op,value).get()};
      },
    };
  }});
}

/** The verified Firestore instance and product mapping must come from private server configuration. */
function createFirestorePriceProvider({db,googleMapsApiKey,rideTypeDocIds,marketResolver=resolveMarketPolicy}) {
  if (!db || typeof db.collection!=="function" || typeof db.getAll!=="function" ||
      typeof googleMapsApiKey!=="string" || !googleMapsApiKey.trim() || !rideTypeDocIds ||
      typeof marketResolver!=="function") throw new TypeError("Pricing providers must be configured.");
  const docs = Object.freeze(Object.fromEntries(Object.entries(rideTypeDocIds).filter(([id])=>IDS.includes(id))));
  const configured = Object.values(docs).filter((id)=>id!==undefined);
  if (!configured.length || configured.some((id)=>typeof id!=="string" || !SAFE_ID.test(id)) ||
      new Set(configured).size!==configured.length) throw new TypeError("Set an explicit eligible ride-type document mapping.");
  const marketDb = readOnlyMarketDb(db);
  return async ({pickupLocation,destinationLocation,zoneId,ids}) => {
    if (!Array.isArray(ids) || ids.some((id)=>!IDS.includes(id))) throw new Error("Unsupported ride type");
    const desired = Object.keys(docs).filter((id)=>ids.includes(id));
    const config = db.collection("adminSettings").doc("pricing");
    const productRefs = desired.map((id)=>db.collection("rideTypes").doc(docs[id]));
    const [marketPolicy,[settings,...products]] = await Promise.all([
      marketResolver({db:marketDb,googleMapsApiKey,pickupLocation,destinationLocation,zoneId}),
      db.getAll(config,...productRefs),
    ]);
    if (!settings || settings.id!=="pricing") throw new Error("Legacy pricing read did not identify the expected document.");
    // Match the serving Rider handler: this legacy document is optional.
    // Read failures still reject; a missing document supplies no legacy overrides.
    const legacyPricing=settings.exists ? settings.data() || {} : {};
    const rideTypes = {};
    for (const [index,id] of desired.entries()) {
      const snap = products[index];
      if (!snap?.exists || snap.id!==docs[id]) continue;
      const data = snap.data();
      if (!canEstimateCatalogOption(id,data)) continue;
      rideTypes[id]={...data,id};
    }
    return {marketPolicy,legacyPricing,rideTypes,availableIds:Object.keys(rideTypes)};
  };
}
module.exports = {createFirestorePriceProvider};
