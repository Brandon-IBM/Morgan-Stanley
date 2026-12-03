import { useEffect, useRef } from "react";
import type { DemoCase, VisibleState } from "../domain/types";
import { steps } from "../domain/types";
import { Icon } from "./Icon";
import { EvidenceViewer } from "./EvidenceViewer";

interface Props {
  caseData: DemoCase;
  visible: VisibleState;
  stepIndex: number;
  selectedEvidenceId: string | null;
  onEvidence: (id: string) => void;
  onReturn: () => void;
}

function PacketFields({ caseData }: { caseData: DemoCase }) {
  switch (caseData.workflowId) {
    case "transfer": return <div className="packet-fields">
      <div className="comparison-pair"><span className="field-label">Instruction registration</span><q>{caseData.instruction?.registration ?? "Not supplied"}</q></div>
      <div className="comparison-connector" aria-hidden="true"><span /><span>compared with</span><span /></div>
      <div className="comparison-pair"><span className="field-label">Receiving registration</span><q>{caseData.receiving.registration}</q></div>
      <div className="packet-mini-grid"><div><span className="field-label">Instruction signature</span><strong>{caseData.instruction?.signed ? "Recorded" : "Missing"}</strong></div><div><span className="field-label">Latest statement</span><strong>{caseData.statement?.date ?? "Not supplied"}</strong></div></div>
    </div>;
    case "ai-release": return <div className="packet-fields">
      <div className="packet-mini-grid"><div><span className="field-label">Model card version</span><strong className="mono">{caseData.modelCard.version}</strong></div><div><span className="field-label">Evaluation version</span><strong className="mono">{caseData.evaluation.version}</strong></div></div>
      <div className="packet-mini-grid"><div><span className="field-label">Grounding score</span><strong>{caseData.evaluation.grounding.toFixed(2)}</strong></div><div><span className="field-label">Demo threshold</span><strong>0.95</strong></div></div>
      <div className="comparison-pair"><span className="field-label">Privacy review artifact</span><strong>{caseData.privacy ? "Present in packet" : "Not supplied"}</strong></div>
    </div>;
    case "research-handoff": return <div className="packet-fields">
      <div className="comparison-pair"><span className="field-label">Internal recipient role</span><strong>{caseData.recipientRole ?? "Not supplied"}</strong></div>
      <div className="topic-list"><span className="field-label">Requested topics</span>{caseData.topics.map((topic, index) => <div key={topic}><span className="mono">{String(index + 1).padStart(2, "0")}</span>{topic}</div>)}</div>
      <div className="packet-mini-grid"><div><span className="field-label">Linked excerpts</span><strong>{caseData.references.length}</strong></div><div><span className="field-label">Catalog</span><strong>Fixed synthetic versions</strong></div></div>
    </div>;
  }
}

export function CaseViewer({ caseData, visible, stepIndex, selectedEvidenceId, onEvidence, onReturn }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (selectedEvidenceId || !window.matchMedia("(min-width: 1101px) and (min-height: 601px)").matches) return;
    const scroller = scrollRef.current!;
    scroller.scrollTop = 0;
    if (stageRef.current && stepIndex > 0) {
      const overflow = stageRef.current.getBoundingClientRect().bottom - scroller.getBoundingClientRect().bottom;
      if (overflow > 0) scroller.scrollTop += overflow + 20;
    }
  }, [caseData.id, stepIndex, selectedEvidenceId]);
  const isRule = selectedEvidenceId === caseData.rule.id;
  const selectedEvidence = caseData.evidence.find(item => item.id === selectedEvidenceId);
  return <section className="case-panel panel" aria-labelledby="case-heading">
    <div className="panel-heading"><h2 id="case-heading">{selectedEvidenceId ? "Evidence viewer" : "Case workspace"}</h2><span className="synthetic-tag">Synthetic data</span></div>
    <div ref={scrollRef} className="panel-scroll case-scroll">
      {isRule || selectedEvidence
        ? <EvidenceViewer evidence={selectedEvidence ?? null} caseData={caseData} onReturn={onReturn} />
        : <>
          <div className="case-heading-row"><span className="eyebrow mono">{caseData.id}</span><span className="date-label">Fixed case date · {caseData.caseDate}</span></div>
          <h3 className="case-main-title">{caseData.title}</h3>
          <p className="case-description">{caseData.description}</p>
          <div className="packet-card">
            <div className="packet-card-heading"><Icon name="file" /><h4>{caseData.workflowId === "transfer" ? "Transfer packet" : caseData.workflowId === "ai-release" ? "Release review packet" : "Internal request packet"}</h4><span className="count-label">Read only</span></div>
            <PacketFields caseData={caseData} />
          </div>
          <div ref={stageRef} className="stage-content">
            <div className="stage-label"><span className="stage-number">{String(stepIndex + 1).padStart(2, "0")}</span><h4>{steps[stepIndex].label}</h4></div>
            {stepIndex === 0 && <p>Source records are loaded. Read the demo requirements before running checks.</p>}
            {stepIndex === 1 && <><p className="stage-intro">Fictional checklist · not Morgan Stanley policy</p><ul className="compact-requirements">{caseData.rule.requirements.map(item => <li key={item.id}>{item.label}</li>)}</ul><button className="text-link mono" onClick={() => onEvidence(caseData.rule.id)}>{caseData.rule.id}<Icon name="arrow-right" size={13} /></button></>}
            {stepIndex === 2 && <><p>{visible.outcome}</p><p className="stage-secondary">Checks compare the packet fields only. Findings appear on the right.</p></>}
            {stepIndex === 3 && <><p>Trace each finding to an available local record.</p><div className="evidence-chips">{caseData.evidence.map(item => <button key={item.id} className="evidence-link mono" onClick={() => onEvidence(item.id)}><Icon name="file" size={13} />{item.id}</button>)}</div>{caseData.missingEvidence.length > 0 && <p className="missing-caption">Missing requirements have no document link.</p>}</>}
            {visible.draft && <div className="draft-block"><span className="section-label">Proposed next action · local draft only</span><p>{visible.draft}</p></div>}
            {visible.isTerminal && <p className="discussion-cue"><Icon name="shield" />Ready for discussion</p>}
          </div>
        </>}
    </div>
    <div className="workspace-footnote"><span className="read-only-dot" aria-hidden="true" />{caseData.workflowId === "transfer" ? "No asset movement or client contact" : caseData.workflowId === "ai-release" ? "No evaluation execution or release approval" : "No research generation or publication"}</div>
  </section>;
}
