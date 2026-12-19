"use strict";
/**
 * AkiGO Black Collection
 * Approved initial pricing — October 2026
 *
 * Rates are stored in cents to avoid decimal errors.
 * This module does not activate bookings or dispatch.
 * Existing service fees and other charges remain
 * controlled by the authoritative pricing engine.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BLACK_RIDES_BOOKING_ENABLED = exports.BLACK_RIDE_RATES = void 0;
exports.calculateBlackBaseFareCents = calculateBlackBaseFareCents;
exports.BLACK_RIDE_RATES = {
    black: {
        name: "AkiGO Black",
        baseFareCents: 800,
        perMileCents: 250,
        perMinuteCents: 40,
        minimumFareCents: 1500,
    },
    blackSUV: {
        name: "AkiGO Black SUV",
        baseFareCents: 1200,
        perMileCents: 350,
        perMinuteCents: 55,
        minimumFareCents: 2200,
    },
    blackExecutive: {
        name: "AkiGO Black Executive",
        baseFareCents: 1500,
        perMileCents: 400,
        perMinuteCents: 65,
        minimumFareCents: 2800,
    },
    blackVan: {
        name: "AkiGO Black Van",
        baseFareCents: 1800,
        perMileCents: 450,
        perMinuteCents: 75,
        minimumFareCents: 3500,
    },
};
exports.BLACK_RIDES_BOOKING_ENABLED = false;
function calculateBlackBaseFareCents(rideType, miles, minutes) {
    if (!Number.isFinite(miles) ||
        !Number.isFinite(minutes) ||
        miles < 0 ||
        minutes < 0) {
        throw new Error("Invalid trip distance or duration");
    }
    const rate = exports.BLACK_RIDE_RATES[rideType];
    return Math.max(rate.minimumFareCents, Math.round(rate.baseFareCents +
        miles * rate.perMileCents +
        minutes * rate.perMinuteCents));
}
//# sourceMappingURL=blackRideRates.js.map