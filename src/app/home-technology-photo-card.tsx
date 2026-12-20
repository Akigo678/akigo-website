import type { ReactNode } from "react";
import styles from "./home-technology-photo-card.module.css";

const names = ["Live Tracking", "Safety First", "Clear Pricing", "Support Access"];
const photos = ["live-tracking.webp", "safety-first.webp", "clear-pricing.webp", "support-access.webp"];

export default function HomeTechnologyPhotoCard({
  index,
  label,
  children,
}: {
  index: number;
  label?: unknown;
  children: ReactNode;
}) {
  const named = typeof label === "string"
    ? names.findIndex((name) => name.toLowerCase() === label.trim().toLowerCase())
    : -1;
  const photo = photos[named >= 0 ? named : index];

  return (
    <div className={styles.card}>
      {photo && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`/images/home-technology-photos/${photo}`}
          alt=""
          width={720}
          height={480}
          loading="lazy"
          decoding="async"
          className={styles.photo}
        />
      )}
      <div className={styles.copy}>{children}</div>
    </div>
  );
}
