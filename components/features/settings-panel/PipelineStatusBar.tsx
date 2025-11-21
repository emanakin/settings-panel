import styles from "../../../styles/PipelineStatusBar.module.css";

export interface PipelineStatusBarProps {
  stages: string[];
  completedCount: number;
}

const PipelineStatusBar = ({
  stages,
  completedCount,
}: PipelineStatusBarProps) => {
  const safeCompleted = Math.max(0, Math.min(completedCount, stages.length));
  const progress =
    stages.length === 0 ? 0 : (safeCompleted / stages.length) * 100;

  return (
    <section className={styles.container} aria-label="Pipeline progress">
      <div className={styles.header}>
        <h2 className={styles.title}>Step Pipeline</h2>
        <span className={styles.summary}>
          {safeCompleted} of {stages.length} steps completed
        </span>
      </div>
      <div className={styles.progressArea}>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressIndicator}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className={styles.stageLabels}>
          {stages.map((stage) => (
            <span className={styles.stageLabel} key={stage}>
              {stage}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PipelineStatusBar;
