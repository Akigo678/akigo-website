import Image from "next/image";
import styles from "./delivery-photo-cards.module.css";

const cards = [
  ["Meals", "Local meal delivery from participating restaurants and food businesses.", "meals"],
  ["Packages", "Move everyday packages and eligible local items from pickup to drop-off.", "packages"],
  ["Documents", "Coordinate delivery for important documents and business materials.", "documents"],
  ["Retail", "Connect customers with eligible local retail and convenience purchases.", "retail"],
  ["Essentials", "Support practical local delivery needs for everyday essential items.", "essentials"],
  ["Business logistics", "Help local organizations coordinate recurring and on-demand delivery needs.", "business-logistics"],
] as const;

type SourceCard = {
  title?: string;
  name?: string;
  label?: string;
  description?: string;
  text?: string;
  body?: string;
  copy?: string;
  detail?: string;
};

const byTitle = new Map(cards.map(([title, description, slug]) =>
  [title.toLowerCase(), { title, description, slug }] as const));

export default function AkiGoDeliveryPhotoCards<T extends SourceCard>({ items }: { items?: readonly T[] }) {
  const source = items ?? cards.map(([title, description]) => ({ title, description }));
  return (
    <>
      {source.map((item: SourceCard) => {
        const title = item.title ?? item.name ?? item.label ?? "";
        const card = byTitle.get(title.trim().toLowerCase());
        if (!card) return null;
        const description = item.description ?? item.text ?? item.body ?? item.copy ?? item.detail ?? card.description;
        return (
          <article className={styles.card} key={card.slug}>
            <Image
              className={styles.photo}
              src={"/images/delivery-option-photos/" + card.slug + ".webp"}
              alt=""
              width={896}
              height={504}
              sizes="(min-width: 1280px) 390px, (min-width: 768px) 45vw, 90vw"
            />
            <div className={styles.content}>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        );
      })}
    </>
  );
}
