import styles from "../../../../styles/StepCard.module.css";

export interface LoadMessagesStepCardProps {
  disabled: boolean;
  isLoading: boolean;
  isComplete: boolean;
  onLoadStable: () => void;
  onLoadUpgraded: () => void;
  onLoadBoth: () => void;
}

const LoadMessagesStepCard = ({
  disabled,
  isLoading,
  isComplete,
  onLoadStable,
  onLoadUpgraded,
  onLoadBoth,
}: LoadMessagesStepCardProps) => {
  const effectiveDisabled = disabled || isLoading || isComplete;
  const statusLabel = isComplete ? "Completed" : disabled ? "Locked" : "Ready";

  return (
    <article
      className={`${styles.stepCard} ${
        disabled ? styles.stepCardInactive : ""
      }`}
    >
      <header className={styles.stepHeader}>
        <span className={styles.stepNumber}>2</span>
        <div className={styles.stepCopy}>
          <h3 className={styles.stepTitle}>Load Messages Into Environments</h3>
          <p className={styles.stepDescription}>
            Load messages into Stable and Upgraded MQ queues
          </p>
        </div>
        <span className={styles.statusBadge}>{statusLabel}</span>
      </header>

      <div className={styles.cardContent}>
        <div className={styles.field}>
          <label className={styles.fieldLabel}>Select Messages to Load</label>
          <button
            className={styles.inputButton}
            disabled
            type="button"
            title="All pulled messages"
          >
            <span className={styles.buttonLabel}>
              All pulled messages (4,112)
            </span>
            <span aria-hidden className={styles.chevronIcon} />
          </button>
        </div>
        <div className={styles.buttonRow}>
          <button
            className={styles.secondaryButton}
            disabled={effectiveDisabled}
            onClick={onLoadStable}
            type="button"
          >
            {isLoading ? "Loading Stable..." : "Load into Stable MQ"}
          </button>
          <button
            className={styles.secondaryButton}
            disabled={effectiveDisabled}
            onClick={onLoadUpgraded}
            type="button"
          >
            {isLoading ? "Loading Upgraded..." : "Load into Upgraded MQ"}
          </button>
          <button
            className={styles.secondaryButton}
            disabled={effectiveDisabled}
            onClick={onLoadBoth}
            type="button"
          >
            {isLoading ? "Loading..." : "Load into Both"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default LoadMessagesStepCard;
