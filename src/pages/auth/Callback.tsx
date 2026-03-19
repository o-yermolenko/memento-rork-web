import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Loader2 } from 'lucide-react';
import './Auth.css';

export function Callback() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get session from URL hash
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error('Auth callback error:', error);
          setError(error.message);
          return;
        }

        if (data.session) {
          // Successfully authenticated - redirect to home
          navigate('/', { replace: true });
        } else {
          // No session - might still be processing
          // Wait a moment and try again
          setTimeout(async () => {
            const { data: retryData, error: retryError } = await supabase.auth.getSession();
            if (retryError || !retryData.session) {
              setError('Authentication failed. Please try again.');
              return;
            }
            navigate('/', { replace: true });
          }, 1000);
        }
      } catch (err) {
        console.error('Callback error:', err);
        setError('Something went wrong. Please try again.');
      }
    };

    handleCallback();
  }, [navigate]);

  if (error) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Authentication Failed</h1>
          <p className="auth-subtitle">{error}</p>
          <button
            className="auth-button"
            onClick={() => navigate('/auth/login')}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-loading">
          <Loader2 size={48} className="auth-spinner" />
        </div>
        <h1 className="auth-title">Signing you in...</h1>
        <p className="auth-subtitle">Please wait a moment.</p>
      </div>
    </div>
  );
}
