import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="header__brand">
          <span className="header__dot"></span>
          <span className="header__text">MEMENTO</span>
        </Link>
        {!isHome && (
          <nav className="header__nav">
            <Link to="/" className="header__link">Home</Link>
            <Link to="/overview" className="header__link">Overview</Link>
          </nav>
        )}
      </header>
      <main className="main">{children}</main>
    </div>
  );
}

