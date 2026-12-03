import { Dialog } from "./Dialog";
import { Icon } from "./Icon";

const questions = [
  "Which workflow does your team own?",
  "What do current tools already cover?",
  "Where is evidence or coordination still missing?",
  "What small test would be useful?",
];

export function DiscoveryDialog({ onClose }: { onClose: () => void }) {
  return <Dialog labelledBy="discovery-title" className="discovery-dialog" onClose={onClose}>
    <div className="dialog-header"><h2 id="discovery-title">Let’s discuss</h2><button className="icon-button" aria-label="Close discovery" onClick={onClose}><Icon name="close" size={20} /></button></div>
    <ol className="discovery-questions">{questions.map((question, index) => <li key={question}><span className="mono">0{index + 1}</span><p>{question}</p></li>)}</ol>
    <button className="return-button" onClick={onClose}><Icon name="arrow-left" />Return to demo</button>
  </Dialog>;
}
