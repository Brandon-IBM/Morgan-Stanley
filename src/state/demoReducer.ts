import { workflows } from "../data/workflows";
import type { WorkflowId } from "../domain/types";

export interface DemoState {
  workflowId: WorkflowId;
  caseId: string;
  stepIndex: number;
  isPlaying: boolean;
  selectedEvidenceId: string | null;
  overlay: "none" | "discovery" | "sources";
}

export type DemoAction =
  | { type: "workflow"; workflowId: WorkflowId }
  | { type: "case"; caseId: string }
  | { type: "play" | "pause" | "next" | "previous" | "reset" | "tick" | "close-overlay" | "summary" }
  | { type: "evidence"; evidenceId: string }
  | { type: "overlay"; overlay: "discovery" | "sources" };

export const initialState: DemoState = {
  workflowId: "transfer", caseId: "TR-102", stepIndex: 0,
  isPlaying: false, selectedEvidenceId: null, overlay: "none",
};

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "workflow": {
      const workflow = workflows.find(item => item.id === action.workflowId)!;
      return { ...initialState, workflowId: workflow.id, caseId: workflow.defaultCaseId };
    }
    case "case": {
      if (!workflows.find(item => item.id === state.workflowId)!.cases.some(item => item.id === action.caseId)) return state;
      return { ...state, caseId: action.caseId, stepIndex: 0, isPlaying: false, selectedEvidenceId: null };
    }
    case "play": return state.overlay !== "none" ? state : {
      ...state, isPlaying: true, stepIndex: state.stepIndex === 5 ? 0 : state.stepIndex,
      selectedEvidenceId: null,
    };
    case "pause": return { ...state, isPlaying: false };
    case "tick": return !state.isPlaying || state.overlay !== "none" ? state : {
      ...state, stepIndex: Math.min(5, state.stepIndex + 1), isPlaying: state.stepIndex < 4,
    };
    case "next": return { ...state, stepIndex: Math.min(5, state.stepIndex + 1), isPlaying: false };
    case "previous": return { ...state, stepIndex: Math.max(0, state.stepIndex - 1), isPlaying: false };
    case "reset": return { ...state, stepIndex: 0, isPlaying: false, selectedEvidenceId: null };
    case "evidence": return { ...state, selectedEvidenceId: action.evidenceId, isPlaying: false };
    case "summary": return { ...state, selectedEvidenceId: null, isPlaying: false };
    case "overlay": return { ...state, overlay: action.overlay, isPlaying: false };
    case "close-overlay": return { ...state, overlay: "none", isPlaying: false };
  }
}
