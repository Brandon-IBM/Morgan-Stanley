import type { EvaluationResult, Finding, ResearchHandoffCase } from "./types";

export function evaluateResearchHandoff(data: ResearchHandoffCase): EvaluationResult {
  const missingTopics = data.topics.filter(topic =>
    !data.references.some(ref => ref.topic === topic && data.evidence.some(item => item.id === ref.evidenceId && Boolean(item.excerpt))));
  const staleReferences = data.references.filter(ref =>
    !data.catalog.some(entry => entry.documentId === ref.documentId && entry.currentVersion === ref.version));
  const recipientPresent = Boolean(data.recipientRole?.trim());
  const findings: Finding[] = [
    { id: `${data.id}-recipient`, label: "Internal recipient", status: recipientPresent ? "pass" : "missing",
      evidenceIds: [data.requestEvidenceId], requirementId: "RH-RULES-01.recipient",
      explanation: recipientPresent ? `Recipient role: "${data.recipientRole}".` : "Internal recipient role is missing from the request." },
    { id: `${data.id}-topics`, label: "Topic support", status: missingTopics.length ? "missing" : "pass",
      evidenceIds: [data.requestEvidenceId, ...data.references.filter(ref => data.evidence.some(item => item.id === ref.evidenceId)).map(ref => ref.evidenceId)],
      requirementId: "RH-RULES-01.topics",
      explanation: missingTopics.length ? `Missing linked excerpt for: ${missingTopics.map(topic => `"${topic}"`).join(", ")}. Do not draft unsupported content.` : "Every requested topic has a linked synthetic excerpt." },
    { id: `${data.id}-versions`, label: "Current references", status: staleReferences.length ? "fail" : "pass",
      evidenceIds: [data.catalogEvidenceId, ...data.references.filter(ref => data.evidence.some(item => item.id === ref.evidenceId)).map(ref => ref.evidenceId)],
      requirementId: "RH-RULES-01.versions",
      explanation: staleReferences.length
        ? staleReferences.map(ref => `${ref.documentId}-${ref.version} is not current; catalog: ${data.catalog.find(entry => entry.documentId === ref.documentId)?.currentVersion ?? "not listed"}.`).join(" ")
        : "All referenced versions match the synthetic fixture catalog." },
  ];
  const requests = [
    ...(!recipientPresent ? ["name an internal recipient role"] : []),
    ...(missingTopics.length ? [`request excerpts for ${missingTopics.join(", ")}`] : []),
    ...(staleReferences.length ? [`replace superseded references (${staleReferences.map(ref => `${ref.documentId}-${ref.version}`).join(", ")}) with current catalog versions`] : []),
  ];
  return {
    caseId: data.id, findings, boundary: "Analyst review required",
    outcome: requests.length ? "Handoff requires analyst attention" : "Handoff packet complete; analyst review required",
    proposedAction: requests.length
      ? `For ${data.id}, ${requests.join("; ")}. Route to an analyst; do not draft unsupported content.`
      : `For ${data.id}, present the complete internal handoff packet for analyst review. Do not generate research, advice, or client communications.`,
  };
}
