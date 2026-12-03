import { Icon } from "./Icon";

export function HumanReviewBoundary({ boundary, terminal }: { boundary: string; terminal: boolean }) {
  return <aside className={`review-boundary ${terminal ? "terminal" : ""}`} aria-label="Human review boundary">
    <div className="review-heading"><Icon name="shield" size={19} /><span>{terminal ? "Human decision · required" : "Review boundary"}</span></div>
    <strong>{boundary}</strong>
    <p>{terminal ? "This demonstration ends here. The decision stays with the responsible reviewer." : "Checks inform a reviewer. They do not authorize action."}</p>
  </aside>;
}
