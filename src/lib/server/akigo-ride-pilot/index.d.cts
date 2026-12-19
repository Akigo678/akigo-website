import type { Firestore } from "firebase-admin/firestore";
export function matchesPilotInput(input: unknown): boolean;
export function estimateLocalAirportRide(args: {
  input: unknown;
  db: Firestore;
  apiKey: string;
} & (
  | { mileagePath: string; publicNoDistanceCutoff?: false }
  | { publicNoDistanceCutoff: true; mileagePath?: never }
)): Promise<{
  kind: "long_distance" | "unavailable" | "estimates";
  currency?: "USD";
  distanceMiles?: number;
  durationMinutes?: number;
  encodedPolyline?: string;
  options?: {id:string;name:string;seats:number;amountMinor:number}[];
}>;
