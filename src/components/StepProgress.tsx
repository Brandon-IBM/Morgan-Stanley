import { steps } from "../domain/types";

export function StepProgress({ stepIndex, isPlaying }: { stepIndex: number; isPlaying: boolean }) {
  return <div className="step-progress">
    <div className="step-copy">
      <span role="status" aria-live="polite" aria-atomic="true"><span className="step-count">{stepIndex + 1} of 6</span><span aria-hidden="true"> · </span><strong>{steps[stepIndex].label}</strong></span>
      <span className="playback-state">{isPlaying ? "Playing" : stepIndex === 5 ? "Complete" : "Paused"}</span>
    </div>
    <ol className="step-track" aria-label="Workflow stages">
      {steps.map((step, index) => <li key={step.id} className={index <= stepIndex ? "reached" : ""} aria-current={index === stepIndex ? "step" : undefined}><span className="sr-only">{step.label}</span></li>)}
    </ol>
  </div>;
}
