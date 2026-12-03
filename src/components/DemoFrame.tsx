import type { Dispatch } from "react";
import type { DemoCase, EvaluationResult, VisibleState, WorkflowDefinition } from "../domain/types";
import type { DemoAction, DemoState } from "../state/demoReducer";
import { SourcePanel } from "./SourcePanel";
import { CaseViewer } from "./CaseViewer";
import { FindingsPanel } from "./FindingsPanel";

export function DemoFrame({ workflow, caseData, evaluation, visible, state, dispatch }: {
  workflow: WorkflowDefinition; caseData: DemoCase; evaluation: EvaluationResult; visible: VisibleState; state: DemoState; dispatch: Dispatch<DemoAction>;
}) {
  const onEvidence = (evidenceId: string) => dispatch({ type: "evidence", evidenceId });
  return <main id="workflow-panel" role="tabpanel" aria-labelledby={`tab-${state.workflowId}`} tabIndex={0} className="workflow-region">
    <div className="frame-context"><span>{workflow.label}<span className="context-divider" aria-hidden="true">/</span><span className="context-subtitle">{workflow.subtitle}</span></span><span className="hypothesis-label">{workflow.id === "research-handoff" ? "Provisional hypothesis" : "Workflow hypothesis"}</span></div>
    <div className="demo-frame">
      <SourcePanel workflow={workflow} caseData={caseData} selectedEvidenceId={state.selectedEvidenceId} onCase={caseId => dispatch({ type: "case", caseId })} onEvidence={onEvidence} />
      <CaseViewer caseData={caseData} visible={visible} stepIndex={state.stepIndex} selectedEvidenceId={state.selectedEvidenceId} onEvidence={onEvidence} onReturn={() => dispatch({ type: "summary" })} />
      <FindingsPanel caseData={caseData} visible={visible} evaluation={evaluation} onEvidence={onEvidence} />
    </div>
  </main>;
}
