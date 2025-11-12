import Link from "next/link";
import styles from "./PortfolioCard.module.css";

export default function PortfolioCard({ comp }) {
  const hasLink = !!comp.path; // Only wrap if link is provided

  const cardContent = (
    <article className={styles.card}>
      {comp.image ? (
        <img
          src={comp.image}
          alt={comp.title}
          className={styles.preview}
        />
      ) : (
        <div className={styles.placeholder}>
          <span>No Image</span>
        </div>
      )}
      <div className={styles.meta}>
        <h3 className={styles.title}>{comp.title}</h3>
        {comp.description && <p className={styles.description}>{comp.description}</p>}
      </div>
    </article>
  );

  // Wrap the card with Link only if path is provided
  return hasLink ? (
    <Link
      href={comp.path}
      className={styles.linkWrapper}
    >
      {cardContent}
    </Link>
  ) : (
    cardContent
  );
}
