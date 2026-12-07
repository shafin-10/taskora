import { Link } from "react-router";
import { AlertCircle, FolderKanban, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { useAuthStore } from "@/stores/auth.store";
import { useDashboardData } from "@/features/dashboard/hooks";
import { DashboardStats } from "@/features/dashboard/components/DashboardStats";
import { TaskStatusChart } from "@/features/dashboard/components/TaskStatusChart";
import { ProjectProgressChart } from "@/features/dashboard/components/ProjectProgressChart";
import { RecentProjectsCard } from "@/features/dashboard/components/RecentProjectsCard";
import { RecentTasksCard } from "@/features/dashboard/components/RecentTasksCard";
import { DashboardSkeleton } from "@/features/dashboard/components/DashboardSkeleton";
import { getApiErrorMessage } from "@/utils/api-error";

export function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { summary, isLoading, isError, error, refetch } = useDashboardData();

  const greetingName = user?.fullName || user?.username || "there";

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${greetingName}`}
        description="Here is an overview of your projects, task progress, and recent workspace activity."
        actions={
          <Button asChild size="sm">
            <Link to="/app/projects">
              <FolderKanban className="size-4" />
              View Projects
            </Link>
          </Button>
        }
      />

      {isLoading ? (
        <DashboardSkeleton />
      ) : isError ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center">
          <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-5" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            Unable to load dashboard
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {getApiErrorMessage(error, "Could not fetch your workspace data.")}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="mt-4"
          >
            <RefreshCw className="size-4" />
            Try again
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <DashboardStats summary={summary} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <TaskStatusChart
              data={summary.statusDistribution}
              totalTasks={summary.totalTasks}
            />
            <ProjectProgressChart data={summary.projectProgress} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <RecentProjectsCard projects={summary.recentProjects} />
            <RecentTasksCard tasks={summary.recentTasks} />
          </div>
        </div>
      )}
    </div>
  );
}
