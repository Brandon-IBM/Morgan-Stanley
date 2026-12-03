import type { AIReleaseCase, Evidence, SyntheticRule } from "../domain/types";

export const DEMO_GROUNDING_THRESHOLD = 0.95;
export const aiReleaseRule: SyntheticRule = {
  id: "AI-RULES-01",
  title: "Release evidence checklist",
  requirements: [
    { id: "AI-RULES-01.version", label: "Model versions must match across model card and evaluation report." },
    { id: "AI-RULES-01.grounding", label: `Grounding score must meet ${DEMO_GROUNDING_THRESHOLD.toFixed(2)} (Demo threshold).` },
    { id: "AI-RULES-01.privacy", label: "Privacy review must be present." },
    { id: "AI-RULES-01.signoff", label: "Reviewer sign-off is human-owned; passing checks cannot infer it." },
  ],
};

function makeAI(id: string, title: string, evalVersion: string, grounding: number, hasPrivacy: boolean): AIReleaseCase {
  const modelCard = { evidenceId: `${id}-E01`, version: "demo-v2.1" };
  const evaluation = { evidenceId: `${id}-E02`, version: evalVersion, grounding };
  const privacy = hasPrivacy ? { evidenceId: `${id}-E03`, status: "Fictional review recorded" } : null;
  const evidence: Evidence[] = [
    { id: modelCard.evidenceId, caseId: id, title: "Model card", kind: "Model card", synthetic: true,
      fields: { "Model version": modelCard.version, "Artifact date": "2026-02-18", "Use": "Fictional internal retrieval" } },
    { id: evaluation.evidenceId, caseId: id, title: "Evaluation report", kind: "Evaluation", synthetic: true,
      fields: { "Model version": evaluation.version, "Grounding score": evaluation.grounding, "Demo threshold": DEMO_GROUNDING_THRESHOLD, "Artifact date": "2026-02-19" } },
  ];
  if (privacy) evidence.push({
    id: privacy.evidenceId, caseId: id, title: "Privacy review", kind: "Review record", synthetic: true,
    fields: { Status: privacy.status, "Artifact date": "2026-02-19", Scope: "Synthetic fixture only; not release sign-off" },
  });
  return {
    id, workflowId: "ai-release", title,
    description: "Assemble existing fictional artifacts for a reviewer. No model evaluation or release decision is performed.",
    caseDate: "2026-02-20", modelCard, evaluation, privacy, evidence, rule: aiReleaseRule,
    missingEvidence: privacy ? [] : [{ requirementId: "AI-RULES-01.privacy", title: "Privacy review" }],
  };
}

export const aiReleaseCases: AIReleaseCase[] = [
  makeAI("AI-201", "Complete review packet", "demo-v2.1", 0.97, true),
  makeAI("AI-202", "Privacy evidence absent", "demo-v2.1", 0.97, false),
  makeAI("AI-203", "Version & score differ", "demo-v2.0", 0.93, true),
];
