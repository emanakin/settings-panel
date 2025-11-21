import styles from "../../../../styles/StepCard.module.css";

export interface ParseMessagesStepCardProps {
  disabled: boolean;
  isLoading: boolean;
  isComplete: boolean;
  onParse: () => void;
}

const ParseMessagesStepCard = ({
  disabled,
  isLoading,
  isComplete,
  onParse,
}: ParseMessagesStepCardProps) => {
  const statusLabel = isComplete ? "Completed" : disabled ? "Locked" : "Ready";

  return (
    <article
      className={`${styles.stepCard} ${
        disabled ? styles.stepCardInactive : ""
      }`}
    >
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>3</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Parse Messages</h3>
          <p className={styles.stepDescription}>
            Analyze message structure and content types
          </p>
        </div>
        <span className={styles.statusBadge}>{statusLabel}</span>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.buttonRow}>
          <button
            className={styles.fullWidthButton}
            disabled={disabled || isLoading || isComplete}
            onClick={onParse}
            type="button"
          >
            {isLoading ? "Parsing..." : "Run Parser"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ParseMessagesStepCard;
