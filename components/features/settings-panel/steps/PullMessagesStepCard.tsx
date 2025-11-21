import styles from "../../../../styles/StepCard.module.css";

const PullMessagesStepCard = () => {
  return (
    <article className={styles.stepCard}>
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>1</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Pull Messages from Prod</h3>
          <p className={styles.stepDescription}>
            Extract messages from production environment
          </p>
        </div>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Date Range</label>
            <button className={styles.inputButton} type="button">
              <span aria-hidden className={styles.calendarIcon} />
              <span className={styles.buttonLabel}>Select date range</span>
            </button>
          </div>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Time Range</label>
            <div className={styles.timeRangeShell}>
              <div className={styles.inputShell} />
              <span className={styles.timeDelimiter}>to</span>
              <div className={styles.inputShell} />
            </div>
          </div>
        </div>
        <div className={styles.field}>
          <label className={styles.fieldLabel}>
            Expected Number of Records (Optional)
          </label>
          <div className={styles.inputShell}>
            <span className={styles.placeholderText}>e.g., 5000</span>
          </div>
        </div>
      </div>

      <div className={styles.buttonRow}>
        <button className={styles.primaryButton} type="button">
          Pull Messages
        </button>
      </div>
    </article>
  );
};

export default PullMessagesStepCard;
