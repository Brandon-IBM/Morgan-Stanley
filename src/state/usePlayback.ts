import { useEffect, type Dispatch } from "react";
import type { DemoAction, DemoState } from "./demoReducer";

export function usePlayback(state: DemoState, dispatch: Dispatch<DemoAction>) {
  useEffect(() => {
    if (!state.isPlaying || state.overlay !== "none" || state.stepIndex === 5) return;
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), 1800);
    return () => window.clearTimeout(timer);
  }, [state.isPlaying, state.stepIndex, state.overlay, state.caseId, state.workflowId, dispatch]);
}
