import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { UserProfile } from "../lib/supabase";
import { useAuth } from "./useAuth";

interface ProfileState {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
}

export function useUserProfile() {
  const { user, isAuthenticated } = useAuth();
  const [state, setState] = useState<ProfileState>({
    profile: null,
    loading: true,
    error: null,
  });

  // Fetch profile when user changes
  useEffect(() => {
    if (!isAuthenticated || !user) {
      setState({ profile: null, loading: false, error: null });
      return;
    }

    const fetchProfile = async () => {
      setState((prev) => ({ ...prev, loading: true }));

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      setState({
        profile: data as UserProfile | null,
        loading: false,
        error: error?.message ?? null,
      });
    };

    fetchProfile();
  }, [user, isAuthenticated]);

  // Update profile
  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (!user) return { error: "Not authenticated" };

      setState((prev) => ({ ...prev, loading: true }));

      const { data, error } = await supabase
        .from("profiles")
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .select()
        .single();

      if (error) {
        setState((prev) => ({ ...prev, loading: false, error: error.message }));
        return { error: error.message };
      }

      setState({
        profile: data as UserProfile,
        loading: false,
        error: null,
      });

      return { error: null };
    },
    [user]
  );

  // Increment sessions completed
  const completeSession = useCallback(async () => {
    if (!state.profile) return { error: "No profile" };

    const today = new Date().toISOString().split("T")[0];
    const lastSession = state.profile.last_session_date;
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    // Calculate new streak
    let newStreak = state.profile.current_streak;
    if (lastSession === yesterday) {
      newStreak += 1; // Continue streak
    } else if (lastSession !== today) {
      newStreak = 1; // Reset streak (but count today)
    }
    // If lastSession === today, keep streak as is (already completed today)

    const updates = {
      sessions_completed: state.profile.sessions_completed + 1,
      current_streak: newStreak,
      last_session_date: today,
      // Unlock deep dives after 3 sessions
      deep_dives_unlocked: state.profile.sessions_completed + 1 >= 3,
    };

    return updateProfile(updates);
  }, [state.profile, updateProfile]);

  return {
    profile: state.profile,
    loading: state.loading,
    error: state.error,
    updateProfile,
    completeSession,
    // Convenience getters
    sessionsCompleted: state.profile?.sessions_completed ?? 0,
    currentStreak: state.profile?.current_streak ?? 0,
    bucket: state.profile?.bucket,
    schemaType: state.profile?.schema_type,
    deepDivesUnlocked: state.profile?.deep_dives_unlocked ?? false,
  };
}
