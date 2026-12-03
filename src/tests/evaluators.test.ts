import { describe, expect, it } from "vitest";
import { workflows, evaluateCase } from "../data/workflows";
import { transferCases } from "../data/transfer";
import { aiReleaseCases } from "../data/aiRelease";
import { researchCases } from "../data/researchHandoff";
import { evaluateTransfer } from "../domain/evaluateTransfer";
import { evaluateAIRelease } from "../domain/evaluateAIRelease";
import { evaluateResearchHandoff } from "../domain/evaluateResearchHandoff";
import { deriveVisibleState } from "../domain/deriveVisibleState";

describe("all nine fictional case outcomes", () => {
  it.each([
    ["TR-101", ["pass", "pass", "pass"], "Checklist complete; staff review still required", "Operations review required"],
    ["TR-102", ["pass", "fail", "pass"], "Packet requires clarification", "Operations review required"],
    ["TR-103", ["missing", "pass", "missing"], "Packet requires clarification", "Operations review required"],
    ["AI-201", ["pass", "pass", "pass", "pending"], "Packet complete; sign-off pending", "Release reviewer decision required"],
    ["AI-202", ["pass", "pass", "missing", "pending"], "Hold for review", "Release reviewer decision required"],
    ["AI-203", ["fail", "fail", "pass", "pending"], "Hold for review", "Release reviewer decision required"],
    ["RH-301", ["pass", "pass", "pass"], "Handoff packet complete; analyst review required", "Analyst review required"],
    ["RH-302", ["pass", "missing", "pass"], "Handoff requires analyst attention", "Analyst review required"],
    ["RH-303", ["missing", "pass", "fail"], "Handoff requires analyst attention", "Analyst review required"],
  ])("%s computes findings and preserves a human boundary", (id, statuses, outcome, boundary) => {
    const data = workflows.flatMap(workflow => workflow.cases).find(item => item.id === id)!;
    const result = evaluateCase(data);
    expect(result.findings.map(item => item.status)).toEqual(statuses);
    expect(result.outcome).toBe(outcome);
    expect(result.boundary).toBe(boundary);
    expect(result.proposedAction).toContain(id);
    for (const finding of result.findings) {
      expect(data.rule.requirements.map(item => item.id)).toContain(finding.requirementId);
      for (const evidenceId of finding.evidenceIds) {
        expect(data.evidence.some(evidence => evidence.id === evidenceId)).toBe(true);
      }
    }
    expect(evaluateCase(structuredClone(data))).toEqual(result);
  });
});

describe("transfer comparisons", () => {
  it("quotes both registration values and drafts clarification", () => {
    const data = transferCases[1];
    const result = evaluateTransfer(data);
    expect(result.findings[1].explanation).toContain('"SYNTHETIC HOLDER A"');
    expect(result.findings[1].explanation).toContain('"SYNTHETIC HOLDER A TRUST"');
    expect(result.proposedAction).toContain("propose clarification");
  });

  it("normalizes whitespace and case, not internal words", () => {
    const data = structuredClone(transferCases[0]);
    data.receiving.registration = "  synthetic holder a  ";
    expect(evaluateTransfer(data).findings[1].status).toBe("pass");
    data.receiving.registration = "synthetic  holder a";
    expect(evaluateTransfer(data).findings[1].status).toBe("fail");
  });

  it.each([
    ["2025-11-22", "pass"],
    ["2025-11-21", "fail"],
    ["2026-02-20", "pass"],
    ["2026-02-21", "fail"],
  ])("uses calendar-day boundaries for statement %s", (date, expected) => {
    const data = structuredClone(transferCases[0]);
    data.statement!.date = date;
    expect(evaluateTransfer(data).findings[2].status).toBe(expected);
  });

  it("never fabricates an absent statement or instruction link", () => {
    const data = structuredClone(transferCases[2]);
    data.instruction = null;
    const result = evaluateTransfer(data);
    expect(result.findings[0].evidenceIds).toEqual([]);
    expect(result.findings[2].evidenceIds).toEqual([]);
    expect(result.proposedAction).toContain("request a signed instruction");
    expect(result.proposedAction).toContain("request the latest statement");
  });
});

