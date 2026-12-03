export type WorkflowId = "transfer" | "ai-release" | "research-handoff";
export type CheckStatus = "pass" | "fail" | "missing" | "pending";
export type StepId = "intake" | "requirements" | "checks" | "evidence" | "draft" | "review";

export interface Evidence {
  id: string;
  caseId: string;
  title: string;
  kind: string;
  synthetic: true;
  fields: Record<string, string | number | boolean>;
  excerpt?: string;
}

export interface Requirement {
  id: string;
  label: string;
}

export interface SyntheticRule {
  id: string;
  title: string;
  requirements: Requirement[];
}

export interface MissingRequirement {
  requirementId: string;
  title: string;
}

interface CaseBase {
  id: string;
  title: string;
  description: string;
  caseDate: string;
  evidence: Evidence[];
  rule: SyntheticRule;
  missingEvidence: MissingRequirement[];
}

export interface TransferCase extends CaseBase {
  workflowId: "transfer";
  instruction: { evidenceId: string; signed: boolean; registration: string } | null;
  receiving: { evidenceId: string; registration: string };
  statement: { evidenceId: string; date: string } | null;
}

export interface AIReleaseCase extends CaseBase {
  workflowId: "ai-release";
  modelCard: { evidenceId: string; version: string };
  evaluation: { evidenceId: string; version: string; grounding: number };
  privacy: { evidenceId: string; status: string } | null;
}

export interface CatalogEntry {
  documentId: string;
  currentVersion: string;
  title: string;
}

export interface ResearchHandoffCase extends CaseBase {
  workflowId: "research-handoff";
  recipientRole: string | null;
  topics: string[];
  requestEvidenceId: string;
  references: { topic: string; evidenceId: string; documentId: string; version: string }[];
  catalog: CatalogEntry[];
  catalogEvidenceId: string;
}

export type DemoCase = TransferCase | AIReleaseCase | ResearchHandoffCase;

export interface Finding {
  id: string;
  label: string;
  status: CheckStatus;
  evidenceIds: string[];
  requirementId: string;
  explanation: string;
}

export interface EvaluationResult {
  caseId: string;
  findings: Finding[];
  proposedAction: string;
  outcome: string;
  boundary: string;
}

export interface VisibleState {
  findings: Finding[];
  showRequirements: boolean;
  showEvidenceLinks: boolean;
  draft: string | null;
  outcome: string | null;
  isTerminal: boolean;
}

export interface WorkflowDefinition {
  id: WorkflowId;
  label: string;
  subtitle: string;
  defaultCaseId: string;
  cases: DemoCase[];
}

export const steps: { id: StepId; label: string }[] = [
  { id: "intake", label: "Load case" },
  { id: "requirements", label: "Read requirements" },
  { id: "checks", label: "Run checks" },
  { id: "evidence", label: "Link evidence" },
  { id: "draft", label: "Draft next action" },
  { id: "review", label: "Human review" },
];
