import { useEffect, useRef } from "react";
import type { DemoCase, Evidence } from "../domain/types";
import { Icon } from "./Icon";

export function EvidenceViewer({ evidence, caseData, onReturn }: { evidence: Evidence | null; caseData: DemoCase; onReturn: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const id = evidence?.id ?? caseData.rule.id;
  useEffect(() => { heading.current?.focus(); }, [id]);
  return <div className="evidence-viewer">
    <button className="back-link" onClick={onReturn}><Icon name="arrow-left" />Case summary</button>
    <div className="document-heading">
      <span className="section-label">{evidence ? "Local source record" : "Synthetic demonstration rules"}</span>
      <h3 ref={heading} tabIndex={-1}>{evidence?.title ?? caseData.rule.title}</h3>
      <span className="mono document-id">{id}</span>
    </div>
    <div className="document-sheet">
      <div className="document-sheet-heading"><Icon name="file" /><span>{evidence?.kind ?? "Demo checklist"}</span><span className="synthetic-tag">Synthetic</span></div>
      {evidence ? <>
        <dl className="evidence-fields">
          <div><dt>Case reference</dt><dd className="mono">{evidence.caseId}</dd></div>
          {Object.entries(evidence.fields).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{typeof value === "boolean" ? value ? "Yes" : "No" : String(value)}</dd></div>)}
        </dl>
        {evidence.excerpt && <div className="excerpt"><span className="section-label">Synthetic excerpt</span><p>{evidence.excerpt}</p></div>}
      </> : <ol className="rule-list">{caseData.rule.requirements.map((rule, index) => <li key={rule.id}><span className="rule-number">0{index + 1}</span><div><p>{rule.label}</p><span className="mono source-id">{rule.id}</span></div></li>)}</ol>}
    </div>
    <p className="viewer-note">Local demonstration record. Not a real document or operating policy.</p>
  </div>;
}