describe("AI evidence comparisons", () => {
  it.each([[0.95, "pass"], [0.949, "fail"]])("checks the actual score %s at the inclusive demo threshold", (score, expected) => {
    const data = structuredClone(aiReleaseCases[0]);
    data.evaluation.grounding = score;
    const result = evaluateAIRelease(data);
    expect(result.findings[1].status).toBe(expected);
    expect(result.findings[3].status).toBe("pending");
    expect(result.findings[1].explanation).toContain("Demo threshold");
  });

  it("does not link a missing privacy document or infer sign-off", () => {
    const result = evaluateAIRelease(aiReleaseCases[1]);
    expect(result.findings[2].evidenceIds).toEqual([]);
    expect(result.findings[3].evidenceIds).toEqual([]);
    expect(result.proposedAction).toContain("attach the missing privacy review evidence");
  });

  it("populates the draft from both calculated failures", () => {
    const result = evaluateAIRelease(aiReleaseCases[2]);
    expect(result.proposedAction).toContain("reconcile model versions");
    expect(result.proposedAction).toContain("0.93");
  });
});

describe("research handoff completeness", () => {
  it("names unsupported topics without inventing an excerpt", () => {
    const data = researchCases[1];
    const result = evaluateResearchHandoff(data);
    expect(result.findings[1].explanation).toContain('"Sensitivity limits"');
    expect(result.proposedAction).toContain("do not draft unsupported content");
    expect(data.evidence.some(item => item.excerpt && item.fields.Topic === "Sensitivity limits")).toBe(false);
  });

  it("checks actual excerpts, not reference presence alone", () => {
    const data = structuredClone(researchCases[0]);
    delete data.evidence.find(item => item.id === data.references[0].evidenceId)!.excerpt;
    expect(evaluateResearchHandoff(data).findings[1].status).toBe("missing");
  });

  it("compares versions against the current catalog", () => {
    const data = structuredClone(researchCases[2]);
    const result = evaluateResearchHandoff(data);
    expect(result.findings[2].explanation).toContain("NOTE-07-v1");
    expect(result.findings[2].explanation).toContain("v2");
    data.catalog[1].currentVersion = "v1";
    expect(evaluateResearchHandoff(data).findings[2].status).toBe("pass");
    data.recipientRole = "  ";
    expect(evaluateResearchHandoff(data).findings[0].status).toBe("missing");
  });
});

describe("stage-derived state", () => {
  const data = transferCases[1];
  const evaluation = evaluateTransfer(data);
  it.each([0, 1])("keeps all outcomes pending before checks, step %s", step => {
    const visible = deriveVisibleState(data, evaluation, step);
    expect(visible.findings.every(item => item.status === "pending" && item.evidenceIds.length === 0)).toBe(true);
    expect(visible.outcome).toBeNull();
    expect(visible.draft).toBeNull();
  });

  it("reveals each stage and reverses without mutating the evaluation", () => {
    const initialEvaluation = structuredClone(evaluation);
    expect(deriveVisibleState(data, evaluation, 0).showRequirements).toBe(false);
    expect(deriveVisibleState(data, evaluation, 1).showRequirements).toBe(true);
    expect(deriveVisibleState(data, evaluation, 2).showEvidenceLinks).toBe(false);
    expect(deriveVisibleState(data, evaluation, 3).showEvidenceLinks).toBe(true);
    expect(deriveVisibleState(data, evaluation, 4).draft).toBe(evaluation.proposedAction);
    expect(deriveVisibleState(data, evaluation, 5).isTerminal).toBe(true);
    expect(deriveVisibleState(data, evaluation, 3).draft).toBeNull();
    expect(deriveVisibleState(data, evaluation, 1).findings.every(item => item.status === "pending")).toBe(true);
    expect(evaluation).toEqual(initialEvaluation);
  });
});
