import { useRef } from "react";
import { workflows } from "../data/workflows";
import type { WorkflowId } from "../domain/types";

export function WorkflowTabs({ selected, onSelect }: { selected: WorkflowId; onSelect: (id: WorkflowId) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return <div className="workflow-tabs" role="tablist" aria-label="Workflows">
    {workflows.map((workflow, index) => <button
      key={workflow.id}
      ref={element => { refs.current[index] = element; }}
      type="button"
      role="tab"
      id={`tab-${workflow.id}`}
      aria-selected={selected === workflow.id}
      aria-controls="workflow-panel"
      tabIndex={selected === workflow.id ? 0 : -1}
      onClick={() => onSelect(workflow.id)}
      onKeyDown={event => {
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % workflows.length;
        else if (event.key === "ArrowLeft") next = (index + workflows.length - 1) % workflows.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = workflows.length - 1;
        else return;
        event.preventDefault();
        refs.current[next]?.focus();
        onSelect(workflows[next].id);
      }}
    ><span className="tab-number" aria-hidden="true">0{index + 1}</span>{workflow.label}
      {workflow.id === "research-handoff" && <span className="tab-note">Provisional</span>}
    </button>)}
  </div>;
}
