import { describe, expect, it } from "vitest";
import { demoReducer, initialState, type DemoState } from "../state/demoReducer";

const active: DemoState = { ...initialState, stepIndex: 3, isPlaying: true, selectedEvidenceId: "TR-102-E01" };

describe("playback reducer", () => {
  it("starts on the featured exception, paused at intake", () => {
    expect(initialState).toMatchObject({ workflowId: "transfer", caseId: "TR-102", stepIndex: 0, isPlaying: false, selectedEvidenceId: null, overlay: "none" });
  });

  it("moves exactly one step with manual controls and pauses", () => {
    expect(demoReducer(active, { type: "next" })).toMatchObject({ stepIndex: 4, isPlaying: false });
    expect(demoReducer(active, { type: "previous" })).toMatchObject({ stepIndex: 2, isPlaying: false });
    expect(demoReducer(initialState, { type: "previous" }).stepIndex).toBe(0);
    expect(demoReducer({ ...active, stepIndex: 5 }, { type: "next" }).stepIndex).toBe(5);
  });

  it("only ticks while playing and stops at Human review", () => {
    expect(demoReducer(initialState, { type: "tick" })).toEqual(initialState);
    const penultimate = demoReducer(active, { type: "tick" });
    expect(penultimate).toMatchObject({ stepIndex: 4, isPlaying: true });
    const terminal = demoReducer(penultimate, { type: "tick" });
    expect(terminal).toMatchObject({ stepIndex: 5, isPlaying: false });
    expect(demoReducer(terminal, { type: "tick" })).toEqual(terminal);
    expect(demoReducer(terminal, { type: "play" })).toMatchObject({ stepIndex: 0, isPlaying: true, selectedEvidenceId: null });
  });

  it("pauses and resumes the current stage", () => {
    const paused = demoReducer(active, { type: "pause" });
    expect(paused).toMatchObject({ stepIndex: 3, isPlaying: false });
    expect(demoReducer(paused, { type: "play" })).toMatchObject({ stepIndex: 3, isPlaying: true });
  });

  it("resets the current case, not the workflow default", () => {
    expect(demoReducer({ ...active, caseId: "TR-103" }, { type: "reset" })).toMatchObject({ caseId: "TR-103", stepIndex: 0, isPlaying: false, selectedEvidenceId: null });
  });

  it.each([["ai-release", "AI-202"], ["research-handoff", "RH-302"], ["transfer", "TR-102"]] as const)("resets on switch to %s", (workflowId, caseId) => {
    expect(demoReducer(active, { type: "workflow", workflowId })).toEqual({ ...initialState, workflowId, caseId });
  });

  it("resets case selection and rejects a case from another workflow", () => {
    expect(demoReducer(active, { type: "case", caseId: "TR-101" })).toMatchObject({ caseId: "TR-101", stepIndex: 0, isPlaying: false, selectedEvidenceId: null });
    expect(demoReducer(active, { type: "case", caseId: "AI-201" })).toEqual(active);
  });

  it("evidence inspection and summary pause without changing the step", () => {
    const inspecting = demoReducer(active, { type: "evidence", evidenceId: "TR-102-E02" });
    expect(inspecting).toMatchObject({ stepIndex: 3, isPlaying: false, selectedEvidenceId: "TR-102-E02" });
    expect(demoReducer(inspecting, { type: "summary" })).toMatchObject({ stepIndex: 3, selectedEvidenceId: null, isPlaying: false });
  });

  it.each(["discovery", "sources"] as const)("preserves state through %s without resuming", overlay => {
    const opened = demoReducer(active, { type: "overlay", overlay });
    expect(opened).toEqual({ ...active, overlay, isPlaying: false });
    expect(demoReducer(opened, { type: "play" })).toEqual(opened);
    expect(demoReducer({ ...opened, isPlaying: true }, { type: "tick" }).stepIndex).toBe(3);
    expect(demoReducer(opened, { type: "close-overlay" })).toEqual({ ...active, isPlaying: false });
  });
});
