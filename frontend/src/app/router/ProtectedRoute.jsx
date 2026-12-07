import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { AppShellSkeleton } from "@/components/shared/AppShellSkeleton";

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);
  const location = useLocation();

  if (isAuthChecking) {
    return <AppShellSkeleton />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
