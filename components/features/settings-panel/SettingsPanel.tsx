import EnvironmentCard from "@/components/features/settings-panel/EnvironmentCard";
import PipelineStatusBar from "@/components/features/settings-panel/PipelineStatusBar";
import ComputeParityStepCard from "@/components/features/settings-panel/steps/ComputeParityStepCard";
import LoadMessagesStepCard from "@/components/features/settings-panel/steps/LoadMessagesStepCard";
import ParseMessagesStepCard from "@/components/features/settings-panel/steps/ParseMessagesStepCard";
import PullMessagesStepCard from "@/components/features/settings-panel/steps/PullMessagesStepCard";
import useSettingsPipelineController from "@/lib/pipeline/useSettingsPipelineController";
import styles from "@/styles/SettingsPanel.module.css";

export interface SettingsPanelProps {
  onClose: () => void;
}

const SettingsPanel = ({ onClose }: SettingsPanelProps) => {
  const {
    envConfigs,
    pipelineStages,
    completedSteps,
    handleEnvironmentFieldChange,
    pullStep,
    loadStep,
    parseStep,
    parityStep,
  } = useSettingsPipelineController();

  return (
    <div className={styles.panel}>
      <header className={styles.header}>
        <div>
          <span className={styles.kicker}>Settings &amp; Orchestration</span>
          <h1 className={styles.title}>Control center for staged tests</h1>
          <p className={styles.subtitle}>
            Manage environment configuration and orchestrate the pipeline at a
            glance.
          </p>
        </div>
        <button className={styles.closeButton} onClick={onClose} type="button">
          Close
        </button>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Environment Configuration</h2>
          <p className={styles.sectionDescription}>
            Review connection details and prepare the environments before
            running pipelines.
          </p>
        </div>
        <div className={styles.environmentGrid}>
          {envConfigs.map((card) => (
            <EnvironmentCard
              key={card.id}
              {...card}
              onFieldChange={handleEnvironmentFieldChange}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <PipelineStatusBar
          completedCount={completedSteps}
          stages={pipelineStages}
        />
        <div className={styles.stepCards}>
          <PullMessagesStepCard
            dateValue={pullStep.dateValue}
            expectedRecords={pullStep.expectedRecords}
            isComplete={pullStep.isComplete}
            isLoading={pullStep.isLoading}
            onDateChange={pullStep.setDateValue}
            onExpectedRecordsChange={pullStep.setExpectedRecords}
            onPull={pullStep.onPull}
          />
          <LoadMessagesStepCard
            disabled={loadStep.disabled}
            isComplete={loadStep.isComplete}
            isLoading={loadStep.isLoading}
            onLoadBoth={loadStep.loadBoth}
            onLoadStable={loadStep.loadStable}
            onLoadUpgraded={loadStep.loadUpgraded}
          />
          <ParseMessagesStepCard
            disabled={parseStep.disabled}
            isComplete={parseStep.isComplete}
            isLoading={parseStep.isLoading}
            onParse={parseStep.onParse}
          />
          <ComputeParityStepCard
            disabled={parityStep.disabled}
            isComplete={parityStep.isComplete}
            isLoading={parityStep.isLoading}
            onCompute={parityStep.onCompute}
          />
        </div>
      </section>
    </div>
  );
};

export default SettingsPanel;
