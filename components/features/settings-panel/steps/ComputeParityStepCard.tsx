import styles from "../../../../styles/StepCard.module.css";

export interface ComputeParityStepCardProps {
  disabled: boolean;
  isLoading: boolean;
  isComplete: boolean;
  onCompute: () => void;
}

const ComputeParityStepCard = ({
  disabled,
  isLoading,
  isComplete,
  onCompute,
}: ComputeParityStepCardProps) => {
  const statusLabel = isComplete ? "Completed" : disabled ? "Locked" : "Ready";

  return (
    <article
      className={`${styles.stepCard} ${
        disabled ? styles.stepCardInactive : ""
      }`}
    >
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>4</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Compute Parity Score</h3>
          <p className={styles.stepDescription}>
            Compare Stable and Upgraded environments
          </p>
        </div>
        <span className={styles.statusBadge}>{statusLabel}</span>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.buttonRow}>
          <button
            className={styles.fullWidthButton}
            disabled={disabled || isLoading || isComplete}
            onClick={onCompute}
            type="button"
          >
            {isLoading ? "Computing..." : "Compute Parity Score"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ComputeParityStepCard;
