import { useEffect } from "react";
import { getCurrentUserApi } from "@/features/auth/api";
import { useAuthStore } from "@/stores/auth.store";

export function AuthProvider({ children }) {
  const setUser = useAuthStore((state) => state.setUser);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    let active = true;

    async function hydrateSession() {
      try {
        const response = await getCurrentUserApi();
        if (active && response?.data) {
          setUser(response.data);
        } else if (active) {
          clearAuth();
        }
      } catch {
        if (active) {
          clearAuth();
        }
      }
    }

    hydrateSession();

    return () => {
      active = false;
    };
  }, [setUser, clearAuth]);

  return children;
}
