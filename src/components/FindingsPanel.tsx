import type { CheckStatus, DemoCase, EvaluationResult, VisibleState } from "../domain/types";
import { HumanReviewBoundary } from "./HumanReviewBoundary";
import { Icon } from "./Icon";

const statusLabels: Record<CheckStatus, string> = { pass: "Pass", fail: "Failed", missing: "Missing", pending: "Pending" };
const statusIcons = { pass: "check", fail: "alert", missing: "missing", pending: "clock" } as const;

export function FindingsPanel({ caseData, visible, evaluation, onEvidence }: { caseData: DemoCase; visible: VisibleState; evaluation: EvaluationResult; onEvidence: (id: string) => void }) {
  const issueCount = visible.findings.filter(item => item.status === "missing" || item.status === "fail").length;
  return <section className="findings-panel panel" aria-labelledby="findings-heading">
    <div className="panel-heading"><h2 id="findings-heading">Checks & findings</h2><span className="count-label">{visible.outcome ? `${issueCount} ${issueCount === 1 ? "gap" : "gaps"}` : "Not run"}</span></div>
    <div className="panel-scroll findings-scroll">
      <div className="findings-intro"><span className="section-label">Checklist results</span><span className="count-label">{visible.findings.length} checks</span></div>
      <ul className="findings-list">
        {visible.findings.map(finding => <li key={finding.id} className={`finding status-${finding.status}`}>
          <div className="finding-title"><span className="status-icon"><Icon name={statusIcons[finding.status]} /></span><h3>{finding.label}</h3><span className="status-label">{statusLabels[finding.status]}</span></div>
          <p>{finding.explanation}</p>
          {visible.showRequirements && <button className="finding-rule mono" onClick={() => onEvidence(caseData.rule.id)} aria-label={`View rule ${finding.requirementId}`}>{finding.requirementId}<Icon name="external" size={10} /></button>}
          {visible.showEvidenceLinks && finding.evidenceIds.length > 0 && <div className="finding-evidence">{finding.evidenceIds.map(id => <button className="evidence-link mono" key={id} onClick={() => onEvidence(id)}>{id}</button>)}</div>}
          {visible.showEvidenceLinks && finding.status === "missing" && <span className="no-artifact">Missing item is not a source record.</span>}
        </li>)}
      </ul>
    </div>
    <HumanReviewBoundary boundary={evaluation.boundary} terminal={visible.isTerminal} />
  </section>;
}
