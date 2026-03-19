import { Sparkles, BookOpen, CheckCircle } from "lucide-react";
import "./TakeawayCard.css";

interface TakeawayCardProps {
  title?: string;
  reframedThought: string;
  lessonSummary: string;
  skillPracticed: string;
}

export function TakeawayCard({
  title = "Your Reframed Thought",
  reframedThought,
  lessonSummary,
  skillPracticed,
}: TakeawayCardProps) {
  return (
    <div className="takeaway-card">
      <div className="takeaway-header">
        <Sparkles size={20} className="takeaway-icon" />
        <span className="takeaway-title">{title}</span>
      </div>

      <blockquote className="takeaway-quote">"{reframedThought}"</blockquote>

      <div className="takeaway-learnings">
        <div className="takeaway-learning">
          <BookOpen size={16} />
          <div>
            <span className="takeaway-learning-label">You learned</span>
            <p className="takeaway-learning-text">{lessonSummary}</p>
          </div>
        </div>

        <div className="takeaway-learning">
          <CheckCircle size={16} />
          <div>
            <span className="takeaway-learning-label">You practiced</span>
            <p className="takeaway-learning-text">{skillPracticed}</p>
          </div>
        </div>
      </div>

      <p className="takeaway-hint">Screenshot this to remember your insight</p>
    </div>
  );
}
