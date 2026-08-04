'use client';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import {
  engineReducer,
  initialEngineState,
  type EngineState,
  type RequestCategory,
} from '@/modules/company';
export type SimulationStatus = EngineState['status'];
export const simulationStages = [
  'Classify request',
  'Approve plan',
  'Process category workflow',
  'Ready for Owner Review',
] as const;
type Value = {
  state: EngineState;
  submit: (request: string) => void;
  override: (category: RequestCategory) => void;
  clarify: (answers: readonly string[], category: RequestCategory) => void;
  approvePlan: () => void;
  pause: () => void;
  resume: () => void;
  cancel: () => void;
  failTest: () => void;
  approve: () => void;
  requestChanges: (instruction?: string) => void;
  reject: () => void;
  reset: () => void;
};
const Context = createContext<Value | null>(null);
export function SimulationProvider({
  children,
  delay = 900,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const [state, dispatch] = useReducer(engineReducer, initialEngineState);
  useEffect(() => {
    if (state.status !== 'running' && state.status !== 'repairing') return;
    const timer = window.setTimeout(() => dispatch({ type: 'advance' }), delay);
    return () => window.clearTimeout(timer);
  }, [state.status, state.stageIndex, state.repairAttempts, delay]);
  const submit = useCallback(
    (request: string) => dispatch({ type: 'submit', request }),
    [],
  );
  const value = useMemo<Value>(
    () => ({
      state,
      submit,
      override: (category) => dispatch({ type: 'override', category }),
      clarify: (answers, category) =>
        dispatch({ type: 'clarify', answers, category }),
      approvePlan: () => dispatch({ type: 'approve_plan' }),
      pause: () => dispatch({ type: 'pause' }),
      resume: () => dispatch({ type: 'resume' }),
      cancel: () => dispatch({ type: 'cancel' }),
      failTest: () => dispatch({ type: 'fail_test' }),
      approve: () => dispatch({ type: 'approve_changes' }),
      requestChanges: (instruction) =>
        dispatch(
          instruction
            ? { type: 'request_changes', instruction }
            : { type: 'request_changes' },
        ),
      reject: () => dispatch({ type: 'reject' }),
      reset: () => dispatch({ type: 'reset' }),
    }),
    [state, submit],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useSimulation() {
  const value = useContext(Context);
  if (!value)
    throw new Error('useSimulation must be used within SimulationProvider');
  return value;
}
