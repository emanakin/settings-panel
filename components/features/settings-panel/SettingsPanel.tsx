import { useCallback, useState } from "react";

import EnvironmentCard, {
  type EnvironmentCardFieldChange,
  type EnvironmentCardProps,
} from "@/components/features/settings-panel/EnvironmentCard";
import PipelineStatusBar from "@/components/features/settings-panel/PipelineStatusBar";
import ComputeParityStepCard from "@/components/features/settings-panel/steps/ComputeParityStepCard";
import LoadMessagesStepCard from "@/components/features/settings-panel/steps/LoadMessagesStepCard";
import ParseMessagesStepCard from "@/components/features/settings-panel/steps/ParseMessagesStepCard";
import PullMessagesStepCard from "@/components/features/settings-panel/steps/PullMessagesStepCard";
import styles from "@/styles/SettingsPanel.module.css";

export interface SettingsPanelProps {
  onClose: () => void;
}

const pipelineStages = ["Pull", "Load", "Parse", "Compare"];

// Static environment and pipeline data mirrors what is shown in the Figma mock.
const initialEnvironmentCards: EnvironmentCardProps[] = [
  {
    id: "stable",
    title: "Stable",
    sections: [
      {
        heading: "DB2",
        fields: [
          { label: "DATABASE", value: "WOIDB" },
          { label: "HOSTNAME", value: "cs4cftmdbu1.bns" },
          { label: "PORT", value: "20030" },
          { label: "PROTOCOL", value: "TCPIP" },
          { label: "UID", value: "ftmwoi" },
          { label: "PWD", value: "uses4bns" },
        ],
      },
      {
        heading: "MQ",
        fields: [
          { label: "MQ_STABLE_QMGR", value: '""' },
          { label: "MQ_STABLE_CHANNEL", value: '"WOI.ADM.SVRCONN"' },
          { label: "MQ_STABLE_CONN_NAME", value: '"cs4cftmapu1.bns(5000)"' },
          { label: "MQ_STABLE_USER", value: '""' },
          { label: "MQ_STABLE_PASSWORD", value: '""' },
        ],
      },
    ],
  },
  {
    id: "upgraded",
    title: "Upgraded",
    sections: [
      {
        heading: "DB2",
        fields: [
          { label: "DATABASE", value: "WOIDB" },
          { label: "HOSTNAME", value: "cs4cftmdbu1.bns" },
          { label: "PORT", value: "20030" },
          { label: "PROTOCOL", value: "TCPIP" },
          { label: "UID", value: "ftmwoi" },
          { label: "PWD", value: "uses4bns" },
        ],
      },
      {
        heading: "MQ",
        fields: [
          { label: "MQ_STABLE_QMGR", value: '""' },
          { label: "MQ_STABLE_CHANNEL", value: '"WOI.ADM.SVRCONN"' },
          { label: "MQ_STABLE_CONN_NAME", value: '"cs4cftmapu1.bns(5000)"' },
          { label: "MQ_STABLE_USER", value: '""' },
          { label: "MQ_STABLE_PASSWORD", value: '""' },
        ],
      },
    ],
  },
  {
    id: "prod",
    title: "Prod",
    badge: "Read Only",
    sections: [
      {
        heading: "DB2",
        fields: [
          { label: "DATABASE", value: "WOIDB" },
          { label: "HOSTNAME", value: "cs4cftmdbu1.bns" },
          { label: "PORT", value: "20030" },
          { label: "PROTOCOL", value: "TCPIP" },
          { label: "UID", value: "ftmwoi" },
          { label: "PWD", value: "uses4bns" },
        ],
      },
    ],
  },
];

const SettingsPanel = ({ onClose }: SettingsPanelProps) => {
  const [envConfigs, setEnvConfigs] = useState<EnvironmentCardProps[]>(
    initialEnvironmentCards
  );

  const handleEnvironmentFieldChange = useCallback(
    ({ cardId, sectionHeading, label, value }: EnvironmentCardFieldChange) => {
      setEnvConfigs((previousCards) =>
        previousCards.map((card) => {
          if (card.id !== cardId) {
            return card;
          }

          return {
            ...card,
            sections: card.sections.map((section) => {
              if (section.heading !== sectionHeading) {
                return section;
              }

              return {
                ...section,
                fields: section.fields.map((field) =>
                  field.label === label ? { ...field, value } : field
                ),
              };
            }),
          };
        })
      );
    },
    []
  );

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
        <PipelineStatusBar completedCount={0} stages={pipelineStages} />
        <div className={styles.stepCards}>
          <PullMessagesStepCard />
          <LoadMessagesStepCard />
          <ParseMessagesStepCard />
          <ComputeParityStepCard />
        </div>
      </section>
    </div>
  );
};

export default SettingsPanel;
