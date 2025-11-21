import styles from "../../../../styles/StepCard.module.css";

const LoadMessagesStepCard = () => {
  return (
    <article className={`${styles.stepCard} ${styles.stepCardInactive}`}>
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>2</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Load Messages Into Environments</h3>
          <p className={styles.stepDescription}>
            Load messages into Stable and Upgraded MQ queues
          </p>
        </div>
        <span className={styles.statusBadge}>Locked</span>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.field}>
          <label className={styles.fieldLabel}>Select Messages to Load</label>
          <button className={styles.inputButton} disabled type="button">
            <span className={styles.buttonLabel}>
              All pulled messages (4,112)
            </span>
            <span aria-hidden className={styles.chevronIcon} />
          </button>
        </div>
        <div className={styles.buttonRow}>
          <button className={styles.secondaryButton} disabled type="button">
            Load into Stable MQ
          </button>
          <button className={styles.secondaryButton} disabled type="button">
            Load into Upgraded MQ
          </button>
          <button className={styles.secondaryButton} disabled type="button">
            Load into Both
          </button>
        </div>
      </div>
    </article>
  );
};

export default LoadMessagesStepCard;
