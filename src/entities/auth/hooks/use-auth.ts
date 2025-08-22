import { useEffect, useState } from "react";
import { onAuthStateChanged } from "../api/auth-api";
import type { AuthUser } from "../model/auth-types";

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = onAuthStateChanged((user) => {
      setCurrentUser(user);
      setIsInitialized(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  return {
    user: currentUser,
    isLoading: !isInitialized,
    isInitialized,
    isAuthenticated: !!currentUser,
    isAnonymous: currentUser?.is_anonymous ?? false,
    emailConfirmed: currentUser?.email_confirmed_at ?? false,
  };
};
