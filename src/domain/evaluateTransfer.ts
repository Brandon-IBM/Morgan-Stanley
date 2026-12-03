import type { EvaluationResult, Finding, TransferCase } from "./types";

export function evaluateTransfer(data: TransferCase): EvaluationResult {
  const normalize = (value: string) => value.trim().toUpperCase();
  const registrationsMatch = data.instruction !== null &&
    normalize(data.instruction.registration) === normalize(data.receiving.registration);
  const age = data.statement
    ? (Date.parse(`${data.caseDate}T00:00:00Z`) - Date.parse(`${data.statement.date}T00:00:00Z`)) / 86_400_000
    : null;
  const findings: Finding[] = [
    { id: `${data.id}-signature`, label: "Signed instruction",
      status: data.instruction?.signed ? "pass" : "missing",
      evidenceIds: data.instruction ? [data.instruction.evidenceId] : [],
      requirementId: "TR-RULES-01.signature",
      explanation: data.instruction?.signed ? "Signature recorded on the synthetic instruction." : "A signed instruction is missing." },
    { id: `${data.id}-registration`, label: "Registration match",
      status: !data.instruction ? "missing" : registrationsMatch ? "pass" : "fail",
      evidenceIds: [...(data.instruction ? [data.instruction.evidenceId] : []), data.receiving.evidenceId],
      requirementId: "TR-RULES-01.registration",
      explanation: !data.instruction ? "Instruction registration is unavailable." :
        `"${data.instruction.registration}" ${registrationsMatch ? "matches" : "does not match"} "${data.receiving.registration}" after trimming and case normalization.` },
    { id: `${data.id}-statement`, label: "Statement recency",
      status: age === null ? "missing" : age >= 0 && age <= 90 ? "pass" : "fail",
      evidenceIds: data.statement ? [data.statement.evidenceId] : [],
      requirementId: "TR-RULES-01.statement",
      explanation: age === null ? "Latest statement is missing." : `Statement dated ${data.statement!.date}; ${age} calendar days before ${data.caseDate}. Demo limit: 90 days; future dates do not pass.` },
  ];
  const gaps = findings.filter(finding => finding.status !== "pass");
  const requests = [
    ...(!data.instruction?.signed ? ["request a signed instruction"] : []),
    ...(!registrationsMatch ? ["propose clarification of the instruction and receiving registrations"] : []),
    ...(age === null ? ["request the latest statement"] : age < 0 || age > 90 ? ["request a statement within the 90-day demo window"] : []),
  ];
  return {
    caseId: data.id, findings, boundary: "Operations review required",
    outcome: gaps.length ? "Packet requires clarification" : "Checklist complete; staff review still required",
    proposedAction: requests.length
      ? `For ${data.id}, ${requests.join("; ")}. Route the local draft to operations review. Do not submit a transfer or contact a client.`
      : `For ${data.id}, present the complete checklist to operations for staff review. Do not submit a transfer.`,
  };
}
