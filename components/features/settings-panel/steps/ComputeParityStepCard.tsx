import styles from "../../../../styles/StepCard.module.css";

const ComputeParityStepCard = () => {
  return (
    <article className={`${styles.stepCard} ${styles.stepCardInactive}`}>
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>4</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Compute Parity Score</h3>
          <p className={styles.stepDescription}>
            Compare Stable and Upgraded environments
          </p>
        </div>
        <span className={styles.statusBadge}>Locked</span>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.buttonRow}>
          <button className={styles.fullWidthButton} disabled type="button">
            Compute Parity Score
          </button>
        </div>
      </div>
    </article>
  );
};

export default ComputeParityStepCard;
