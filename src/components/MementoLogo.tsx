import { Link } from "react-router-dom";
import "./MementoLogo.css";

interface MementoLogoProps {
  className?: string;
}

export function MementoLogo({ className = "" }: MementoLogoProps) {
  return (
    <Link to="/" className={`memento-logo ${className}`}>
      <span className="memento-logo-dot"></span>
      <span className="memento-logo-text">MEMENTO</span>
    </Link>
  );
}
