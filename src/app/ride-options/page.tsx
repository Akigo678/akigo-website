import { notFound } from "next/navigation";
import { MarketingLayout } from "@/components/marketing";
import RideOptionsView from "./ride-options-view";
import { websiteEstimateConfig } from "@/lib/server/website-estimate-guard";

export const dynamic = "force-dynamic";

export default function RideOptionsPage() {
  const localPilot = process.env.NODE_ENV === "development" && !process.env.K_SERVICE &&
    process.env.AKIGO_WEB_RIDE_LOCAL_PILOT_ENABLED === "1";
  const publicConfig = websiteEstimateConfig();
  if (!localPilot && !publicConfig) notFound();

  const candidate = process.env.NEXT_PUBLIC_AKIGO_WEB_MAPS_BROWSER_KEY?.trim() || "";
  const privateKey = publicConfig?.apiKey ?? (process.env.AKIGO_WEB_RIDE_MAPS_SERVER_KEY?.trim() || "");
  return (
    <MarketingLayout>
      <main className="bg-[#050505] pt-28 sm:pt-32">
        <div className="site-container">
          <RideOptionsView browserMapsKey={candidate !== privateKey ? candidate : ""} />
        </div>
      </main>
    </MarketingLayout>
  );
}
