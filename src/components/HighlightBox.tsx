import './HighlightBox.css';

interface HighlightBoxProps {
  title?: string;
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning';
}

export function HighlightBox({ title, children, variant = 'primary' }: HighlightBoxProps) {
  return (
    <div className={`highlight-box highlight-box--${variant}`}>
      {title && <h3 className="highlight-box__title">{title}</h3>}
      <div className="highlight-box__content">{children}</div>
    </div>
  );
}

