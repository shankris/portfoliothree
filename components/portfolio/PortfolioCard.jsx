import styles from "./PortfolioCard.module.css";

export default function PortfolioCard({ comp }) {
  return (
    <article className={styles.card}>
      <iframe
        src={`/preview${comp.path.replace("/components", "")}`}
        title={comp.title}
        className={styles.preview}
      />
      <div className={styles.meta}>
        <h3 className={styles.title}>{comp.title}</h3>
        {comp.description && <p className={styles.description}>{comp.description}</p>}
      </div>
    </article>
  );
}
