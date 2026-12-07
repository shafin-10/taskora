import { useMemo, useState } from "react";
import { Link } from "react-router";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  CheckCheck,
  CheckSquare,
  Loader2,
  Mail,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { useDashboardData } from "@/features/dashboard/hooks";
import { useResendVerification } from "@/features/auth/hooks";
import { useAuthStore } from "@/stores/auth.store";
import { TASK_STATUS_META, TaskStatusEnum } from "@/constants/enums";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "assigned", label: "Assigned to me" },
  { key: "account", label: "Account" },
];

export function NotificationsPage() {
  const user = useAuthStore((state) => state.user);
  const { summary, isLoading } = useDashboardData();
  const resendVerification = useResendVerification();

  const [filter, setFilter] = useState("all");
  const [readIds, setReadIds] = useState(() => new Set());

  const notifications = useMemo(() => {
    const items = [];

    if (user && !user.isEmailVerified) {
      items.push({
        id: "account-verify-email",
        category: "account",
        title: "Verify your email address",
        description:
          "Your email is currently unverified. Resend a verification link to secure your account.",
        timestamp: user.createdAt,
        actionType: "resend-verification",
      });
    }

    const assignedActiveTasks = (summary.recentTasks || []).filter(
      (task) =>
        task.status !== TaskStatusEnum.COMPLETED &&
        user?._id &&
        task.assignedTo?._id === user._id,
    );

    assignedActiveTasks.forEach((task) => {
      const statusInfo = TASK_STATUS_META[task.status] || {
        label: task.status,
        badgeVariant: "outline",
      };

      items.push({
        id: `task-${task._id}`,
        category: "assigned",
        title: task.title,
        description: `Assigned to you in ${task.projectName}`,
        badge: statusInfo,
        timestamp: task.updatedAt || task.createdAt,
        to: `/app/projects/${task.projectId}/tasks/${task._id}`,
      });
    });

    return items;
  }, [user, summary.recentTasks]);

  const filteredNotifications = useMemo(() => {
    if (filter === "all") return notifications;
    return notifications.filter((item) => item.category === filter);
  }, [notifications, filter]);

  const unreadCount = notifications.filter((item) => !readIds.has(item.id)).length;

  const markRead = (id) => {
    setReadIds((prev) => new Set(prev).add(id));
  };

  const markAllRead = () => {
    setReadIds(new Set(notifications.map((item) => item.id)));
  };

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Live account alerts and active tasks assigned to you across projects."
        actions={
          notifications.length > 0 && unreadCount > 0 ? (
            <Button variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck className="size-4" />
              Mark all read
            </Button>
          ) : null
        }
      />

      {/* Filter tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-1">
          {FILTERS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-muted-foreground tabular-nums">
          {unreadCount} unread
        </span>
      </div>

      <div className="max-w-3xl space-y-4">
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : filteredNotifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="You're all caught up"
            description="Active tasks assigned to you and important account notices will show up here."
          />
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <ul className="divide-y divide-border">
              {filteredNotifications.map((item) => {
                const isRead = readIds.has(item.id);
                const isAccount = item.category === "account";

                return (
                  <li
                    key={item.id}
                    onClick={() => markRead(item.id)}
                    className={cn(
                      "flex flex-col justify-between gap-3 p-4 transition-colors sm:flex-row sm:items-center",
                      !isRead ? "bg-primary/[0.03]" : "bg-card",
                    )}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div
                        className={cn(
                          "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border",
                          isAccount
                            ? "border-warning/30 bg-warning/10 text-warning"
                            : "border-border bg-surface text-foreground",
                        )}
                      >
                        {isAccount ? (
                          <ShieldAlert className="size-4" />
                        ) : (
                          <CheckSquare className="size-4" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {!isRead ? (
                            <span className="size-2 rounded-full bg-primary" />
                          ) : null}
                          <p className="truncate text-sm font-medium text-foreground">
                            {item.title}
                          </p>
                          {item.badge ? (
                            <Badge variant={item.badge.badgeVariant}>
                              {item.badge.label}
                            </Badge>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.description}
                        </p>
                        {item.timestamp ? (
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            {formatDistanceToNow(new Date(item.timestamp), {
                              addSuffix: true,
                            })}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {item.actionType === "resend-verification" ? (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={resendVerification.isPending}
                          onClick={(e) => {
                            e.stopPropagation();
                            resendVerification.mutate();
                          }}
                        >
                          {resendVerification.isPending ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            <Mail className="size-3.5" />
                          )}
                          Resend email
                        </Button>
                      ) : item.to ? (
                        <Button variant="outline" size="sm" asChild>
                          <Link to={item.to}>Open task</Link>
                        </Button>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Showing live workspace alerts derived from your account and assigned
          tasks. Dedicated push notifications can be wired once a{" "}
          <code className="rounded-sm bg-secondary px-1 py-0.5 font-mono text-foreground">
            /api/v1/notifications
          </code>{" "}
          endpoint is added to the backend.
        </p>
      </div>
    </div>
  );
}
