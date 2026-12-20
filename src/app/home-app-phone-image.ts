const localizedAppsPhone = "/images/home-apps/akigo-apps-straight-phone.webp";
const originalAppsPhone =
  "/v0/b/akigo-9ad3b.firebasestorage.app/o/website-cms/36fb4830-f275-45c8-939a-d10e14d7b5f0.png";

function replacePhoneUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "firebasestorage.googleapis.com" &&
      decodeURIComponent(url.pathname) === originalAppsPhone ? localizedAppsPhone : value;
  } catch {
    return value;
  }
}

// Only replace the known AkiGO Apps artwork; retain other CMS images, ordering and fallbacks.
export default function withStraightAppPhone<T>(value: T): T {
  if (typeof value === "string") {
    return replacePhoneUrl(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((image: unknown) => {
      if (typeof image === "string") return replacePhoneUrl(image);
      if (!image || typeof image !== "object") return image;
      for (const key of ["src", "url", "imageUrl"] as const) {
        const source = (image as Record<string, unknown>)[key];
        if (typeof source !== "string") continue;
        const replacement = replacePhoneUrl(source);
        if (replacement !== source) return { ...image, [key]: replacement };
      }
      return image;
    }) as T;
  }
  return value;
}
