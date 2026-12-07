import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FolderKanban, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { ProjectTasksPanel } from "@/features/tasks/components/ProjectTasksPanel";
import { useProjects } from "@/features/projects/hooks";
import { ROLE_META } from "@/constants/enums";
import { cn } from "@/lib/utils";

export function TasksPage() {
  const { data: projectItems = [], isLoading } = useProjects();
  const [selectedProjectId, setSelectedProjectId] = useState("");

  useEffect(() => {
    if (projectItems.length === 0) return;
    const stillExists = projectItems.some(
      (item) => item.project?._id === selectedProjectId,
    );
    if (!selectedProjectId || !stillExists) {
      setSelectedProjectId(projectItems[0].project._id);
    }
  }, [projectItems, selectedProjectId]);

  const activeItem = projectItems.find(
    (item) => item.project?._id === selectedProjectId,
  );

  return (
    <div>
      <PageHeader
        title="Tasks & Kanban"
        description="Switch between your projects and drag tasks across Todo, In Progress, and Completed."
      />

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-10 w-80" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Skeleton className="h-96 w-full rounded-xl" />
            <Skeleton className="h-96 w-full rounded-xl" />
            <Skeleton className="h-96 w-full rounded-xl" />
          </div>
        </div>
      ) : projectItems.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects available"
          description="Create or join a project first to manage tasks and use the Kanban board."
          action={
            <Button size="sm" asChild>
              <Link to="/app/projects">
                <Plus className="size-4" />
                Go to Projects
              </Link>
            </Button>
          }
          className="py-16"
        />
      ) : (
        <div className="space-y-5">
          {/* Project selector pills */}
          <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
            {projectItems.map((item) => {
              const isSelected = item.project._id === selectedProjectId;
              const roleInfo = ROLE_META[item.role];

              return (
                <button
                  key={item.project._id}
                  type="button"
                  onClick={() => setSelectedProjectId(item.project._id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground",
                  )}
                >
                  <span className="max-w-44 truncate">{item.project.name}</span>
                  {roleInfo ? (
                    <Badge variant={roleInfo.badgeVariant} className="text-[10px]">
                      {roleInfo.label}
                    </Badge>
                  ) : null}
                </button>
              );
            })}
          </div>

          {activeItem ? (
            <ProjectTasksPanel
              key={activeItem.project._id}
              projectId={activeItem.project._id}
              role={activeItem.role}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
