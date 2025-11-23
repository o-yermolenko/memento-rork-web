import './TopicCard.css';

interface TopicCardProps {
  emoji: string;
  title: string;
  description: string;
}

export function TopicCard({ emoji, title, description }: TopicCardProps) {
  return (
    <div className="topic-card">
      <span className="topic-card__emoji">{emoji}</span>
      <div className="topic-card__content">
        <h3 className="topic-card__title">{title}</h3>
        <p className="topic-card__description">{description}</p>
      </div>
    </div>
  );
}

