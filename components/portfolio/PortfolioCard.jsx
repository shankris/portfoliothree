import styles from "./PortfolioCard.module.css";

export default function PortfolioCard({ comp }) {
  return (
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
}
