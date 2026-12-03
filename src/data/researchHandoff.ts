import type { CatalogEntry, Evidence, ResearchHandoffCase, SyntheticRule } from "../domain/types";

export const researchRule: SyntheticRule = {
  id: "RH-RULES-01",
  title: "Internal handoff checklist",
  requirements: [
    { id: "RH-RULES-01.recipient", label: "Named internal recipient role required." },
    { id: "RH-RULES-01.topics", label: "Every requested topic must have a linked source excerpt." },
    { id: "RH-RULES-01.versions", label: "Referenced document versions must be current in the synthetic catalog." },
    { id: "RH-RULES-01.review", label: "Missing material or superseded references require analyst review." },
  ],
};

const catalog: CatalogEntry[] = [
  { documentId: "NOTE-04", currentVersion: "v1", title: "Funding assumptions note" },
  { documentId: "NOTE-07", currentVersion: "v2", title: "Sensitivity limits note" },
];

function makeResearch(id: string, title: string, variant: "complete" | "missing" | "superseded"): ResearchHandoffCase {
  const recipientRole = variant === "superseded" ? null : "Internal analyst";
  const topics = variant === "superseded" ? ["Sensitivity limits"] : ["Funding assumptions", "Sensitivity limits"];
  const references = variant === "superseded"
    ? [{ topic: "Sensitivity limits", evidenceId: `${id}-E02`, documentId: "NOTE-07", version: "v1" }]
    : [
      { topic: "Funding assumptions", evidenceId: `${id}-E02`, documentId: "NOTE-04", version: "v1" },
      ...(variant === "complete" ? [{ topic: "Sensitivity limits", evidenceId: `${id}-E03`, documentId: "NOTE-07", version: "v2" }] : []),
    ];
  const requestEvidenceId = `${id}-E01`;
  const catalogEvidenceId = `${id}-E04`;
  const evidence: Evidence[] = [
    { id: requestEvidenceId, caseId: id, title: "Internal request", kind: "Request", synthetic: true,
      fields: { "Recipient role": recipientRole ?? "Not supplied", "Requested topics": topics.join("; "), "Recorded at": "2026-02-20T10:00:00Z" } },
    ...references.map((ref): Evidence => ({
      id: ref.evidenceId, caseId: id, title: `${ref.documentId}-${ref.version}`, kind: "Synthetic excerpt", synthetic: true,
      fields: { Title: catalog.find(entry => entry.documentId === ref.documentId)!.title, Topic: ref.topic, "Document ID": ref.documentId, Version: ref.version },
      excerpt: ref.documentId === "NOTE-04"
        ? "This fictional note records the assumed funding inputs for an internal scenario. Inputs must be checked by the receiving analyst."
        : ref.version === "v1"
          ? "This fictional, superseded note uses a single sensitivity range. Consult the current catalog version before handoff."
          : "This fictional note separates baseline and stressed sensitivity ranges. The receiving analyst must verify the requested scope.",
    })),
    { id: catalogEvidenceId, caseId: id, title: "Fixture version catalog", kind: "Synthetic catalog", synthetic: true,
      fields: Object.fromEntries(catalog.map(entry => [entry.documentId, `${entry.currentVersion} · ${entry.title}`])) },
  ];
  return {
    id, workflowId: "research-handoff", title,
    description: "Check an internal request for supported topics and routing fields. No research or advice is generated.",
    caseDate: "2026-02-20", recipientRole, topics, requestEvidenceId, references, catalog, catalogEvidenceId,
    evidence, rule: researchRule,
    missingEvidence: variant === "missing" ? [{ requirementId: "RH-RULES-01.topics", title: "Sensitivity limits excerpt" }] : [],
  };
}

export const researchCases: ResearchHandoffCase[] = [
  makeResearch("RH-301", "Complete handoff packet", "complete"),
  makeResearch("RH-302", "Topic support missing", "missing"),
  makeResearch("RH-303", "Routing & version gaps", "superseded"),
];
