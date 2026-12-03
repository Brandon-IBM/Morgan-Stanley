import { officialStylesheet, officialWebsite, researchCheckedAt, researchReferences, workflowAssumptions } from "../data/researchReferences";
import { Dialog } from "./Dialog";
import { Icon } from "./Icon";

export function SourcesDialog({ onClose }: { onClose: () => void }) {
  return <Dialog labelledBy="sources-title" className="sources-dialog" onClose={onClose}>
    <div className="dialog-header"><h2 id="sources-title">Sources & assumptions</h2><button className="icon-button" aria-label="Close sources" onClick={onClose}><Icon name="close" size={20} /></button></div>
    <div className="sources-dialog-scroll">
      <p className="sources-lead">A conversation aid, not an approved implementation. Public references are not evidence that any synthetic case occurred.</p>
      <section><h3>Workflow assumptions</h3>{workflowAssumptions.map(item => <div className="assumption" key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}<p>Current platforms, ownership, bottlenecks, review processes and unmet demand are unknown. No partner feedback or integration permissions were supplied.</p></section>
      <section><h3>Synthetic demonstration rules</h3><p>All case names, dates, IDs, versions, excerpts and requirements are fictional. TR-RULES-01 uses a 90-day statement window; AI-RULES-01 uses a 0.95 Demo threshold; RH-RULES-01 checks internal routing, topic support and catalog versions. These are not Morgan Stanley policies.</p></section>
      <section><h3>Public references</h3><p className="verification-date">Checked {researchCheckedAt}. Accessibility, dates and relevant statements are assessed separately. All supplied links started as “Not independently verified.” Only actual checks changed the notes below.</p>
        <ol className="public-references">{researchReferences.map(item => <li key={item.id}>
          <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}<Icon name="external" size={13} /></a>
          <dl><div><dt>Access</dt><dd>{item.accessibility}</dd></div><div><dt>Date</dt><dd>{item.publicationDate}</dd></div><div><dt>Scope check</dt><dd>{item.verification}</dd></div></dl>
        </li>)}</ol>
      </section>
      <section><h3>Website color observations</h3><p><a href={officialWebsite.url} target="_blank" rel="noopener noreferrer">Official homepage</a>: {officialWebsite.verification}</p><p>Exact observed light-theme values in the <a href={officialStylesheet} target="_blank" rel="noopener noreferrer">official website CSS</a>: primary #2075cc; secondary #003061; text #00080f; muted #545663; surface #ffffff; canvas #f2f3f5; border #cdd1d7. These are website observations, not a verified brand standard. Semantic warning colors are demo-specific.</p></section>
    </div>
    <button className="return-button" onClick={onClose}><Icon name="arrow-left" />Return to demo</button>
  </Dialog>;
}
