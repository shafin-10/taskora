import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "@/stores/auth.store";
import { Skeleton } from "@/components/ui/skeleton";

export function GuestRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);
  const location = useLocation();

  if (isAuthChecking) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading authentication"
        className="flex min-h-screen flex-col bg-surface text-foreground"
      >
        <header className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="size-8 rounded-md" />
        </header>

        <main className="flex flex-1 flex-col items-center justify-center px-4 pt-2 pb-12">
          <div className="w-full max-w-[420px]">
            <div className="mb-6 flex justify-center">
              <div className="flex items-center gap-2.5">
                <Skeleton className="size-8 rounded-lg" />
                <Skeleton className="h-5 w-24" />
              </div>
            </div>

            <div className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div className="space-y-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-60" />
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-10 w-full rounded-md" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-10 w-full rounded-md" />
                </div>
                <Skeleton className="h-10 w-full rounded-md" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || "/app/dashboard";
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
