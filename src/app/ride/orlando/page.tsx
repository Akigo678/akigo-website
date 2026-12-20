import type { Metadata } from "next";
import OrlandoGuide from "../../orlando-guide-layout";

export const metadata: Metadata = {
  title: "Getting Around Orlando | AkiGO",
  description: "Explore Orlando destinations and check available ride options with AkiGO.",
};

export default function OrlandoRideGuidePage() {
  return <OrlandoGuide category="city" />;
}
