import type { Evidence, SyntheticRule, TransferCase } from "../domain/types";

export const transferRule: SyntheticRule = {
  id: "TR-RULES-01",
  title: "Transfer packet checklist",
  requirements: [
    { id: "TR-RULES-01.signature", label: "Signed instruction required." },
    { id: "TR-RULES-01.registration", label: "Instruction and receiving registrations must match after trimming and case normalization." },
    { id: "TR-RULES-01.statement", label: "Statement must be within 90 calendar days of the fixed case date." },
    { id: "TR-RULES-01.review", label: "Missing or mismatched items require operations review." },
  ],
};

function makeTransfer(id: string, title: string, signed: boolean, receivingRegistration: string, statementDate: string | null): TransferCase {
  const instruction = { evidenceId: `${id}-E01`, signed, registration: "SYNTHETIC HOLDER A" };
  const receiving = { evidenceId: `${id}-E02`, registration: receivingRegistration };
  const statement = statementDate ? { evidenceId: `${id}-E03`, date: statementDate } : null;
  const evidence: Evidence[] = [
    { id: instruction.evidenceId, caseId: id, title: "Transfer instruction", kind: "Instruction", synthetic: true,
      fields: { "Instruction registration": instruction.registration, Signed: instruction.signed, "Recorded at": "2026-02-20T09:00:00Z" } },
    { id: receiving.evidenceId, caseId: id, title: "Receiving registration", kind: "Receiving record", synthetic: true,
      fields: { "Receiving registration": receiving.registration, "Recorded at": "2026-02-20T09:05:00Z" } },
  ];
  if (statement) evidence.push({
    id: statement.evidenceId, caseId: id, title: "Latest statement", kind: "Statement", synthetic: true,
    fields: { "Statement date": statement.date, "Holder": "SYNTHETIC HOLDER A" },
  });
  return {
    id, workflowId: "transfer", title,
    description: "Compare a structured transfer packet with a fictional checklist. No assets are moved.",
    caseDate: "2026-02-20", instruction, receiving, statement, evidence, rule: transferRule,
    missingEvidence: statement ? [] : [{ requirementId: "TR-RULES-01.statement", title: "Latest statement" }],
  };
}

export const transferCases: TransferCase[] = [
  makeTransfer("TR-101", "Complete packet", true, "SYNTHETIC HOLDER A", "2026-02-01"),
  makeTransfer("TR-102", "Registration differs", true, "SYNTHETIC HOLDER A TRUST", "2026-02-01"),
  makeTransfer("TR-103", "Missing required items", false, "SYNTHETIC HOLDER A", null),
];
