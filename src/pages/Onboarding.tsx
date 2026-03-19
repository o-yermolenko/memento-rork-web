import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SchemaReveal } from "../components/SchemaReveal";
import { MementoLogo } from "../components/MementoLogo";
import { useAuth } from "../hooks/useAuth";
import { useUserProfile } from "../hooks/useUserProfile";
import { detectSchemaType } from "../constants/schemaResults";
import { Loader2 } from "lucide-react";
import "./Onboarding.css";

export function Onboarding() {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading, completeSession, updateProfile } =
    useUserProfile();

  const [saveError, setSaveError] = useState(false);

  // Memoize schema type detection
  const schemaType = useMemo(
    () => detectSchemaType(profile?.bucket ?? undefined, profile?.quiz_answers ?? {}),
    [profile?.bucket, profile?.quiz_answers]
  );

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/auth/login", { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Redirect to home if already completed onboarding
  useEffect(() => {
    if (profile && profile.sessions_completed > 0) {
      navigate("/", { replace: true });
    }
  }, [profile, navigate]);

  const handleComplete = async () => {
    setSaveError(false);

    // Update profile with schema type and mark session complete
    const updateResult = await updateProfile({ schema_type: schemaType, onboarding_completed: true });
    if (updateResult?.error) {
      setSaveError(true);
      return;
    }

    const completeResult = await completeSession();
    if (completeResult?.error) {
      setSaveError(true);
      return;
    }

    // Navigate to home
    navigate("/", { replace: true });
  };

  // Loading state
  if (authLoading || profileLoading) {
    return (
      <div className="onboarding-loading">
        <Loader2 size={40} className="onboarding-spinner" />
        <p>Loading your personalized experience...</p>
      </div>
    );
  }

  // Not authenticated (shouldn't reach here due to redirect)
  if (!isAuthenticated || !profile) {
    return null;
  }

  return (
    <div className="onboarding-wrapper">
      <MementoLogo className="onboarding-logo" />
      {saveError && (
        <div className="onboarding-error-banner">
          Unable to save your progress. Please check your connection and try again.
        </div>
      )}
      <SchemaReveal schemaType={schemaType} onComplete={handleComplete} />
    </div>
  );
}
