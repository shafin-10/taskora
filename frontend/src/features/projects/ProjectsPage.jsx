import { useMemo, useState } from "react";
import { AlertCircle, FolderKanban, Plus, RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { ProjectFormDialog } from "@/features/projects/components/ProjectFormDialog";
import { DeleteProjectDialog } from "@/features/projects/components/DeleteProjectDialog";
import {
  useCreateProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
} from "@/features/projects/hooks";
import { UserRoleEnum } from "@/constants/enums";
import { getApiErrorMessage } from "@/utils/api-error";
import { cn } from "@/lib/utils";

const ROLE_FILTERS = [
  { key: "all", label: "All" },
  { key: UserRoleEnum.ADMIN, label: "Admin" },
  { key: UserRoleEnum.PROJECT_ADMIN, label: "Project Admin" },
  { key: UserRoleEnum.MEMBER, label: "Member" },
];

export function ProjectsPage() {
  const { data: projectItems = [], isLoading, isError, error, refetch } =
    useProjects();
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [createOpen, setCreateOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projectItems.filter((item) => {
      if (roleFilter !== "all" && item.role !== roleFilter) {
        return false;
      }

      if (!query) return true;

      const name = item.project?.name?.toLowerCase() || "";
      const description = item.project?.description?.toLowerCase() || "";
      return name.includes(query) || description.includes(query);
    });
  }, [projectItems, searchQuery, roleFilter]);

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Manage all project workspaces you own or collaborate in."
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" />
            New Project
          </Button>
        }
      />

      {/* Search & role filter bar */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="pl-9"
          />
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1">
          {ROLE_FILTERS.map((filter) => {
            const active = roleFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setRoleFilter(filter.key)}
                className={cn(
                  "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content states */}
      {isLoading ? (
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
      ) : isError ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center">
          <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-5" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            Failed to load projects
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {getApiErrorMessage(error, "Could not fetch your projects.")}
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
      ) : projectItems.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects yet"
          description="Create your first project workspace to start adding tasks, subtasks, notes, and team members."
          action={
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="size-4" />
              Create your first project
            </Button>
          }
          className="py-16"
        />
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching projects"
          description="Try clearing your search query or switching the role filter."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setRoleFilter("all");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((item) => (
            <ProjectCard
              key={item.project._id}
              item={item}
              onEdit={(project) => setEditingProject(project)}
              onDelete={(project) => setDeletingProject(project)}
            />
          ))}
        </div>
      )}

      {/* Create dialog */}
      <ProjectFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSubmit={(values) => createProject.mutateAsync(values)}
        isSubmitting={createProject.isPending}
      />

      {/* Edit dialog */}
      <ProjectFormDialog
        open={Boolean(editingProject)}
        onOpenChange={(open) => {
          if (!open) setEditingProject(null);
        }}
        project={editingProject}
        onSubmit={(values) =>
          updateProject.mutateAsync({
            projectId: editingProject._id,
            ...values,
          })
        }
        isSubmitting={updateProject.isPending}
      />

      {/* Delete confirmation dialog */}
      <DeleteProjectDialog
        open={Boolean(deletingProject)}
        onOpenChange={(open) => {
          if (!open) setDeletingProject(null);
        }}
        project={deletingProject}
        onConfirm={() => deleteProject.mutateAsync(deletingProject._id)}
        isDeleting={deleteProject.isPending}
      />
    </div>
  );
}
