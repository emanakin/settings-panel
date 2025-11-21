import styles from "../../../../styles/StepCard.module.css";

const ParseMessagesStepCard = () => {
  return (
    <article className={`${styles.stepCard} ${styles.stepCardInactive}`}>
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>3</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Parse Messages</h3>
          <p className={styles.stepDescription}>
            Analyze message structure and content types
          </p>
        </div>
        <span className={styles.statusBadge}>Locked</span>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.buttonRow}>
          <button className={styles.fullWidthButton} disabled type="button">
            Run Parser
          </button>
        </div>
      </div>
    </article>
  );
};

export default ParseMessagesStepCard;
