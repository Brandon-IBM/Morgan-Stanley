import { useMemo, useReducer } from "react";
import { CommandBar } from "../components/CommandBar";
import { DemoFrame } from "../components/DemoFrame";
import { Disclosure } from "../components/Disclosure";
import { DiscoveryDialog } from "../components/DiscoveryDialog";
import { SourcesDialog } from "../components/SourcesDialog";
import { workflows, evaluateCase } from "../data/workflows";
import { deriveVisibleState } from "../domain/deriveVisibleState";
import { demoReducer, initialState } from "../state/demoReducer";
import { usePlayback } from "../state/usePlayback";

export function App() {
  const [state, dispatch] = useReducer(demoReducer, initialState);
  usePlayback(state, dispatch);
  const workflow = workflows.find(item => item.id === state.workflowId)!;
  const caseData = workflow.cases.find(item => item.id === state.caseId)!;
  const evaluation = useMemo(() => evaluateCase(caseData), [caseData]);
  const visible = deriveVisibleState(caseData, evaluation, state.stepIndex);
  return <div className="app-shell">
    <CommandBar state={state} dispatch={dispatch} />
    <DemoFrame workflow={workflow} caseData={caseData} evaluation={evaluation} visible={visible} state={state} dispatch={dispatch} />
    <Disclosure />
    {state.overlay === "discovery" && <DiscoveryDialog onClose={() => dispatch({ type: "close-overlay" })} />}
    {state.overlay === "sources" && <SourcesDialog onClose={() => dispatch({ type: "close-overlay" })} />}
  </div>;
}
