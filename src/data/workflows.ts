import type { DemoCase, EvaluationResult, WorkflowDefinition } from "../domain/types";
import { evaluateTransfer } from "../domain/evaluateTransfer";
import { evaluateAIRelease } from "../domain/evaluateAIRelease";
import { evaluateResearchHandoff } from "../domain/evaluateResearchHandoff";
import { transferCases } from "./transfer";
import { aiReleaseCases } from "./aiRelease";
import { researchCases } from "./researchHandoff";

export const workflows: WorkflowDefinition[] = [
  { id: "transfer", label: "Transfer exceptions", subtitle: "Compare a packet. Surface what needs review.", defaultCaseId: "TR-102", cases: transferCases },
  { id: "ai-release", label: "AI-release evidence", subtitle: "Assemble the evidence. Leave the decision to a reviewer.", defaultCaseId: "AI-202", cases: aiReleaseCases },
  { id: "research-handoff", label: "Research handoff", subtitle: "Check completeness. Never fill in unsupported content.", defaultCaseId: "RH-302", cases: researchCases },
];

export function evaluateCase(caseData: DemoCase): EvaluationResult {
  switch (caseData.workflowId) {
    case "transfer": return evaluateTransfer(caseData);
    case "ai-release": return evaluateAIRelease(caseData);
    case "research-handoff": return evaluateResearchHandoff(caseData);
  }
}
