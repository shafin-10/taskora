import { Link } from "react-router";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight, CheckSquare } from "lucide-react";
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
import { EmptyState } from "@/components/shared/EmptyState";
import { TASK_STATUS_META } from "@/constants/enums";

function getAssigneeInitials(assignee) {
  const name = assignee?.fullName || assignee?.username;
  if (!name) return "?";
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function RecentTasksCard({ tasks }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest updated tasks across your projects
          </CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/app/tasks">
            All tasks
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent>
        {tasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="No tasks yet"
            description="Tasks created across your projects will appear here with live status updates."
          />
        ) : (
          <div className="space-y-2.5">
            {tasks.map((task) => {
              const statusInfo = TASK_STATUS_META[task.status] || {
                label: task.status,
                badgeVariant: "outline",
              };
              const timestamp = task.updatedAt || task.createdAt;

              return (
                <Link
                  key={task._id}
                  to={`/app/projects/${task.projectId}/tasks/${task._id}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface/50 px-3.5 py-3 transition-colors hover:border-foreground/20 hover:bg-accent/40"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {task.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="truncate">{task.projectName}</span>
                      {timestamp ? (
                        <>
                          <span>&middot;</span>
                          <span>
                            {formatDistanceToNow(new Date(timestamp), {
                              addSuffix: true,
                            })}
                          </span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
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
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
