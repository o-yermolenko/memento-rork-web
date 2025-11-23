import './Section.css';

interface SectionProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, children, className = '' }: SectionProps) {
  return (
    <div className={`section ${className}`}>
      {title && <h2 className="section__title">{title}</h2>}
      <div className="section__content">{children}</div>
    </div>
  );
}

