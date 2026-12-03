import type { DemoCase, WorkflowDefinition } from "../domain/types";
import { Icon } from "./Icon";

interface Props {
  workflow: WorkflowDefinition;
  caseData: DemoCase;
  selectedEvidenceId: string | null;
  onCase: (id: string) => void;
  onEvidence: (id: string) => void;
}

export function SourcePanel({ workflow, caseData, selectedEvidenceId, onCase, onEvidence }: Props) {
  return <section className="source-panel panel" aria-labelledby="source-heading">
    <div className="panel-heading"><h2 id="source-heading">Cases & sources</h2><span className="count-label">03 cases</span></div>
    <div className="panel-scroll">
      <div className="section-label">Synthetic case files</div>
      <ul className="case-list">
        {workflow.cases.map((item, index) => <li key={item.id}>
          <button className={`case-button ${item.id === caseData.id ? "selected" : ""}`} aria-pressed={item.id === caseData.id} onClick={() => onCase(item.id)}>
            <span className="case-button-top"><span className="mono">{item.id}</span><span className="case-index">0{index + 1}{item.id === caseData.id ? " / Selected" : ""}</span></span>
            <span className="case-title">{item.title}</span>
          </button>
        </li>)}
      </ul>
      <div className="source-section">
        <div className="section-label source-label">Source records<span>{String(caseData.evidence.length).padStart(2, "0")}</span></div>
        <ul className="source-list">
          {caseData.evidence.map(item => <li key={item.id}>
            <button
              className={`source-button ${selectedEvidenceId === item.id ? "inspecting" : ""}`}
              aria-label={`${item.title} ${item.id}`}
              aria-current={selectedEvidenceId === item.id ? "true" : undefined}
              onClick={() => onEvidence(item.id)}
            >
              <span className="document-icon"><Icon name="file" size={17} /></span>
              <span><span className="source-title">{item.title}</span><span className="mono source-id">{item.id}</span></span>
              <Icon name="arrow-right" size={14} />
            </button>
          </li>)}
          {caseData.missingEvidence.map(item => <li className="missing-source" key={item.requirementId}>
            <Icon name="missing" /><span><span className="source-title">{item.title}</span><span className="source-id">Missing requirement · no artifact</span></span>
          </li>)}
        </ul>
      </div>
      <div className="checklist-source">
        <span className="section-label">Demo rulebook</span>
        <button className={`rule-button ${selectedEvidenceId === caseData.rule.id ? "inspecting" : ""}`} onClick={() => onEvidence(caseData.rule.id)} aria-current={selectedEvidenceId === caseData.rule.id ? "true" : undefined}>
          <Icon name="file" /><span className="mono">{caseData.rule.id}</span><Icon name="arrow-right" size={14} />
        </button>
        <p>Fictional requirements, not firm policy.</p>
      </div>
    </div>
  </section>;
}
