import { create } from "zustand";

export type EnvKey = "stable" | "upgraded" | "prod";

export interface OutboundTxm {
  id: number;
  uid: string;
}

export interface MasterRun {
  id: number;
  uid: string;
  outbounds: OutboundTxm[];
}

export interface MatchedRun {
  masterUID: string;
  parity: number;
  status: "matched" | "mismatch" | "missing";
}

export interface EnvSummary {
  totalMasters: number;
  totalOutbounds: number;
  avgParity: number;
  matched: number;
  mismatched: number;
  missing: number;
}

export interface EnvState {
  day: string;
  loading: boolean;
  error?: string;
  runs: MasterRun[];
  selectedMasterId?: number;
}

export interface CompareState {
  stable: EnvState;
  upgraded: EnvState;
  prod: EnvState;
  selectedMasterUID?: string;
  selectedOutboundUID?: string;
  matched?: MatchedRun[];
  summary?: { stable: EnvSummary; upgraded: EnvSummary };

  setDay: (day: string) => void;
  setEnvDay: (env: EnvKey, day: string) => void;
  loadEnv: (env: EnvKey) => Promise<void>;
  selectMaster: (env: EnvKey, id?: number) => void;
  getSelectedMaster: (env: EnvKey) => MasterRun | undefined;

  selectMasterMirrored: (fromEnv: EnvKey, masterId: number) => void;
  selectOutboundMirrored: (fromEnv: EnvKey, outboundId: number) => void;

  recomputeMatches: () => void;
  findMasterByUID: (
    env: EnvKey,
    uid: string | undefined
  ) => MasterRun | undefined;
  findOutboundByUID: (env: EnvKey, uid: string) => OutboundTxm | undefined;
}

const initEnv = (day = ""): EnvState => ({ day, loading: false, runs: [] });

export const useCompareStore = create<CompareState>((set, get) => ({
  stable: initEnv(),
  upgraded: initEnv(),
  prod: initEnv(),
  selectedMasterUID: undefined,
  selectedOutboundUID: undefined,
  matched: undefined,
  summary: undefined,

  setDay(day) {
    set({
      stable: { ...get().stable, day, selectedMasterId: undefined },
      upgraded: { ...get().upgraded, day, selectedMasterId: undefined },
    });
  },

  setEnvDay(env, day) {
    set({
      [env]: { ...get()[env], day, selectedMasterId: undefined },
    } as Record<EnvKey, EnvState>);
  },

  async loadEnv(env) {
    const envState = get()[env];
    if (!envState.day) {
      return;
    }

    set({
      [env]: { ...envState, loading: true, error: undefined },
    } as Record<EnvKey, EnvState>);

    try {
      const data = await mockFetchMasters(env, envState.day);
      const nextSelected = data.runs.some(
        (run) => run.id === envState.selectedMasterId
      )
        ? envState.selectedMasterId
        : undefined;

      set({
        [env]: {
          ...envState,
          loading: false,
          error: undefined,
          runs: data.runs,
          selectedMasterId: nextSelected,
        },
      } as Record<EnvKey, EnvState>);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to load environment";
      set({
        [env]: { ...envState, loading: false, error: message },
      } as Record<EnvKey, EnvState>);
    }
  },

  selectMaster(env, id) {
    const envState = get()[env];
    set({
      [env]: { ...envState, selectedMasterId: id },
    } as Record<EnvKey, EnvState>);
  },

  getSelectedMaster(env) {
    const { runs, selectedMasterId } = get()[env];
    return runs.find((run) => run.id === selectedMasterId);
  },

  findMasterByUID(env, uid) {
    if (!uid) {
      return undefined;
    }
    return get()[env].runs.find((run) => run.uid === uid);
  },

  findOutboundByUID(env, uid) {
    const runs = get()[env].runs;
    for (const run of runs) {
      const outbound = run.outbounds.find((o) => o.uid === uid);
      if (outbound) {
        return outbound;
      }
    }
    return undefined;
  },

  selectMasterMirrored(fromEnv, masterId) {
    const state = get();
    const source = state[fromEnv];
    const master = source.runs.find((run) => run.id === masterId);
    if (!master) {
      return;
    }

    set({ selectedMasterUID: master.uid, selectedOutboundUID: undefined });

    (["stable", "upgraded"] as EnvKey[]).forEach((env) => {
      const match = state.findMasterByUID(env, master.uid);
      set({
        [env]: { ...state[env], selectedMasterId: match?.id },
      } as Record<EnvKey, EnvState>);
    });
  },

  selectOutboundMirrored(fromEnv, outboundId) {
    const state = get();
    const masterUID = state.selectedMasterUID;
    if (!masterUID) {
      return;
    }

    const sourceMaster = state[fromEnv].runs.find(
      (run) => run.uid === masterUID
    );
    const sourceOutbound = sourceMaster?.outbounds.find(
      (outbound) => outbound.id === outboundId
    );

    if (sourceOutbound) {
      set({ selectedOutboundUID: sourceOutbound.uid });
    }
  },

  recomputeMatches() {
    const { stable, upgraded } = get();

    if (!stable.runs.length || !upgraded.runs.length) {
      set({ matched: undefined, summary: undefined });
      return;
    }

    const matched = mockMatchMasters(stable.runs, upgraded.runs);
    const totalMasters = stable.runs.length;
    const totalOutbounds = stable.runs.reduce(
      (acc, run) => acc + run.outbounds.length,
      0
    );

    const avgParity = matched.length
      ? Math.round(
          matched.reduce((acc, item) => acc + item.parity, 0) / matched.length
        )
      : 0;

    const statusCounts = matched.reduce(
      (acc, item) => {
        acc[item.status] += 1;
        return acc;
      },
      { matched: 0, mismatch: 0, missing: 0 }
    );

    const rollup: EnvSummary = {
      totalMasters,
      totalOutbounds,
      avgParity,
      matched: statusCounts.matched,
      mismatched: statusCounts.mismatch,
      missing: statusCounts.missing,
    };

    set({
      matched,
      summary: { stable: rollup, upgraded: rollup },
    });
  },
}));

export default useCompareStore;

interface FetchMastersResponse {
  runs: MasterRun[];
}

const mockFetchMasters = async (
  env: EnvKey,
  day: string
): Promise<FetchMastersResponse> => {
  // Placeholder for backend integration. Replace with fetchMasters(env, day).
  await new Promise((resolve) => setTimeout(resolve, 400));
  const baseId = env === "stable" ? 1000 : env === "upgraded" ? 2000 : 3000;

  const runs: MasterRun[] = Array.from({ length: 3 }, (_, index) => ({
    id: baseId + index,
    uid: `${env}-${day}-${index}`,
    outbounds: Array.from({ length: 2 }, (__, idx) => ({
      id: baseId + index * 10 + idx,
      uid: `${env}-out-${day}-${index}-${idx}`,
    })),
  }));

  return { runs };
};

const mockMatchMasters = (
  stableRuns: MasterRun[],
  upgradedRuns: MasterRun[]
) => {
  const shortest = Math.min(stableRuns.length, upgradedRuns.length);

  return Array.from({ length: shortest }, (_, index) => {
    const stableRun = stableRuns[index];
    return {
      masterUID: stableRun.uid,
      parity: 90 + (index % 10),
      status: "matched" as const,
    };
  });
};
