import { DEMO_GROUNDING_THRESHOLD } from "../data/aiRelease";
import type { AIReleaseCase, EvaluationResult, Finding } from "./types";

export function evaluateAIRelease(data: AIReleaseCase): EvaluationResult {
  const versionMatch = data.modelCard.version === data.evaluation.version;
  const groundingPass = data.evaluation.grounding >= DEMO_GROUNDING_THRESHOLD;
  const findings: Finding[] = [
    { id: `${data.id}-version`, label: "Model version match", status: versionMatch ? "pass" : "fail",
      evidenceIds: [data.modelCard.evidenceId, data.evaluation.evidenceId], requirementId: "AI-RULES-01.version",
      explanation: `Model card "${data.modelCard.version}"; evaluation report "${data.evaluation.version}". ${versionMatch ? "Versions match." : "Versions differ."}` },
    { id: `${data.id}-grounding`, label: "Grounding score", status: groundingPass ? "pass" : "fail",
      evidenceIds: [data.evaluation.evidenceId], requirementId: "AI-RULES-01.grounding",
      explanation: `${data.evaluation.grounding.toFixed(2)} ${groundingPass ? "meets" : "is below"} ${DEMO_GROUNDING_THRESHOLD.toFixed(2)} (Demo threshold).` },
    { id: `${data.id}-privacy`, label: "Privacy review", status: data.privacy ? "pass" : "missing",
      evidenceIds: data.privacy ? [data.privacy.evidenceId] : [], requirementId: "AI-RULES-01.privacy",
      explanation: data.privacy ? "Fictional privacy review artifact is present; presence is not release sign-off." : "Privacy review artifact is absent from this synthetic packet." },
    { id: `${data.id}-signoff`, label: "Reviewer sign-off", status: "pending", evidenceIds: [],
      requirementId: "AI-RULES-01.signoff", explanation: "Human-owned decision. Cannot be inferred from these checks." },
  ];
  const gaps = findings.filter(finding => finding.status === "fail" || finding.status === "missing");
  const requests = [
    ...(!versionMatch ? ["reconcile model versions"] : []),
    ...(!groundingPass ? [`address grounding ${data.evaluation.grounding.toFixed(2)} against the ${DEMO_GROUNDING_THRESHOLD.toFixed(2)} demo threshold`] : []),
    ...(!data.privacy ? ["attach the missing privacy review evidence"] : []),
  ];
  return {
    caseId: data.id, findings, boundary: "Release reviewer decision required",
    outcome: gaps.length ? "Hold for review" : "Packet complete; sign-off pending",
    proposedAction: requests.length
      ? `For ${data.id}, ${requests.join("; ")}. Hold the packet for human review. No release decision is made.`
      : `For ${data.id}, assemble the complete packet for the release reviewer. Sign-off remains pending; no release decision is made.`,
  };
}
