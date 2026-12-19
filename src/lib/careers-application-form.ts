import { applicationEmailSettings } from "./careers-email";

export function applicationFormSettings() {
  const { enabled, siteKey } = applicationEmailSettings();
  return { linkToForm: enabled || process.env.NODE_ENV === "development",
    endpoint: enabled ? "/api/careers/applications" : null,
    siteKey: enabled ? siteKey : null };
}
