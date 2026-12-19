"use strict";
/**

 * AkiGO authoritative backend pricing engine.

 *

 * Architecture:

 * Admin policy -> National -> State -> City -> Zone -> one backend calculator

 * -> Rider fare + Driver pay + pricing audit snapshot.

 *

 * This module is intentionally server-only and has no Expo / React Native

 * dependencies. Rider and Driver clients should consume its quote, not recreate

 * production pricing independently.

 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveMarketPolicy = resolveMarketPolicy;
exports.calculateAuthoritativeRidePricing = calculateAuthoritativeRidePricing;
const rideJurisdictions_1 = require("./config/rideJurisdictions");
const blackRideRates_1 = require("./blackRideRates");
const STRIPE_PERCENT = 0.029;
const STRIPE_FIXED_FEE = 0.3;
function cleanText(value) {
    return String(value ?? "").trim();
}
function safeNumber(value, fallback = 0) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
}
function nonNegative(value, fallback = 0) {
    return Math.max(0, safeNumber(value, fallback));
}
function money(value) {
    return Number(Math.max(0, safeNumber(value, 0)).toFixed(2));
}
function signedMoney(value) {
    return Number(safeNumber(value, 0).toFixed(2));
}
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
function percentValue(value, fallback = 0) {
    const raw = safeNumber(value, fallback);
    /*
  
     * Accept either decimal policy values (0.25 = 25%) or Admin UI
  
     * percentage values (25 = 25%). Signed values are supported for
  
     * Manual/Emergency reductions.
  
     */
    return Math.abs(raw) > 3
        ? raw / 100
        : raw;
}
function deepMerge(baseValue, overrideValue) {
    if (!overrideValue ||
        typeof overrideValue !== "object" ||
        Array.isArray(overrideValue)) {
        return overrideValue === undefined
            ? baseValue
            : overrideValue;
    }
    const base = baseValue &&
        typeof baseValue === "object" &&
        !Array.isArray(baseValue)
        ? baseValue
        : {};
    const result = {
        ...base,
    };
    Object.keys(overrideValue).forEach((key) => {
        const next = overrideValue[key];
        if (next &&
            typeof next === "object" &&
            !Array.isArray(next)) {
            result[key] = deepMerge(result[key], next);
        }
        else if (next !== undefined) {
            result[key] = next;
        }
    });
    return result;
}
function slugify(value) {
    return cleanText(value)
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 90);
}
function sanitizeZoneId(value) {
    return cleanText(value)
        .replace(/[^A-Za-z0-9_-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60);
}
function validCoordinate(value) {
    if (!value ||
        typeof value !== "object") {
        return false;
    }
    const latitude = Number(value.latitude);
    const longitude = Number(value.longitude);
    return (Number.isFinite(latitude) &&
        Number.isFinite(longitude) &&
        Math.abs(latitude) <= 90 &&
        Math.abs(longitude) <= 180);
}
function milesBetween(a, b) {
    const earthRadiusMiles = 3958.7613;
    const toRadians = (degrees) => (degrees * Math.PI) / 180;
    const lat1 = toRadians(a.latitude);
    const lat2 = toRadians(b.latitude);
    const deltaLat = toRadians(b.latitude - a.latitude);
    const deltaLng = toRadians(b.longitude - a.longitude);
    const h = Math.sin(deltaLat / 2) ** 2 +
        Math.cos(lat1) *
            Math.cos(lat2) *
            Math.sin(deltaLng / 2) ** 2;
    return (earthRadiusMiles *
        2 *
        Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
}
function pointInsidePolygon(point, polygon) {
    if (polygon.length < 3) {
        return false;
    }
    const x = point.longitude;
    const y = point.latitude;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].longitude;
        const yi = polygon[i].latitude;
        const xj = polygon[j].longitude;
        const yj = polygon[j].latitude;
        const intersects = yi > y !== yj > y &&
            x <
                ((xj - xi) * (y - yi)) /
                    (yj - yi || Number.EPSILON) +
                    xi;
        if (intersects) {
            inside = !inside;
        }
    }
    return inside;
}
function coordinateInsideZone(point, zoneRules) {
    if (!point ||
        !validCoordinate(point)) {
        return false;
    }
    const geofenceType = cleanText(zoneRules.geofenceType).toLowerCase();
    if (geofenceType === "radius") {
        const center = {
            latitude: safeNumber(zoneRules.centerLatitude, Number.NaN),
            longitude: safeNumber(zoneRules.centerLongitude, Number.NaN),
        };
        const radiusMiles = nonNegative(zoneRules.radiusMiles);
        if (!validCoordinate(center) ||
            radiusMiles <= 0) {
            return false;
        }
        return (milesBetween(point, center) <= radiusMiles);
    }
    if (geofenceType === "polygon") {
        const rawPolygon = Array.isArray(zoneRules.polygon)
            ? zoneRules.polygon
            : [];
        const polygon = rawPolygon
            .filter(validCoordinate)
            .map((item) => ({
            latitude: Number(item.latitude),
            longitude: Number(item.longitude),
        }));
        return pointInsidePolygon(point, polygon);
    }
    return false;
}
function zoneMatchesRide(args) {
    const zoneRules = args.zoneRules;
    if (!zoneRules ||
        typeof zoneRules !== "object" ||
        zoneRules.detectionEnabled !== true) {
        return false;
    }
    const rawMode = cleanText(zoneRules.detectionMode ||
        "pickup").toLowerCase();
    const detectionMode = rawMode === "destination" ||
        rawMode === "either"
        ? rawMode
        : "pickup";
    const pickupInside = coordinateInsideZone(args.pickupLocation, zoneRules);
    const destinationInside = coordinateInsideZone(args.destinationLocation ||
        null, zoneRules);
    if (detectionMode === "destination") {
        return destinationInside;
    }
    if (detectionMode === "either") {
        return (pickupInside ||
            destinationInside);
    }
    return pickupInside;
}
async function detectPricingZone(args) {
    if (!args.jurisdiction.stateCode ||
        !args.jurisdiction.marketId) {
        return "";
    }
    const snapshot = await args.db
        .collection("marketPricing")
        .where("stateCode", "==", args.jurisdiction.stateCode)
        .get();
    const candidates = snapshot.docs
        .map((snap) => ({
        id: snap.id,
        ...(snap.data() || {}),
    }))
        .filter((zone) => {
        if (zone.enabled === false) {
            return false;
        }
        if (zone.level !== "zone") {
            return false;
        }
        if (cleanText(zone.marketId) !==
            args.jurisdiction.marketId) {
            return false;
        }
        const zoneId = sanitizeZoneId(zone.zoneId);
        if (!zoneId) {
            return false;
        }
        return zoneMatchesRide({
            zoneRules: zone.zoneRules || {},
            pickupLocation: args.pickupLocation,
            destinationLocation: args.destinationLocation,
        });
    });
    candidates.sort((a, b) => String(a.id).localeCompare(String(b.id)));
    return candidates.length
        ? sanitizeZoneId(candidates[0].zoneId)
        : "";
}
function getBlackDriverDefaults(rideType) {
    const key = String(rideType || "")
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, "");
    const rates = {
        black: {
            basePay: 6.00,
            perMile: 1.85,
            perMinute: 0.28,
            minimumPay: 11.00,
        },
        blacksuv: {
            basePay: 9.00,
            perMile: 2.60,
            perMinute: 0.38,
            minimumPay: 16.00,
        },
        blackexecutive: {
            basePay: 11.00,
            perMile: 3.00,
            perMinute: 0.45,
            minimumPay: 20.00,
        },
        blackvan: {
            basePay: 13.00,
            perMile: 3.35,
            perMinute: 0.52,
            minimumPay: 25.00,
        },
    };
    return rates[key] || null;
}
function getBlackRiderDefaults(rideType) {
    const key = String(rideType || "")
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, "");
    const aliases = {
        black: "black",
        blackcar: "black",
        blacksuv: "blackSUV",
        blackexecutive: "blackExecutive",
        blackvan: "blackVan",
    };
    const resolved = aliases[key];
    if (!resolved)
        return null;
    const rate = blackRideRates_1.BLACK_RIDE_RATES[resolved];
    return {
        baseFare: rate.baseFareCents / 100,
        perMile: rate.perMileCents / 100,
        perMinute: rate.perMinuteCents / 100,
        minimumFare: rate.minimumFareCents / 100,
    };
}
function marketRideTypeKey(rideTypeKey) {
    const key = cleanText(rideTypeKey)
        .toLowerCase()
        .replace(/[\s-]+/g, "_");
    const aliases = {
        wait_and_save: "waitSave",
        wait_save: "waitSave",
        waitsave: "waitSave",
        executive_suv: "executiveSUV",
        executivesuv: "executiveSUV",
        black_suv: "blackSUV",
        blacksuv: "blackSUV",
        black_executive: "blackExecutive",
        blackexecutive: "blackExecutive",
        black_van: "blackVan",
        blackvan: "blackVan",
        car_seat: "carSeat",
        carseat: "carSeat",
        airport_express: "airportExpress",
        airportexpress: "airportExpress",
        wheelchair_accessible: "wheelchairAccessible",
        wheelchairaccessible: "wheelchairAccessible",
    };
    return aliases[key] || key;
}
// Delivery and freight services are deliberately excluded, even if a market
// document accidentally includes one in its eligibility list.
const PASSENGER_LONG_DISTANCE_TYPES = new Set([
    "waitSave", "basic", "priority", "comfort", "pet", "carSeat", "xl", "xxl",
    "executive", "executiveSUV", "black", "blackSUV", "blackExecutive",
    "blackVan", "airportExpress", "wheelchairAccessible",
]);
function resolveLongDistancePricing(policy) {
    const raw = policy?.pricingSettings?.longDistancePricing;
    const settings = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const eligibleRideTypes = Array.isArray(settings.eligibleRideTypes)
        ? settings.eligibleRideTypes.filter((key) => typeof key === "string" && PASSENGER_LONG_DISTANCE_TYPES.has(key))
        : Array.from(PASSENGER_LONG_DISTANCE_TYPES);
    return {
        enabled: settings.enabled === true,
        thresholdMiles: clamp(safeNumber(settings.thresholdMiles, 25), 0, 1000),
        percentage: clamp(safeNumber(settings.percentage, 0.30), 0, 3),
        minimumSurcharge: clamp(safeNumber(settings.minimumSurcharge, 23), 0, 10000),
        eligibleRideTypes,
    };
}
// Configured through Admin > Driver Pay, stored alongside national market pricing.
// Do not activate a new payout policy until an administrator explicitly enables it.
function resolveLongDistanceDriverPay(policy) {
    const raw = policy?.pricingSettings?.longDistanceDriverPay;
    const settings = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const eligibleRideTypes = Array.isArray(settings.eligibleRideTypes)
        ? settings.eligibleRideTypes.filter((key) => typeof key === "string" && PASSENGER_LONG_DISTANCE_TYPES.has(key))
        : Array.from(PASSENGER_LONG_DISTANCE_TYPES);
    return {
        enabled: settings.enabled === true,
        thresholdMiles: clamp(safeNumber(settings.thresholdMiles, 40), 0, 1000),
        fixedBonus: clamp(safeNumber(settings.fixedBonus, 10), 0, 10000),
        extraPerMile: clamp(safeNumber(settings.extraPerMile, 0.25), 0, 100),
        mileageBasis: settings.mileageBasis === "all" ? "all" : "beyond",
        maximumBonus: clamp(safeNumber(settings.maximumBonus, 0), 0, 100000),
        eligibleRideTypes,
    };
}
function firstObject(...values) {
    for (const value of values) {
        if (value &&
            typeof value === "object" &&
            !Array.isArray(value)) {
            return value;
        }
    }
    return {};
}
function readRideTypeProductPricing(rideTypeDocument) {
    return {
        ...rideTypeDocument,
        ...firstObject(rideTypeDocument.pricing, {}),
    };
}
async function reverseGeocodeJurisdiction(googleMapsApiKey, pickup) {
    const fallback = {
        countryCode: "US",
        stateCode: "",
        stateName: "",
        marketId: "",
        marketName: "United States",
        city: "",
        county: "",
        zoneId: "",
        resolvedFrom: "fallback",
    };
    if (!cleanText(googleMapsApiKey)) {
        return fallback;
    }
    const search = new URLSearchParams({
        latlng: `${pickup.latitude},${pickup.longitude}`,
        key: googleMapsApiKey,
    });
    try {
        const response = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?${search.toString()}`);
        const payload = await response.json().catch(() => null);
        if (!response.ok ||
            cleanText(payload?.status) !== "OK") {
            return fallback;
        }
        const result = Array.isArray(payload?.results)
            ? payload.results[0]
            : null;
        const components = Array.isArray(result?.address_components)
            ? result.address_components
            : [];
        const find = (type) => components.find((component) => Array.isArray(component?.types) &&
            component.types.includes(type));
        const country = find("country");
        if (cleanText(country?.short_name)
            .toUpperCase() !== "US") {
            return fallback;
        }
        const state = find("administrative_area_level_1");
        const locality = find("locality") ||
            find("postal_town") ||
            find("administrative_area_level_2");
        const county = find("administrative_area_level_2");
        const stateCode = cleanText(state?.short_name).toUpperCase();
        if (!stateCode) {
            return fallback;
        }
        const stateName = cleanText(state?.long_name);
        const city = cleanText(locality?.long_name);
        const countyName = cleanText(county?.long_name);
        const marketName = city || countyName || stateName;
        return {
            countryCode: "US",
            stateCode,
            stateName,
            marketId: slugify(marketName),
            marketName,
            city,
            county: countyName,
            zoneId: "",
            resolvedFrom: "coordinates",
        };
    }
    catch {
        return fallback;
    }
}
function buildMarketDocumentIds(jurisdiction) {
    const ids = ["US"];
    if (jurisdiction.stateCode) {
        ids.push(`US-${jurisdiction.stateCode}`);
    }
    if (jurisdiction.stateCode &&
        jurisdiction.marketId) {
        ids.push(`US-${jurisdiction.stateCode}-${jurisdiction.marketId}`);
    }
    if (jurisdiction.stateCode &&
        jurisdiction.marketId &&
        jurisdiction.zoneId) {
        ids.push(`US-${jurisdiction.stateCode}-${jurisdiction.marketId}-${jurisdiction.zoneId}`);
    }
    return ids;
}
async function resolveMarketPolicy(args) {
    const jurisdiction = await reverseGeocodeJurisdiction(args.googleMapsApiKey, args.pickupLocation);
    const explicitZoneId = sanitizeZoneId(args.zoneId);
    jurisdiction.zoneId =
        explicitZoneId;
    if (!jurisdiction.zoneId) {
        try {
            jurisdiction.zoneId =
                await detectPricingZone({
                    db: args.db,
                    jurisdiction,
                    pickupLocation: args.pickupLocation,
                    destinationLocation: args.destinationLocation,
                });
        }
        catch {
            jurisdiction.zoneId = "";
        }
    }
    const ids = buildMarketDocumentIds(jurisdiction);
    let mergedPolicy = {};
    const appliedMarketDocuments = [];
    const marketSnapshots = await Promise.all(ids.map((id) => args.db.collection("marketPricing").doc(id).get()));
    // Preserve the original market document merge precedence.
    for (let index = 0; index < ids.length; index += 1) {
        const id = ids[index];
        const snap = marketSnapshots[index];
        if (!snap?.exists)
            continue;
        const data = snap.data() || {};
        if (data.enabled === false)
            continue;
        mergedPolicy = deepMerge(mergedPolicy, data);
        appliedMarketDocuments.push(id);
    }
    return {
        jurisdiction,
        mergedPolicy,
        appliedMarketDocuments,
    };
}
function paymentProcessingFee(fare) {
    return money(fare * STRIPE_PERCENT +
        STRIPE_FIXED_FEE);
}
function requiredFareForContribution(args) {
    const targetRate = clamp(nonNegative(args.contributionRate), 0, 0.6);
    const fixedCost = nonNegative(args.driverEarnings) +
        nonNegative(args.directVariableCost) +
        STRIPE_FIXED_FEE;
    const rateProtectedFare = fixedCost /
        Math.max(0.05, 1 -
            STRIPE_PERCENT -
            targetRate);
    const dollarProtectedFare = (nonNegative(args.driverEarnings) +
        nonNegative(args.directVariableCost) +
        nonNegative(args.minimumContributionDollars) +
        STRIPE_FIXED_FEE) /
        Math.max(0.05, 1 - STRIPE_PERCENT);
    return money(Math.max(rateProtectedFare, dollarProtectedFare, nonNegative(args.absoluteMinimumFare)));
}
function defaultContributionFor(marketKey) {
    const defaults = {
        waitSave: {
            targetRate: 0.11,
            minimumRate: 0.08,
            minimumDollars: 1.5,
        },
        basic: {
            targetRate: 0.14,
            minimumRate: 0.1,
            minimumDollars: 2.5,
        },
        courier: {
            targetRate: 0.16,
            minimumRate: 0.11,
            minimumDollars: 3,
        },
        priority: {
            targetRate: 0.18,
            minimumRate: 0.12,
            minimumDollars: 3.5,
        },
        comfort: {
            targetRate: 0.19,
            minimumRate: 0.13,
            minimumDollars: 5,
        },
        pet: {
            targetRate: 0.18,
            minimumRate: 0.12,
            minimumDollars: 4,
        },
        carSeat: {
            targetRate: 0.2,
            minimumRate: 0.14,
            minimumDollars: 5,
        },
        xl: {
            targetRate: 0.2,
            minimumRate: 0.14,
            minimumDollars: 7,
        },
        xxl: {
            targetRate: 0.21,
            minimumRate: 0.15,
            minimumDollars: 9,
        },
        executive: {
            targetRate: 0.23,
            minimumRate: 0.17,
            minimumDollars: 12,
        },
        executiveSUV: {
            targetRate: 0.25,
            minimumRate: 0.18,
            minimumDollars: 16,
        },
    };
    return (defaults[marketKey] ||
        defaults.basic);
}
function resolveContributionPolicy(policy, marketKey, distanceMiles) {
    const defaults = defaultContributionFor(marketKey);
    const modernRoot = firstObject(policy?.pricingSettings
        ?.contributionPolicy, policy?.contributionPolicy);
    const modernType = firstObject(modernRoot?.rideTypes?.[marketKey]);
    // Legacy seeded marketPricing/US shape.
    const legacyType = firstObject(policy?.rideTypes?.[marketKey]);
    const targetRate = nonNegative(modernType.targetRate ??
        legacyType.targetContributionRate, defaults.targetRate);
    const minimumRate = nonNegative(modernType.minimumRate ??
        legacyType.minimumContributionRate, defaults.minimumRate);
    const minimumDollars = nonNegative(modernType.minimumDollars ??
        legacyType.minimumContributionDollars, defaults.minimumDollars);
    const modernTiers = Array.isArray(modernRoot?.distanceTiers)
        ? modernRoot.distanceTiers
        : [];
    const legacyTiers = Array.isArray(policy?.distanceContribution?.tiers)
        ? policy.distanceContribution.tiers
        : [];
    let distanceAdjustment = 0;
    if (modernTiers.length > 0) {
        const sorted = [...modernTiers].sort((a, b) => nonNegative(b?.minMiles) -
            nonNegative(a?.minMiles));
        const tier = sorted.find((item) => distanceMiles >=
            nonNegative(item?.minMiles));
        distanceAdjustment = nonNegative(tier?.targetRateAdjustment);
    }
    else if (legacyTiers.length > 0) {
        const tier = legacyTiers.find((item) => {
            const min = nonNegative(item?.minMiles);
            const maxRaw = item?.maxMiles;
            const max = maxRaw == null
                ? Number.POSITIVE_INFINITY
                : nonNegative(maxRaw);
            return (distanceMiles >= min &&
                distanceMiles < max);
        });
        distanceAdjustment = nonNegative(tier?.additionalContributionRate);
    }
    const directRoot = firstObject(modernRoot, policy?.directVariableCosts);
    const directVariableCost = money(nonNegative(directRoot.insuranceCostPerRide) +
        nonNegative(directRoot.operationalCostPerRide) +
        nonNegative(directRoot.riskReservePerRide));
    return {
        enabled: modernRoot.enabled !== false,
        targetRate: clamp(targetRate +
            distanceAdjustment, minimumRate, 0.6),
        minimumRate: clamp(minimumRate, 0, 0.6),
        minimumDollars,
        directVariableCost,
    };
}
function resolvePricingControl(policy) {
    const control = firstObject(policy?.pricingSettings
        ?.pricingControl, policy?.pricingControl);
    const rawMode = cleanText(control.mode || "automatic").toLowerCase();
    const mode = rawMode === "manual" ||
        rawMode === "emergency"
        ? rawMode
        : "automatic";
    return {
        mode,
        automaticMaxIncreasePercent: Math.max(0, percentValue(control.automaticMaxIncreasePercent, 0.25)),
        automaticMaxDecreasePercent: clamp(Math.max(0, percentValue(control.automaticMaxDecreasePercent, 0.1)), 0, 1),
        shortTripThresholdMiles: nonNegative(control.shortTripThresholdMiles, 3),
        shortTripThresholdMinutes: nonNegative(control.shortTripThresholdMinutes, 12),
        shortTripMaxIncreasePercent: Math.max(0, percentValue(control.shortTripMaxIncreasePercent, 0.2)),
        manualAdjustmentPercent: clamp(percentValue(control.manualAdjustmentPercent, 0), -0.75, 3),
        emergencyAdjustmentPercent: percentValue(control.emergencyAdjustmentPercent, 0),
        emergencyMaxIncreasePercent: Math.max(0, percentValue(control.emergencyMaxIncreasePercent, 0.6)),
        emergencyMaxDecreasePercent: Math.max(0, percentValue(control.emergencyMaxDecreasePercent, 0.25)),
        protectDriverPay: control.protectDriverPay !== false,
        allowLossLeaderPricing: control.allowLossLeaderPricing === true,
        maximumLossLeaderSubsidyPerRide: nonNegative(control.maximumLossLeaderSubsidyPerRide, 0),
    };
}
async function calculateAuthoritativeRidePricing(args) {
    const input = args.input;
    const marketKey = marketRideTypeKey(input.rideTypeKey);
    const { jurisdiction, mergedPolicy, appliedMarketDocuments, } = args.marketPolicy ?? await resolveMarketPolicy({
        db: args.db,
        googleMapsApiKey: args.googleMapsApiKey,
        pickupLocation: input.pickupLocation,
        destinationLocation: input.destinationLocation,
        zoneId: input.zoneId,
    });
    const product = readRideTypeProductPricing(input.rideTypeDocument || {});
    const legacyPricing = input.legacyPricing || {};
    const riderOverride = firstObject(mergedPolicy?.riderPricing?.[marketKey], mergedPolicy?.riderPricing?.[input.rideTypeKey]);
    const driverOverride = firstObject(mergedPolicy?.driverPricing?.[marketKey], mergedPolicy?.driverPricing?.[input.rideTypeKey]);
    const blackRiderDefaults = getBlackRiderDefaults(marketKey);
    const rider = {
        baseFare: nonNegative(riderOverride.baseFare ??
            blackRiderDefaults?.baseFare ??
            product.baseFare, 5),
        bookingFee: nonNegative(riderOverride.bookingFee ??
            product.bookingFee, 0),
        perMile: nonNegative(riderOverride.perMile ??
            blackRiderDefaults?.perMile ??
            product.perMile, 1.35),
        perMinute: nonNegative(riderOverride.perMinute ??
            blackRiderDefaults?.perMinute ??
            product.perMinute, 0.28),
        minimumFare: nonNegative(riderOverride.minimumFare ??
            blackRiderDefaults?.minimumFare ??
            product.minimumFare, 5),
        airportFee: nonNegative(riderOverride.airportFee ??
            product.airportFee, 0),
    };
    const legacyDriverRoot = firstObject(legacyPricing.driverPay, legacyPricing.driverPayRules, legacyPricing.driverPricing);
    const legacyDriverType = firstObject(legacyDriverRoot?.rideTypes?.[input.rideTypeKey], legacyDriverRoot?.rideTypes?.[marketKey], legacyDriverRoot?.[input.rideTypeKey], legacyDriverRoot?.[marketKey]);
    const blackDriverDefaults = getBlackDriverDefaults(marketKey);
    const driver = {
        basePay: nonNegative(driverOverride.basePay ??
            legacyDriverType.basePay ??
            blackDriverDefaults?.basePay ?? product.driverBasePay, 3),
        perMile: nonNegative(driverOverride.perMile ??
            legacyDriverType.perMile ??
            blackDriverDefaults?.perMile ?? product.driverPerMile, 1.1),
        perMinute: nonNegative(driverOverride.perMinute ??
            legacyDriverType.perMinute ??
            blackDriverDefaults?.perMinute ?? product.driverPerMinute, 0.2),
        minimumPay: nonNegative(driverOverride.minimumPay ??
            driverOverride.minimumGuarantee ??
            legacyDriverType.minimumPay ??
            legacyDriverType.minimumGuarantee ??
            blackDriverDefaults?.minimumPay ?? product.minimumDriverPay, 7),
        includedPickupMiles: nonNegative(driverOverride.includedPickupMiles ??
            legacyDriverType
                .includedPickupMiles, 3),
        longPickupPerMile: nonNegative(driverOverride.longPickupPerMile ??
            legacyDriverType
                .longPickupPerMile, 0),
        airportBonus: nonNegative(driverOverride.airportBonus ??
            legacyDriverType.airportBonus, 0),
        longTripThresholdMiles: nonNegative(driverOverride
            .longTripThresholdMiles ??
            legacyDriverType
                .longTripThresholdMiles, 30),
        longTripBonus: nonNegative(driverOverride.longTripBonus ??
            legacyDriverType.longTripBonus, 5),
        returnMileageThresholdMiles: nonNegative(driverOverride
            .returnMileageThresholdMiles ??
            legacyDriverType
                .returnMileageThresholdMiles, 50),
        returnMileageFactor: clamp(nonNegative(driverOverride
            .returnMileageFactor ??
            legacyDriverType
                .returnMileageFactor, 0.5), 0, 1),
        returnMileageRate: nonNegative(driverOverride.returnMileageRate ??
            legacyDriverType
                .returnMileageRate, 0.55),
    };
    const distanceMiles = nonNegative(input.distanceMiles);
    const durationMinutes = nonNegative(input.durationMinutes);
    const legacyAirportFee = rider.airportFee ||
        nonNegative(legacyPricing.airportFee ??
            legacyPricing?.modifiers?.airport, 4.5);
    const airportPolicyRaw = mergedPolicy?.airportPricing;
    const airportPolicy = airportPolicyRaw &&
        typeof airportPolicyRaw === "object" &&
        !Array.isArray(airportPolicyRaw)
        ? airportPolicyRaw
        : {};
    const requestedAirportCode = cleanText(input.airportCode).toUpperCase();
    const configuredAirportCode = cleanText(airportPolicy.airportCode).toUpperCase();
    const airportPolicyMatches = Object.keys(airportPolicy).length > 0 &&
        airportPolicy.enabled !== false &&
        (!configuredAirportCode ||
            !requestedAirportCode ||
            configuredAirportCode === requestedAirportCode);
    const airportDirection = input.airportDirection === "pickup" ||
        input.airportDirection === "dropoff" ||
        input.airportDirection === "both"
        ? input.airportDirection
        : "none";
    const airportPickupFee = nonNegative(airportPolicy.pickupFee, legacyAirportFee);
    const airportDropoffFee = nonNegative(airportPolicy.dropoffFee, legacyAirportFee);
    const bothDirectionBehavior = cleanText(airportPolicy.bothDirectionBehavior).toLowerCase();
    const directionalAirportFee = airportDirection === "pickup"
        ? airportPickupFee
        : airportDirection === "dropoff"
            ? airportDropoffFee
            : airportDirection === "both"
                ? bothDirectionBehavior === "max"
                    ? Math.max(airportPickupFee, airportDropoffFee)
                    : bothDirectionBehavior === "pickup"
                        ? airportPickupFee
                        : bothDirectionBehavior === "dropoff"
                            ? airportDropoffFee
                            : airportPickupFee +
                                airportDropoffFee
                : 0;
    const airportFee = !input.airport
        ? 0
        : airportPolicyMatches
            ? money(directionalAirportFee)
            : money(legacyAirportFee);
    const scheduledFee = input.scheduled
        ? nonNegative(legacyPricing.scheduledFee ??
            legacyPricing
                ?.modifiers?.scheduled, 3.5)
        : 0;
    const eventFee = input.event
        ? nonNegative(legacyPricing.eventFee ??
            legacyPricing
                ?.modifiers?.event, 5)
        : 0;
    const weatherFee = input.weather
        ? nonNegative(legacyPricing.weatherFee ??
            legacyPricing
                ?.modifiers?.weather, 2.5)
        : 0;
    const nightFee = input.night
        ? nonNegative(legacyPricing.nightFee ??
            legacyPricing
                ?.modifiers?.night, 2.25)
        : 0;
    const zoneSurcharge = jurisdiction.zoneId
        ? money(nonNegative(mergedPolicy?.zoneRules
            ?.zoneSurcharge))
        : 0;
    const baseFare = rider.baseFare;
    const distanceFee = distanceMiles * rider.perMile;
    const timeFee = durationMinutes *
        rider.perMinute;
    const subtotal = baseFare +
        rider.bookingFee +
        distanceFee +
        timeFee +
        zoneSurcharge +
        airportFee +
        scheduledFee +
        eventFee +
        weatherFee +
        nightFee;
    const demandMultiplier = clamp(safeNumber(input.demandMultiplier, 1), 0.85, 1.35);
    const adjustedSubtotal = subtotal * demandMultiplier;
    const maximumDiscount = adjustedSubtotal * 0.25;
    const couponDiscount = Math.min(nonNegative(input.couponDiscount), maximumDiscount);
    const rateCardFare = money(Math.max(rider.minimumFare, adjustedSubtotal -
        couponDiscount));
    const driverBasePay = driver.basePay;
    const driverDistancePay = distanceMiles * driver.perMile;
    const driverTimePay = durationMinutes *
        driver.perMinute;
    const driverAirportBonus = input.airport
        ? driver.airportBonus
        : 0;
    const legacyLongTripBonus = distanceMiles >=
        driver.longTripThresholdMiles
        ? driver.longTripBonus
        : 0;
    const longDistanceDriverPay = resolveLongDistanceDriverPay(mergedPolicy);
    const longDistanceDriverEligible = longDistanceDriverPay.enabled &&
        distanceMiles >= longDistanceDriverPay.thresholdMiles &&
        PASSENGER_LONG_DISTANCE_TYPES.has(marketKey) &&
        longDistanceDriverPay.eligibleRideTypes.includes(marketKey);
    const driverLongDistanceBonus = longDistanceDriverEligible
        ? money(Math.min(longDistanceDriverPay.maximumBonus > 0
            ? longDistanceDriverPay.maximumBonus
            : Number.MAX_SAFE_INTEGER, longDistanceDriverPay.fixedBonus +
            (longDistanceDriverPay.mileageBasis === "all"
                ? distanceMiles
                : Math.max(0, distanceMiles - longDistanceDriverPay.thresholdMiles)) *
                longDistanceDriverPay.extraPerMile))
        : 0;
    // An eligible new bonus replaces, rather than stacks on, the legacy bonus.
    const driverLongTripBonus = longDistanceDriverEligible ? 0 : legacyLongTripBonus;
    const returnMiles = distanceMiles >=
        driver.returnMileageThresholdMiles
        ? distanceMiles *
            driver.returnMileageFactor
        : 0;
    const driverReturnMileagePay = returnMiles *
        driver.returnMileageRate;
    const pickupDistanceMiles = nonNegative(input.pickupDistanceMiles);
    const longPickupMiles = Math.max(0, pickupDistanceMiles -
        driver.includedPickupMiles);
    const driverLongPickupPay = longPickupMiles *
        driver.longPickupPerMile;
    const driverEarnings = money(Math.max(driver.minimumPay, driverBasePay +
        driverDistancePay +
        driverTimePay +
        driverAirportBonus +
        driverLongTripBonus +
        driverLongDistanceBonus +
        driverReturnMileagePay +
        driverLongPickupPay +
        nonNegative(input.incentiveBonus)));
    const contribution = resolveContributionPolicy(mergedPolicy, marketKey, distanceMiles);
    const breakEvenFare = requiredFareForContribution({
        driverEarnings,
        directVariableCost: contribution.directVariableCost,
        contributionRate: 0,
        minimumContributionDollars: 0,
        absoluteMinimumFare: rider.minimumFare,
    });
    const minimumSustainableFare = requiredFareForContribution({
        driverEarnings,
        directVariableCost: contribution.directVariableCost,
        contributionRate: contribution.enabled
            ? contribution.minimumRate
            : 0,
        minimumContributionDollars: contribution.enabled
            ? contribution.minimumDollars
            : 0,
        absoluteMinimumFare: rider.minimumFare,
    });
    const targetSustainableFare = requiredFareForContribution({
        driverEarnings,
        directVariableCost: contribution.directVariableCost,
        contributionRate: contribution.enabled
            ? contribution.targetRate
            : 0,
        minimumContributionDollars: contribution.enabled
            ? contribution.minimumDollars
            : 0,
        absoluteMinimumFare: rider.minimumFare,
    });
    const sustainableFare = money(Math.max(minimumSustainableFare, targetSustainableFare));
    const control = resolvePricingControl(mergedPolicy);
    const isShortTrip = distanceMiles <=
        control.shortTripThresholdMiles ||
        durationMinutes <=
            control.shortTripThresholdMinutes;
    const automaticIncreaseCap = isShortTrip
        ? Math.min(control
            .automaticMaxIncreasePercent, control
            .shortTripMaxIncreasePercent)
        : control
            .automaticMaxIncreasePercent;
    const automaticMaximumFare = money(rateCardFare *
        (1 + automaticIncreaseCap));
    const automaticMinimumFare = money(rateCardFare *
        (1 -
            control
                .automaticMaxDecreasePercent));
    let adminTargetFare = rateCardFare;
    if (control.mode === "manual") {
        adminTargetFare = money(rateCardFare *
            (1 +
                control
                    .manualAdjustmentPercent));
    }
    else if (control.mode === "emergency") {
        const emergencyAdjustment = clamp(control
            .emergencyAdjustmentPercent, -control
            .emergencyMaxDecreasePercent, control
            .emergencyMaxIncreasePercent);
        adminTargetFare = money(rateCardFare *
            (1 + emergencyAdjustment));
    }
    else {
        adminTargetFare = money(clamp(sustainableFare, automaticMinimumFare, automaticMaximumFare));
    }
    // Target profitability is advisory; true break-even is the normal hard guardrail.
    const targetMarginConflict = targetSustainableFare > adminTargetFare;
    const pricingFloorConflict = breakEvenFare > adminTargetFare;
    const belowBreakEven = pricingFloorConflict;
    let finalFare = money(Math.max(rider.minimumFare, adminTargetFare));
    let platformSubsidy = 0;
    if (pricingFloorConflict) {
        if (control.allowLossLeaderPricing && control.maximumLossLeaderSubsidyPerRide > 0) {
            const requestedSubsidy = breakEvenFare - adminTargetFare;
            platformSubsidy = money(Math.min(requestedSubsidy, control.maximumLossLeaderSubsidyPerRide));
            finalFare = money(Math.max(rider.minimumFare, breakEvenFare - platformSubsidy));
        }
        else {
            finalFare = money(Math.max(rider.minimumFare, breakEvenFare));
        }
    }
    if (control.protectDriverPay && finalFare < driverEarnings) {
        finalFare = driverEarnings;
    }
    // Apply exactly once after ordinary Admin fare controls, before taxes/tolls.
    // The percentage uses the normal resolved rider fare, not driver payout.
    const longDistancePricing = resolveLongDistancePricing(mergedPolicy);
    const longDistanceEligible = longDistancePricing.enabled &&
        distanceMiles >= longDistancePricing.thresholdMiles &&
        PASSENGER_LONG_DISTANCE_TYPES.has(marketKey) &&
        longDistancePricing.eligibleRideTypes.includes(marketKey);
    const regularFareBeforeLongDistance = money(finalFare);
    const longDistanceSurcharge = longDistanceEligible
        ? money(Math.max(longDistancePricing.minimumSurcharge, regularFareBeforeLongDistance * longDistancePricing.percentage))
        : 0;
    finalFare = money(regularFareBeforeLongDistance + longDistanceSurcharge);
    // Passenger long trips must still contribute at least $2.50 after the
    // existing variable costs and estimated card processing fee.
    if (longDistanceEligible || longDistanceDriverEligible) {
        const longDistanceMinimumProfitFare = requiredFareForContribution({
            driverEarnings,
            directVariableCost: contribution.directVariableCost,
            contributionRate: 0,
            minimumContributionDollars: 2.50,
            absoluteMinimumFare: rider.minimumFare,
        });
        finalFare = money(Math.max(finalFare, longDistanceMinimumProfitFare));
    }
    const longDistanceProfitProtectionAdjustment = money(Math.max(0, finalFare - regularFareBeforeLongDistance - longDistanceSurcharge));
    /*
     * Government / jurisdiction charges are calculated by the
     * authoritative backend. Never trust Rider-supplied tax values.
     */
    /*
     * Static jurisdiction rules remain the safe backend fallback.
     *
     * marketPricing jurisdictionCharges are merged National -> State -> City
     * -> Zone before reaching this point. A more specific Admin rule may
     * therefore override only the fields that differ while inheriting the rest.
     */
    const staticJurisdictionRule = (0, rideJurisdictions_1.getRideJurisdictionRule)(jurisdiction.stateCode);
    const adminJurisdictionCharges = mergedPolicy?.jurisdictionCharges &&
        typeof mergedPolicy.jurisdictionCharges === "object" &&
        !Array.isArray(mergedPolicy.jurisdictionCharges)
        ? mergedPolicy.jurisdictionCharges
        : null;
    const jurisdictionRule = adminJurisdictionCharges
        ? {
            ...(staticJurisdictionRule || {}),
            ...adminJurisdictionCharges,
            country: "US",
            stateCode: jurisdiction.stateCode ||
                staticJurisdictionRule?.stateCode ||
                "",
            stateName: jurisdiction.stateName ||
                staticJurisdictionRule?.stateName ||
                "",
        }
        : staticJurisdictionRule;
    const jurisdictionChargesEnabled = jurisdictionRule?.enabled === true &&
        jurisdictionRule?.status !== "not_configured";
    const stateTaxAmount = jurisdictionChargesEnabled &&
        jurisdictionRule?.rideTaxable === true
        ? money(finalFare *
            jurisdictionRule.stateTaxRate)
        : 0;
    const localTaxAmount = jurisdictionChargesEnabled &&
        jurisdictionRule?.rideTaxable === true
        ? money(finalFare *
            jurisdictionRule.localTaxRate)
        : 0;
    const perTripStateFee = jurisdictionChargesEnabled
        ? money(jurisdictionRule?.perTripStateFee ?? 0)
        : 0;
    const perTripLocalFee = jurisdictionChargesEnabled
        ? money(jurisdictionRule?.perTripLocalFee ?? 0)
        : 0;
    const regulatoryFee = jurisdictionChargesEnabled
        ? money(jurisdictionRule?.regulatoryFee ?? 0)
        : 0;
    /*
     * Route-based toll pricing will be connected separately.
     */
    const tollAmount = money(nonNegative(input.tollAmount));
    const governmentChargesTotal = money(stateTaxAmount +
        localTaxAmount +
        perTripStateFee +
        perTripLocalFee +
        regulatoryFee);
    const customerTotal = money(finalFare +
        governmentChargesTotal +
        tollAmount);
    /*
     * Stripe processing cost is based on the actual amount charged.
     */
    const processingFee = paymentProcessingFee(customerTotal);
    /*
     * Taxes, government charges and tolls are pass-through amounts,
     * so they do not increase AkiGO ride revenue.
     */
    const akigoProfit = signedMoney(finalFare -
        driverEarnings -
        processingFee -
        contribution
            .directVariableCost);
    return {
        pricingVersion: "akigo-authoritative-market-v1",
        rideTypeKey: input.rideTypeKey,
        riderFare: money(finalFare),
        longDistanceSurcharge,
        zoneSurcharge,
        airportFee: money(airportFee),
        airportCode: requestedAirportCode,
        airportDirection,
        airportPickupFee: money(airportPickupFee),
        airportDropoffFee: money(airportDropoffFee),
        airportPolicyApplied: input.airport === true &&
            airportPolicyMatches,
        customerTotal,
        stateTaxAmount,
        localTaxAmount,
        perTripStateFee,
        perTripLocalFee,
        regulatoryFee,
        tollAmount,
        governmentChargesTotal,
        driverEarnings,
        akigoProfit,
        paymentProcessingFee: processingFee,
        directVariableCost: contribution.directVariableCost,
        jurisdiction,
        appliedMarketDocuments,
        pricingControl: {
            mode: control.mode,
            rateCardFare,
            breakEvenFare,
            minimumProtectedFare: minimumSustainableFare,
            targetSustainableFare,
            sustainableFare,
            adminTargetFare,
            automaticMaximumFare,
            automaticMinimumFare,
            pricingFloorConflict,
            targetMarginConflict,
            belowBreakEven,
            platformSubsidy,
            longDistanceSurcharge,
        },
        breakdown: {
            pricingVersion: "akigo-authoritative-market-v1",
            longDistancePricing: {
                ...longDistancePricing,
                eligible: longDistanceEligible,
                regularFareBeforeLongDistance,
                surcharge: longDistanceSurcharge,
                profitProtectionAdjustment: longDistanceProfitProtectionAdjustment,
            },
            longDistanceDriverPay: {
                ...longDistanceDriverPay,
                eligible: longDistanceDriverEligible,
                legacyBonusReplaced: longDistanceDriverEligible ? money(legacyLongTripBonus) : 0,
                bonus: driverLongDistanceBonus,
            },
            jurisdictionCharges: {
                countryCode: jurisdiction.countryCode,
                stateCode: jurisdiction.stateCode,
                stateName: jurisdiction.stateName,
                county: jurisdiction.county,
                city: jurisdiction.city,
                marketId: jurisdiction.marketId,
                zoneId: jurisdiction.zoneId,
                zoneSurcharge,
                configured: jurisdictionChargesEnabled,
                rideTaxable: jurisdictionRule?.rideTaxable === true,
                stateTaxRate: jurisdictionChargesEnabled
                    ? jurisdictionRule?.stateTaxRate ?? 0
                    : 0,
                localTaxRate: jurisdictionChargesEnabled
                    ? jurisdictionRule?.localTaxRate ?? 0
                    : 0,
                stateTaxAmount,
                localTaxAmount,
                perTripStateFee,
                perTripLocalFee,
                regulatoryFee,
                governmentChargesTotal,
                tollAmount,
                customerTotal,
            },
            rider: {
                baseFare: money(baseFare),
                bookingFee: money(rider.bookingFee),
                distanceFee: money(distanceFee),
                timeFee: money(timeFee),
                zoneSurcharge,
                airportFee: money(airportFee),
                scheduledFee: money(scheduledFee),
                eventFee: money(eventFee),
                weatherFee: money(weatherFee),
                nightFee: money(nightFee),
                demandMultiplier: Number(demandMultiplier.toFixed(3)),
                couponDiscount: money(couponDiscount),
                minimumFare: money(rider.minimumFare),
                rateCardFare,
            },
            driver: {
                basePay: money(driverBasePay),
                distancePay: money(driverDistancePay),
                timePay: money(driverTimePay),
                airportBonus: money(driverAirportBonus),
                longTripBonus: money(driverLongTripBonus),
                longDistanceBonus: money(driverLongDistanceBonus),
                returnMileagePay: money(driverReturnMileagePay),
                longPickupPay: money(driverLongPickupPay),
                incentiveBonus: money(input.incentiveBonus),
                minimumPay: money(driver.minimumPay),
                finalDriverEarnings: driverEarnings,
            },
            contribution: {
                targetRate: contribution.targetRate,
                minimumRate: contribution.minimumRate,
                minimumDollars: contribution.minimumDollars,
                directVariableCost: contribution
                    .directVariableCost,
                breakEvenFare,
                minimumSustainableFare,
                targetSustainableFare,
                sustainableFare,
            },
            pricingControl: {
                ...control,
                rateCardFare,
                breakEvenFare,
                minimumProtectedFare: minimumSustainableFare,
                targetSustainableFare,
                sustainableFare,
                adminTargetFare,
                automaticMaximumFare,
                automaticMinimumFare,
                pricingFloorConflict,
                targetMarginConflict,
                belowBreakEven,
                platformSubsidy,
            },
            paymentProcessingFee: processingFee,
            akigoProfit,
            jurisdiction,
            appliedMarketDocuments,
        },
    };
}
//# sourceMappingURL=authoritativePricing.js.map