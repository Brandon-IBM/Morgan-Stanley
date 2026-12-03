import type { DemoCase, EvaluationResult, VisibleState } from "./types";

export function deriveVisibleState(_caseData: DemoCase, evaluation: EvaluationResult, stepIndex: number): VisibleState {
  return {
    findings: evaluation.findings.map(finding => stepIndex >= 2 ? finding : {
      ...finding, status: "pending", explanation: "Not checked yet.", evidenceIds: [],
    }),
    showRequirements: stepIndex >= 1,
    showEvidenceLinks: stepIndex >= 3,
    draft: stepIndex >= 4 ? evaluation.proposedAction : null,
    outcome: stepIndex >= 2 ? evaluation.outcome : null,
    isTerminal: stepIndex === 5,
  };
}
