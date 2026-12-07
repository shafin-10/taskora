import { Link } from "react-router";
import { formatDistanceToNow } from "date-fns";
import {
  ExternalLink,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Trash2,
} from "lucide-react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TASK_STATUS_META } from "@/constants/enums";

function getInitials(user) {
  const source = user?.fullName || user?.username || "?";
  return source
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TaskListView({
  tasks,
  projectId,
  canManage,
  onEditTask,
  onDeleteTask,
}) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="divide-y divide-border">
        {tasks.map((task) => {
          const statusInfo = TASK_STATUS_META[task.status] || {
            label: task.status,
            badgeVariant: "outline",
          };
          const attachmentCount = task.attachments?.length || 0;
          const timestamp = task.updatedAt || task.createdAt;

          return (
            <div
              key={task._id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-accent/40"
            >
              <div className="min-w-0 flex-1">
                <Link
                  to={`/app/projects/${projectId}/tasks/${task._id}`}
                  className="block truncate text-sm font-medium text-foreground transition-colors hover:text-primary"
                >
                  {task.title}
                </Link>
                {task.description ? (
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                    {task.description}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {attachmentCount > 0 ? (
                  <span className="inline-flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
                    <Paperclip className="size-3.5" />
                    {attachmentCount}
                  </span>
                ) : null}

                <Badge variant={statusInfo.badgeVariant}>
                  {statusInfo.label}
                </Badge>

                {task.assignedTo ? (
                  <AnimatedTooltip
                    avatarClassName="size-7"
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
                          : "Assigned",
                        image: task.assignedTo.avatar?.url,
                      },
                    ]}
                  />
                ) : (
                  <span className="text-xs text-muted-foreground">
                    Unassigned
                  </span>
                )}

                {timestamp ? (
                  <span className="hidden text-xs text-muted-foreground sm:inline">
                    {formatDistanceToNow(new Date(timestamp), {
                      addSuffix: true,
                    })}
                  </span>
                ) : null}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 text-muted-foreground hover:text-foreground"
                      aria-label="Task actions"
                    >
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link to={`/app/projects/${projectId}/tasks/${task._id}`}>
                        <ExternalLink className="size-4" />
                        Open details
                      </Link>
                    </DropdownMenuItem>
                    {canManage ? (
                      <>
                        <DropdownMenuItem onClick={() => onEditTask(task)}>
                          <Pencil className="size-4" />
                          Edit task
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => onDeleteTask(task)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="size-4" />
                          Delete task
                        </DropdownMenuItem>
                      </>
                    ) : null}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
