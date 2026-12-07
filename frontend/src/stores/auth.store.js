import { create } from "zustand";

/**
 * Client-side auth session state hydrated on boot by AuthProvider
 * via GET /api/v1/auth/current-user.
 */
export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isAuthChecking: true,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: Boolean(user),
      isAuthChecking: false,
    }),

  setAuthChecking: (isAuthChecking) => set({ isAuthChecking }),

  clearAuth: () =>
    set({
      user: null,
      isAuthenticated: false,
      isAuthChecking: false,
    }),
}));
