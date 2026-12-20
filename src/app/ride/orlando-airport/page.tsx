import type { Metadata } from "next";
import OrlandoGuide from "../../orlando-guide-layout";

export const metadata: Metadata = {
  title: "Orlando Airport Rides (MCO) | AkiGO",
  description: "Plan a ride to or from Orlando International Airport, check ride prices and find official MCO pickup guidance.",
};

export default function OrlandoAirportPage() {
  return <OrlandoGuide category="airport" />;
}
