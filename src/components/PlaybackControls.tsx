import type { Dispatch } from "react";
import type { DemoAction, DemoState } from "../state/demoReducer";
import { Icon } from "./Icon";

export function PlaybackControls({ state, dispatch }: { state: DemoState; dispatch: Dispatch<DemoAction> }) {
  const replay = state.stepIndex === 5;
  return <div className="playback-controls" role="group" aria-label="Playback controls">
    <button className="control-button" disabled={state.stepIndex === 0} onClick={() => dispatch({ type: "previous" })}><Icon name="arrow-left" /><span>Previous</span></button>
    <button className="play-button" onClick={() => dispatch({ type: state.isPlaying ? "pause" : "play" })}>
      <Icon name={state.isPlaying ? "pause" : replay ? "reset" : "play"} />
      <span>{state.isPlaying ? "Pause" : replay ? "Replay" : "Play"}</span>
    </button>
    <button className="control-button" disabled={replay} onClick={() => dispatch({ type: "next" })}><span>Next</span><Icon name="arrow-right" /></button>
    <span className="control-separator" aria-hidden="true" />
    <button className="control-button reset-button" onClick={() => dispatch({ type: "reset" })}><Icon name="reset" /><span>Reset</span></button>
  </div>;
}
