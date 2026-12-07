import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { format } from "date-fns";
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Paperclip,
  Pencil,
  Trash2,
} from "lucide-react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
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
import { SubtasksSection } from "@/features/tasks/components/SubtasksSection";
import { TaskFormDialog } from "@/features/tasks/components/TaskFormDialog";
import { DeleteTaskDialog } from "@/features/tasks/components/DeleteTaskDialog";
import {
  useDeleteTask,
  useProjectMembersQuery,
  useTaskDetails,
  useUpdateTask,
} from "@/features/tasks/hooks";
import { useProjects } from "@/features/projects/hooks";
import {
  TASK_STATUS_META,
  TaskStatusEnum,
  UserRoleEnum,
} from "@/constants/enums";
import { getApiErrorMessage } from "@/utils/api-error";

function getInitials(user) {
  const source = user?.fullName || user?.username || "?";
  return source
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TaskDetailsPage() {
  const { projectId, taskId } = useParams();
  const navigate = useNavigate();

  const { data: projectList = [] } = useProjects();
  const {
    data: task,
    isLoading,
    isError,
    error,
  } = useTaskDetails(projectId, taskId);
  const { data: members = [] } = useProjectMembersQuery(projectId);

  const updateTask = useUpdateTask(projectId);
  const deleteTask = useDeleteTask(projectId);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const membership = useMemo(
    () => projectList.find((item) => item.project?._id === projectId),
    [projectList, projectId],
  );
  const role = membership?.role;
  const canManage =
    role === UserRoleEnum.ADMIN || role === UserRoleEnum.PROJECT_ADMIN;

  if (!projectId) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <h1 className="text-lg font-semibold text-foreground">
          Project context required
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Open tasks from a project workspace so Taskora can verify your project
          permissions.
        </p>
        <Button size="sm" asChild className="mt-4">
          <Link to="/app/tasks">Go to Tasks</Link>
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-9 w-80" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Skeleton className="h-64 w-full lg:col-span-2" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !task) {
    return (
      <div className="space-y-4">
        <Link
          to={`/app/projects/${projectId}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Project
        </Link>

        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-14 text-center">
          <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-5" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            Task not found
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {getApiErrorMessage(
              error,
              "This task may have been deleted or you do not have access.",
            )}
          </p>
          <Button variant="outline" size="sm" asChild className="mt-4">
            <Link to={`/app/projects/${projectId}`}>Return to Project</Link>
          </Button>
        </div>
      </div>
    );
  }

  const statusInfo = TASK_STATUS_META[task.status] || {
    label: task.status,
    badgeVariant: "outline",
  };

  const handleDeleteConfirm = async () => {
    await deleteTask.mutateAsync(task._id);
    navigate(`/app/projects/${projectId}`, { replace: true });
  };

  return (
    <div className="space-y-6">
      {/* Back breadcrumb & header */}
      <div>
        <Link
          to={`/app/projects/${projectId}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to {membership?.project?.name || "Project"}
        </Link>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {task.title}
              </h1>
              <Badge variant={statusInfo.badgeVariant}>
                {statusInfo.label}
              </Badge>
            </div>
            {task.createdAt ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Created {format(new Date(task.createdAt), "MMM d, yyyy")}
              </p>
            ) : null}
          </div>

          {canManage ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditOpen(true)}
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 className="size-3.5" />
                Delete
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: description + subtasks */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {task.description || "No description provided for this task."}
              </p>
            </CardContent>
          </Card>

          <SubtasksSection
            projectId={projectId}
            taskId={task._id}
            subtasks={task.subtasks || []}
            canManage={canManage}
          />
        </div>

        {/* Right: metadata + attachments */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
              <CardDescription>Status and assignee information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Status
                </p>
                {canManage ? (
                  <select
                    aria-label="Update task status"
                    value={task.status}
                    onChange={(e) =>
                      updateTask.mutate({
                        taskId: task._id,
                        status: e.target.value,
                      })
                    }
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring"
                  >
                    {Object.values(TaskStatusEnum).map((key) => (
                      <option key={key} value={key}>
                        {TASK_STATUS_META[key].label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Badge variant={statusInfo.badgeVariant}>
                    {statusInfo.label}
                  </Badge>
                )}
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Assignee
                </p>
                {task.assignedTo ? (
                  <div className="flex items-center gap-2.5">
                    <AnimatedTooltip
                      avatarClassName="size-9"
                      items={[
                        {
                          id:
                            task.assignedTo._id ||
                            task.assignedTo.username ||
                            "assignee",
                          name:
                            task.assignedTo.fullName ||
                            task.assignedTo.username ||
                            "Assignee",
                          designation: task.assignedTo.username
                            ? `@${task.assignedTo.username}`
                            : task.assignedTo.email || "Assigned",
                          image: task.assignedTo.avatar?.url,
                        },
                      ]}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {task.assignedTo.fullName || task.assignedTo.username}
                      </p>
                      {task.assignedTo.email ? (
                        <p className="truncate text-xs text-muted-foreground">
                          {task.assignedTo.email}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Unassigned</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attachments</CardTitle>
              <CardDescription>
                {task.attachments?.length || 0} attached{" "}
                {task.attachments?.length === 1 ? "file" : "files"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!task.attachments || task.attachments.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No files attached to this task.
                </p>
              ) : (
                <ul className="space-y-2">
                  {task.attachments.map((file, idx) => {
                    const label =
                      file.url?.split("/").pop() || `Attachment ${idx + 1}`;
                    return (
                      <li key={`${file.url}-${idx}`}>
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between gap-2 rounded-md border border-border bg-surface px-3 py-2 text-xs transition-colors hover:border-foreground/20 hover:bg-accent"
                        >
                          <span className="flex min-w-0 items-center gap-2 truncate text-foreground">
                            <Paperclip className="size-3.5 shrink-0 text-muted-foreground" />
                            <span className="truncate">{label}</span>
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1.5 text-muted-foreground">
                            {file.size
                              ? `${Math.max(1, Math.round(file.size / 1024))} KB`
                              : ""}
                            <ExternalLink className="size-3" />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit & Delete dialogs */}
      <TaskFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        task={task}
        members={members}
        onSubmit={(payload) =>
          updateTask.mutateAsync({ taskId: task._id, ...payload })
        }
        isSubmitting={updateTask.isPending}
      />

      <DeleteTaskDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        task={task}
        onConfirm={handleDeleteConfirm}
        isDeleting={deleteTask.isPending}
      />
    </div>
  );
}
