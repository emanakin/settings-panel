import styles from "../../../../styles/StepCard.module.css";

export interface PullMessagesStepCardProps {
  dateValue: string;
  onDateChange: (value: string) => void;
  expectedRecords: string;
  onExpectedRecordsChange: (value: string) => void;
  onPull: () => void;
  isLoading: boolean;
  isComplete: boolean;
}

const PullMessagesStepCard = ({
  dateValue,
  onDateChange,
  expectedRecords,
  onExpectedRecordsChange,
  onPull,
  isLoading,
  isComplete,
}: PullMessagesStepCardProps) => {
  const disableButton = !dateValue || isLoading || isComplete;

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
        {isComplete ? (
          <span className={styles.statusBadge}>Completed</span>
        ) : null}
      </header>

      <div className={styles.cardContent}>
        <div className={styles.field}>
          <label className={styles.fieldLabel}>Date</label>
          <input
            className={styles.textInput}
            type="date"
            value={dateValue}
            onChange={(event) => onDateChange(event.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.fieldLabel}>
            Expected Number of Records (Optional)
          </label>
          <input
            className={styles.textInput}
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="e.g., 5000"
            value={expectedRecords}
            onChange={(event) => onExpectedRecordsChange(event.target.value)}
          />
        </div>
      </div>

      <div className={styles.buttonRow}>
        <button
          className={styles.primaryButton}
          disabled={disableButton}
          onClick={onPull}
          type="button"
        >
          {isLoading ? "Pulling..." : "Pull Messages"}
        </button>
      </div>
    </article>
  );
};

export default PullMessagesStepCard;
