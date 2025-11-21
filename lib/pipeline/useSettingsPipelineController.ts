import { useCallback, useMemo, useRef, useState } from "react";

import useCompareStore, { type EnvKey } from "@/lib/store/compareStore";
import type {
  EnvironmentCardConfig,
  EnvironmentCardFieldChange,
} from "@/lib/types/environment";

const pipelineStages = ["Pull", "Load", "Parse", "Compare"];

type StepKey = "pull" | "load" | "parse" | "compare";
type StepStatus = "locked" | "idle" | "loading" | "complete";

const initialEnvironmentCards: EnvironmentCardConfig[] = [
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

export const useSettingsPipelineController = () => {
  const { setDay, setEnvDay, loadEnv, recomputeMatches } = useCompareStore();

  const [envConfigs, setEnvConfigs] = useState<EnvironmentCardConfig[]>(
    initialEnvironmentCards
  );
  const [dateValue, setDateValue] = useState("");
  const [expectedRecords, setExpectedRecords] = useState("");
  const [stepState, setStepState] = useState<Record<StepKey, StepStatus>>({
    pull: "idle",
    load: "locked",
    parse: "locked",
    compare: "locked",
  });
  const loadedTargetsRef = useRef<Set<EnvKey>>(new Set());

  const completedSteps = useMemo(
    () =>
      Object.values(stepState).filter((status) => status === "complete").length,
    [stepState]
  );

  const updateStepState = useCallback((step: StepKey, status: StepStatus) => {
    setStepState((previous) => {
      const next = { ...previous, [step]: status };

      if (step === "pull" && status === "complete" && next.load === "locked") {
        next.load = "idle";
      }

      if (step === "load" && status === "complete" && next.parse === "locked") {
        next.parse = "idle";
      }

      if (
        step === "parse" &&
        status === "complete" &&
        next.compare === "locked"
      ) {
        next.compare = "idle";
      }

      return next;
    });
  }, []);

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

  const handlePullMessages = useCallback(async () => {
    if (!dateValue) {
      return;
    }

    updateStepState("pull", "loading");

    try {
      setDay(dateValue);
      setEnvDay("prod", dateValue);
      await loadEnv("prod");
      updateStepState("pull", "complete");
    } catch (error) {
      console.error("Failed to pull messages", error);
      updateStepState("pull", "idle");
    }
  }, [dateValue, loadEnv, setDay, setEnvDay, updateStepState]);

  const handleLoadTargets = useCallback(
    async (targets: EnvKey[]) => {
      if (stepState.pull !== "complete") {
        return;
      }

      updateStepState("load", "loading");
      try {
        await Promise.all(targets.map((env) => loadEnv(env)));
        const next = new Set(loadedTargetsRef.current);
        targets.forEach((target) => {
          if (target === "stable" || target === "upgraded") {
            next.add(target);
          }
        });

        loadedTargetsRef.current = next;

        const shouldComplete = next.has("stable") && next.has("upgraded");
        updateStepState("load", shouldComplete ? "complete" : "idle");
      } catch (error) {
        console.error("Failed to load environments", error);
        updateStepState("load", "idle");
      }
    },
    [loadEnv, stepState.pull, updateStepState]
  );

  const handleParse = useCallback(() => {
    if (stepState.load !== "complete") {
      return;
    }

    updateStepState("parse", "loading");
    try {
      recomputeMatches();
      updateStepState("parse", "complete");
    } catch (error) {
      console.error("Parser failed", error);
      updateStepState("parse", "idle");
    }
  }, [recomputeMatches, stepState.load, updateStepState]);

  const handleComputeParity = useCallback(() => {
    if (stepState.parse !== "complete") {
      return;
    }

    updateStepState("compare", "loading");
    try {
      recomputeMatches();
      updateStepState("compare", "complete");
    } catch (error) {
      console.error("Parity computation failed", error);
      updateStepState("compare", "idle");
    }
  }, [recomputeMatches, stepState.parse, updateStepState]);

  const isLoadDisabled = stepState.load === "locked";
  const isParseDisabled = stepState.parse === "locked";
  const isParityDisabled = stepState.compare === "locked";

  return {
    envConfigs,
    pipelineStages,
    completedSteps,
    handleEnvironmentFieldChange,
    pullStep: {
      dateValue,
      setDateValue,
      expectedRecords,
      setExpectedRecords,
      onPull: handlePullMessages,
      isLoading: stepState.pull === "loading",
      isComplete: stepState.pull === "complete",
    },
    loadStep: {
      disabled: isLoadDisabled,
      isLoading: stepState.load === "loading",
      isComplete: stepState.load === "complete",
      loadStable: () => handleLoadTargets(["stable"]),
      loadUpgraded: () => handleLoadTargets(["upgraded"]),
      loadBoth: () => handleLoadTargets(["stable", "upgraded"]),
    },
    parseStep: {
      disabled: isParseDisabled,
      isLoading: stepState.parse === "loading",
      isComplete: stepState.parse === "complete",
      onParse: handleParse,
    },
    parityStep: {
      disabled: isParityDisabled,
      isLoading: stepState.compare === "loading",
      isComplete: stepState.compare === "complete",
      onCompute: handleComputeParity,
    },
  };
};

export default useSettingsPipelineController;
