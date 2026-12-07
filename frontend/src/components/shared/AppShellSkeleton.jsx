import { useLocation } from "react-router";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardSkeleton } from "@/features/dashboard/components/DashboardSkeleton";
import { APP_NAVIGATION_GROUPS } from "@/constants/navigation";
import { useUIStore } from "@/stores/ui.store";
import { cn } from "@/lib/utils";

function ProjectsGridSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <Skeleton className="h-9 w-28 rounded-full" />
        <Skeleton className="h-9 w-72 max-w-full rounded-lg" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="space-y-3 p-5">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="mt-4 h-6 w-28" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function TasksBoardSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        <Skeleton className="h-8 w-36 rounded-lg" />
        <Skeleton className="h-8 w-32 rounded-lg" />
        <Skeleton className="h-8 w-28 rounded-lg" />
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <Skeleton className="h-9 w-28 rounded-full" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-36 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-md" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, colIdx) => (
          <div
            key={colIdx}
            className="space-y-3 rounded-xl border border-border bg-card/60 p-3.5"
          >
            <div className="flex items-center justify-between px-1 pb-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-7 rounded-full" />
            </div>

            {Array.from({ length: 3 }).map((__, cardIdx) => (
              <Card key={cardIdx}>
                <CardContent className="space-y-3 p-4">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3.5 w-full" />
                  <div className="flex items-center justify-between pt-1">
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="size-7 rounded-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MembersCardsSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        <Skeleton className="h-8 w-36 rounded-lg" />
        <Skeleton className="h-8 w-32 rounded-lg" />
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <Skeleton className="h-9 w-28 rounded-full" />
        <Skeleton className="h-9 w-32 rounded-md" />
      </div>

      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="flex items-center justify-between gap-4 p-4">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-3.5 w-48" />
                </div>
              </div>
              <Skeleton className="h-7 w-24 rounded-md" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SettingsCardsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex gap-4 border-b border-border pb-2.5">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-24" />
      </div>

      <div className="max-w-3xl space-y-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-72 max-w-full" />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DetailsCardsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-24 rounded-md" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="space-y-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="space-y-2">
            <Skeleton className="h-5 w-32" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function RouteCardsSkeleton({ pathname }) {
  if (
    pathname.match(/^\/app\/projects\/[^/]+/) ||
    pathname.match(/^\/app\/tasks\/[^/]+/)
  ) {
    return <DetailsCardsSkeleton />;
  }
  if (pathname.startsWith("/app/projects")) {
    return <ProjectsGridSkeleton />;
  }
  if (pathname.startsWith("/app/tasks")) {
    return <TasksBoardSkeleton />;
  }
  if (pathname.startsWith("/app/members")) {
    return <MembersCardsSkeleton />;
  }
  if (pathname.startsWith("/app/settings")) {
    return <SettingsCardsSkeleton />;
  }
  return <DashboardSkeleton />;
}

export function AppShellSkeleton() {
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);
  const { pathname } = useLocation();

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading workspace"
      className="flex min-h-screen bg-surface text-foreground"
    >
      {/* Desktop sidebar skeleton matching AppSidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-border bg-card md:flex",
          sidebarCollapsed ? "w-16" : "w-60",
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b border-border px-3",
            sidebarCollapsed ? "justify-center" : "justify-between px-4",
          )}
        >
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-2.5">
              <Skeleton className="size-7 rounded-lg" />
              <Skeleton className="h-4 w-20" />
            </div>
          ) : null}
          <Skeleton className="size-8 rounded-md" />
        </div>

        <div className="flex-1 space-y-5 px-2.5 py-4">
          {APP_NAVIGATION_GROUPS.map((group) => (
            <div key={group.label}>
              {!sidebarCollapsed ? (
                <Skeleton className="mx-2.5 mb-2.5 h-3 w-16" />
              ) : null}
              <div className="space-y-1.5">
                {group.items.map((item) => (
                  <div
                    key={item.to}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2.5 py-2",
                      sidebarCollapsed && "justify-center px-0",
                    )}
                  >
                    <Skeleton className="size-4 shrink-0 rounded-sm" />
                    {!sidebarCollapsed ? (
                      <Skeleton className="h-3.5 w-24" />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border p-3">
          <div
            className={cn(
              "flex items-center px-2.5 py-1.5",
              sidebarCollapsed && "justify-center px-0",
            )}
          >
            <Skeleton
              className={sidebarCollapsed ? "size-6 rounded-md" : "h-3.5 w-28"}
            />
          </div>
        </div>
      </aside>

      {/* Main column skeleton matching AppHeader + AppLayout */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-xs sm:px-6">
          <div className="flex items-center gap-3">
            <Skeleton className="size-8 rounded-md md:hidden" />
            <Skeleton className="h-4 w-28" />
          </div>

          <div className="flex items-center gap-2">
            <Skeleton className="size-8 rounded-md" />
            <Skeleton className="size-8 rounded-md" />
            <Skeleton className="size-8 rounded-full" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* Page header skeleton */}
            <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <Skeleton className="h-7 w-48" />
                <Skeleton className="h-4 w-72 max-w-full" />
              </div>
              <Skeleton className="h-9 w-28 rounded-md" />
            </div>

            <RouteCardsSkeleton pathname={pathname} />
          </div>
        </main>
      </div>
    </div>
  );
}
