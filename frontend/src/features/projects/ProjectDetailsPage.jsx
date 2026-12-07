import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { format } from "date-fns";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckSquare,
  FileText,
  LayoutGrid,
  Pencil,
  Settings,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ProjectFormDialog } from "@/features/projects/components/ProjectFormDialog";
import { ProjectSettingsPanel } from "@/features/projects/components/ProjectSettingsPanel";
import { ProjectNotesPanel } from "@/features/notes/components/ProjectNotesPanel";
import { ProjectTasksPanel } from "@/features/tasks/components/ProjectTasksPanel";
import { ProjectMembersPanel } from "@/features/members/components/ProjectMembersPanel";
import {
  useProject,
  useProjects,
  useUpdateProject,
} from "@/features/projects/hooks";
import { ROLE_META, UserRoleEnum } from "@/constants/enums";
import { getApiErrorMessage } from "@/utils/api-error";
import { cn } from "@/lib/utils";

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const { data: project, isLoading, isError, error } = useProject(projectId);
  const { data: projectList = [] } = useProjects();
  const updateProject = useUpdateProject();

  const [activeTab, setActiveTab] = useState("overview");
  const [editOpen, setEditOpen] = useState(false);

  const membership = useMemo(
    () => projectList.find((item) => item.project?._id === projectId),
    [projectList, projectId],
  );

  const role = membership?.role;
  const isAdmin = role === UserRoleEnum.ADMIN;
  const roleInfo = role
    ? ROLE_META[role] || { label: role, badgeVariant: "outline" }
    : null;
  const memberCount = membership?.project?.members ?? null;

  const tabs = useMemo(() => {
    const base = [
      { id: "overview", label: "Overview", icon: LayoutGrid },
      { id: "notes", label: "Notes", icon: FileText },
      { id: "tasks", label: "Tasks", icon: CheckSquare },
      { id: "members", label: "Members", icon: Users },
    ];
    if (isAdmin) {
      base.push({ id: "settings", label: "Settings", icon: Settings });
    }
    return base;
  }, [isAdmin]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-10 w-96" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="space-y-4">
        <Link
          to="/app/projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Projects
        </Link>

        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-14 text-center">
          <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-5" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            Project unavailable
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {getApiErrorMessage(
              error,
              "This project does not exist or you do not have access to it.",
            )}
          </p>
          <Button variant="outline" size="sm" asChild className="mt-4">
            <Link to="/app/projects">Return to Projects</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top back link + header */}
      <div>
        <Link
          to="/app/projects"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to Projects
        </Link>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {project.name}
              </h1>
              {roleInfo ? (
                <Badge variant={roleInfo.badgeVariant}>{roleInfo.label}</Badge>
              ) : null}
            </div>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              {project.description || "No description provided for this project."}
            </p>
          </div>

          {isAdmin ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditOpen(true)}
            >
              <Pencil className="size-3.5" />
              Edit Project
            </Button>
          ) : null}
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="border-b border-border">
        <nav
          aria-label="Project sections"
          className="-mb-px flex gap-1 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab content */}
      {activeTab === "overview" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Your Role</CardDescription>
              <CardTitle className="text-lg">
                {roleInfo ? roleInfo.label : "Member"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {isAdmin
                ? "Full access to edit project, manage members, notes, and tasks."
                : role === UserRoleEnum.PROJECT_ADMIN
                  ? "Can create, update, and delete tasks and subtasks."
                  : "Can view project content and update subtask completion."}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Team Size</CardDescription>
              <CardTitle className="flex items-center gap-2 text-lg tabular-nums">
                <Users className="size-4 text-muted-foreground" />
                {memberCount ?? "—"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Active collaborators in this project workspace.
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Created</CardDescription>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="size-4 text-muted-foreground" />
                {project.createdAt
                  ? format(new Date(project.createdAt), "MMM d, yyyy")
                  : "—"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              {project.updatedAt
                ? `Last updated ${format(new Date(project.updatedAt), "MMM d, yyyy")}`
                : "Workspace metadata"}
            </CardContent>
          </Card>
        </div>
      ) : null}

      {activeTab === "notes" ? (
        <ProjectNotesPanel projectId={project._id} isAdmin={isAdmin} />
      ) : null}

      {activeTab === "tasks" ? (
        <ProjectTasksPanel projectId={project._id} role={role} />
      ) : null}

      {activeTab === "members" ? (
        <ProjectMembersPanel projectId={project._id} role={role} />
      ) : null}

      {activeTab === "settings" && isAdmin ? (
        <ProjectSettingsPanel project={project} />
      ) : null}

      {/* Quick edit modal */}
      <ProjectFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        project={project}
        onSubmit={(values) =>
          updateProject.mutateAsync({
            projectId: project._id,
            ...values,
          })
        }
        isSubmitting={updateProject.isPending}
      />
    </div>
  );
}
