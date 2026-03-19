import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import './Auth.css';

export function Login() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { signInWithMagicLink, loading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const { error } = await signInWithMagicLink(email);
    if (!error) {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-success-icon">
            <CheckCircle size={48} />
          </div>
          <h1 className="auth-title">Check your email</h1>
          <p className="auth-subtitle">
            We sent a magic link to <strong>{email}</strong>
          </p>
          <p className="auth-help-text">
            Click the link in your email to sign in. If you don't see it, check your spam folder.
          </p>
          <button
            className="auth-secondary-button"
            onClick={() => setSent(false)}
          >
            Try a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-icon">
          <Mail size={32} />
        </div>
        <h1 className="auth-title">Welcome to Memento</h1>
        <p className="auth-subtitle">
          Enter the email you used to purchase to access your personalized program.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label htmlFor="email" className="auth-label">Email address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="auth-input"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading || !email}
          >
            {loading ? (
              'Sending...'
            ) : (
              <>
                Send magic link
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <p className="auth-footer-text">
          No password needed. We'll send you a secure login link.
        </p>
      </div>
    </div>
  );
}
