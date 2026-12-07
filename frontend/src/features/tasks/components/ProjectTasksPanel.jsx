import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckSquare,
  Kanban,
  List,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { TaskKanbanBoard } from "@/features/tasks/components/TaskKanbanBoard";
import { TaskListView } from "@/features/tasks/components/TaskListView";
import { TaskFormDialog } from "@/features/tasks/components/TaskFormDialog";
import { DeleteTaskDialog } from "@/features/tasks/components/DeleteTaskDialog";
import {
  useCreateTask,
  useDeleteTask,
  useProjectMembersQuery,
  useProjectTasks,
  useUpdateTask,
} from "@/features/tasks/hooks";
import {
  TASK_STATUS_META,
  TaskStatusEnum,
  UserRoleEnum,
} from "@/constants/enums";
import { getApiErrorMessage } from "@/utils/api-error";
import { cn } from "@/lib/utils";

export function ProjectTasksPanel({ projectId, role }) {
  const canManage =
    role === UserRoleEnum.ADMIN || role === UserRoleEnum.PROJECT_ADMIN;

  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProjectTasks(projectId);
  const { data: members = [] } = useProjectMembersQuery(projectId);

  const createTask = useCreateTask(projectId);
  const updateTask = useUpdateTask(projectId);
  const deleteTask = useDeleteTask(projectId);

  const [viewMode, setViewMode] = useState("board");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [createOpen, setCreateOpen] = useState(false);
  const [createDefaultStatus, setCreateDefaultStatus] = useState(
    TaskStatusEnum.TODO,
  );
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (statusFilter !== "all" && task.status !== statusFilter) {
        return false;
      }

      if (assigneeFilter === "unassigned" && task.assignedTo) {
        return false;
      }

      if (
        assigneeFilter !== "all" &&
        assigneeFilter !== "unassigned" &&
        task.assignedTo?._id !== assigneeFilter
      ) {
        return false;
      }

      if (!query) return true;
      const title = task.title?.toLowerCase() || "";
      const description = task.description?.toLowerCase() || "";
      return title.includes(query) || description.includes(query);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "title") {
        return (a.title || "").localeCompare(b.title || "");
      }
      if (sortBy === "oldest") {
        return (
          new Date(a.createdAt || 0).getTime() -
          new Date(b.createdAt || 0).getTime()
        );
      }
      return (
        new Date(b.updatedAt || b.createdAt || 0).getTime() -
        new Date(a.updatedAt || a.createdAt || 0).getTime()
      );
    });
  }, [tasks, searchQuery, statusFilter, assigneeFilter, sortBy]);

  const handleOpenCreateInColumn = (statusKey) => {
    setCreateDefaultStatus(statusKey);
    setCreateOpen(true);
  };

  const handleMoveTask = (taskId, newStatus) => {
    updateTask.mutate({
      taskId,
      status: newStatus,
      silentToast: true,
    });
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Skeleton key={idx} className="h-96 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center">
        <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <h3 className="text-base font-semibold text-foreground">
          Failed to load tasks
        </h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {getApiErrorMessage(error, "Could not fetch tasks for this project.")}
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
    );
  }

  return (
    <div className="space-y-4">
      {/* Toolbar: search, filters, sort, view switcher, create */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="pl-9"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-2.5 text-xs text-foreground shadow-xs outline-none focus-visible:border-ring"
          >
            <option value="all">All statuses</option>
            {Object.values(TaskStatusEnum).map((key) => (
              <option key={key} value={key}>
                {TASK_STATUS_META[key].label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by assignee"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-2.5 text-xs text-foreground shadow-xs outline-none focus-visible:border-ring"
          >
            <option value="all">All assignees</option>
            <option value="unassigned">Unassigned</option>
            {members.map((member) => {
              const user = member.user;
              if (!user?._id) return null;
              return (
                <option key={user._id} value={user._id}>
                  {user.fullName || user.username}
                </option>
              );
            })}
          </select>

          <select
            aria-label="Sort tasks"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-2.5 text-xs text-foreground shadow-xs outline-none focus-visible:border-ring"
          >
            <option value="newest">Recently updated</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          {/* Board / List switcher */}
          <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("board")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                viewMode === "board"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Kanban className="size-3.5" />
              Board
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                viewMode === "list"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <List className="size-3.5" />
              List
            </button>
          </div>

          {canManage ? (
            <Button
              size="sm"
              onClick={() => handleOpenCreateInColumn(TaskStatusEnum.TODO)}
            >
              <Plus className="size-4" />
              New Task
            </Button>
          ) : null}
        </div>
      </div>

      {/* Content */}
      {tasks.length === 0 && viewMode === "list" ? (
        <EmptyState
          icon={CheckSquare}
          title="No tasks yet"
          description={
            canManage
              ? "Create your first task to start tracking progress across Todo, In Progress, and Completed."
              : "No tasks have been created in this project yet."
          }
          action={
            canManage ? (
              <Button
                size="sm"
                onClick={() => handleOpenCreateInColumn(TaskStatusEnum.TODO)}
              >
                <Plus className="size-4" />
                Create first task
              </Button>
            ) : null
          }
        />
      ) : viewMode === "board" ? (
        <TaskKanbanBoard
          tasks={filteredTasks}
          projectId={projectId}
          canManage={canManage}
          onMoveTask={handleMoveTask}
          onCreateInColumn={handleOpenCreateInColumn}
          onEditTask={(task) => setEditingTask(task)}
          onDeleteTask={(task) => setDeletingTask(task)}
        />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching tasks"
          description="Try clearing your search or filters."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setAssigneeFilter("all");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <TaskListView
          tasks={filteredTasks}
          projectId={projectId}
          canManage={canManage}
          onEditTask={(task) => setEditingTask(task)}
          onDeleteTask={(task) => setDeletingTask(task)}
        />
      )}

      {/* Create Task Dialog */}
      <TaskFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        defaultStatus={createDefaultStatus}
        members={members}
        onSubmit={(payload) => createTask.mutateAsync(payload)}
        isSubmitting={createTask.isPending}
      />

      {/* Edit Task Dialog */}
      <TaskFormDialog
        open={Boolean(editingTask)}
        onOpenChange={(open) => {
          if (!open) setEditingTask(null);
        }}
        task={editingTask}
        members={members}
        onSubmit={(payload) =>
          updateTask.mutateAsync({ taskId: editingTask._id, ...payload })
        }
        isSubmitting={updateTask.isPending}
      />

      {/* Delete Task Dialog */}
      <DeleteTaskDialog
        open={Boolean(deletingTask)}
        onOpenChange={(open) => {
          if (!open) setDeletingTask(null);
        }}
        task={deletingTask}
        onConfirm={() => deleteTask.mutateAsync(deletingTask._id)}
        isDeleting={deleteTask.isPending}
      />
    </div>
  );
}
