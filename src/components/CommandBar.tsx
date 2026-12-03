import type { Dispatch } from "react";
import type { DemoAction, DemoState } from "../state/demoReducer";
import { WorkflowTabs } from "./WorkflowTabs";
import { PlaybackControls } from "./PlaybackControls";
import { StepProgress } from "./StepProgress";
import { Icon } from "./Icon";

export function CommandBar({ state, dispatch }: { state: DemoState; dispatch: Dispatch<DemoAction> }) {
  return <header className="command-bar">
    <div className="identity-row flex items-center justify-between gap-4">
      <div className="identity flex items-center">
        <h1>Morgan Stanley</h1>
        <span className="identity-divider" aria-hidden="true" />
        <span className="descriptor">Workflow demonstration</span>
      </div>
      <div className="header-actions flex items-center gap-5">
        <button className="utility-link" onClick={event => { event.currentTarget.focus(); dispatch({ type: "overlay", overlay: "sources" }); }}>Sources & assumptions</button>
        <button className="discovery-button" onClick={event => { event.currentTarget.focus(); dispatch({ type: "overlay", overlay: "discovery" }); }}>Let’s discuss<Icon name="arrow-right" /></button>
      </div>
    </div>
    <WorkflowTabs selected={state.workflowId} onSelect={workflowId => dispatch({ type: "workflow", workflowId })} />
    <div className="transport-bar">
      <PlaybackControls state={state} dispatch={dispatch} />
      <StepProgress stepIndex={state.stepIndex} isPlaying={state.isPlaying} />
      <span className="local-mode"><span aria-hidden="true" />Local simulation</span>
    </div>
  </header>;
}
