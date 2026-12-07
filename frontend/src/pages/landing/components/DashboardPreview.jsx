import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  FolderKanban,
  Paperclip,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    key: "todo",
    label: "Todo",
    badgeVariant: "outline",
    progress: 50,
    completedSubtasks: 0,
  },
  {
    key: "in_progress",
    label: "In Progress",
    badgeVariant: "warning",
    progress: 75,
    completedSubtasks: 2,
  },
  {
    key: "completed",
    label: "Completed",
    badgeVariant: "success",
    progress: 100,
    completedSubtasks: 3,
  },
];

const SIDEBAR_PROJECTS = [
  { name: "Taskora Web App", members: 5, active: true },
  { name: "Mobile Companion", members: 4, active: false },
  { name: "API v1 Release", members: 6, active: false },
];

const TEAM_AVATARS = [
  { initials: "SR", role: "Admin" },
  { initials: "AK", role: "Project Admin" },
  { initials: "MJ", role: "Member" },
  { initials: "NT", role: "Member" },
];

const FEATURED_SUBTASKS = [
  "Configure JWT middleware & refresh cookies",
  "Verify Admin & Project Admin route guards",
  "Attach Postman collection to task",
];

const STATIC_TASKS = [
  {
    id: "t-1",
    title: "Design project overview & member invite modal",
    status: "Completed",
    badgeVariant: "success",
    assignee: "AK",
    subtasks: "4/4 subtasks",
  },
  {
    id: "t-2",
    title: "Draft sprint architecture notes",
    status: "Completed",
    badgeVariant: "success",
    assignee: "SR",
    subtasks: "2/2 subtasks",
  },
];

function StatusIcon({ stageKey }) {
  if (stageKey === "completed") {
    return <CheckCircle2 className="size-4 text-success" />;
  }
  if (stageKey === "in_progress") {
    return <Clock className="size-4 text-warning" />;
  }
  return <Circle className="size-4 text-muted-foreground" />;
}

export function DashboardPreview() {
  const [stageIndex, setStageIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return undefined;

    const timer = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % STAGES.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [autoPlay]);

  const currentStage = STAGES[stageIndex];

  const handleStageSelect = (index) => {
    setStageIndex(index);
    setAutoPlay(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
      className="mx-auto mt-14 max-w-5xl"
    >
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        {/* Window top chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              app.taskora / projects / taskora-web-app
            </span>
          </div>

          {/* Interactive stage switcher */}
          <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
            {STAGES.map((stage, idx) => {
              const isActive = idx === stageIndex;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => handleStageSelect(idx)}
                  className={cn(
                    "relative rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="preview-stage-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-sm bg-secondary"
                    />
                  ) : null}
                  <span className="relative z-10">{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace body */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Sidebar */}
          <aside className="hidden border-r border-border bg-surface/60 p-4 md:col-span-4 md:flex md:flex-col md:justify-between lg:col-span-3">
            <div>
              <p className="px-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                Projects
              </p>
              <div className="mt-2 space-y-1">
                {SIDEBAR_PROJECTS.map((project) => (
                  <div
                    key={project.name}
                    className={cn(
                      "flex items-center justify-between rounded-md px-2.5 py-2 text-xs font-medium",
                      project.active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground",
                    )}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FolderKanban className="size-3.5 shrink-0" />
                      <span className="truncate">{project.name}</span>
                    </span>
                    <span className="tabular-nums text-[11px] opacity-80">
                      {project.members}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <p className="px-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Workspace Views
                </p>
                <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2 rounded-md bg-secondary/70 px-2.5 py-1.5 font-medium text-foreground">
                    <CheckCircle2 className="size-3.5" />
                    Tasks &amp; Subtasks
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5">
                    <Users className="size-3.5" />
                    Team Members
                  </div>
                  <div className="flex items-center gap-2 rounded-md px-2.5 py-1.5">
                    <FileText className="size-3.5" />
                    Project Notes
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Team online</span>
                <span className="tabular-nums text-muted-foreground">4 / 5</span>
              </div>
              <div className="mt-2.5 flex -space-x-2">
                {TEAM_AVATARS.map((member) => (
                  <Avatar
                    key={member.initials}
                    className="size-7 border-2 border-card"
                  >
                    <AvatarFallback className="text-[10px]">
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Project Task Area */}
          <div className="p-5 text-left sm:p-6 md:col-span-8 lg:col-span-9">
            {/* Project header & progress */}
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold tracking-tight text-foreground">
                    Taskora Web App
                  </h2>
                  <Badge variant="secondary">Admin</Badge>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Core workspace features, RBAC endpoints &amp; attachments
                </p>
              </div>

              <div className="w-full sm:w-48">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Sprint progress</span>
                  <span className="font-semibold tabular-nums text-foreground">
                    {currentStage.progress}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    animate={{ width: `${currentStage.progress}%` }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>

            {/* Animated Featured Task */}
            <div className="mt-5 space-y-3">
              <motion.div
                layout
                className="rounded-lg border border-primary/35 bg-primary/[0.03] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5">
                      <StatusIcon stageKey={currentStage.key} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Implement role-based task &amp; subtask permissions
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <CheckCircle2 className="size-3.5" />
                          {currentStage.completedSubtasks}/
                          {FEATURED_SUBTASKS.length} subtasks
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Paperclip className="size-3.5" />2 attachments
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStage.key}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Badge variant={currentStage.badgeVariant}>
                          {currentStage.label}
                        </Badge>
                      </motion.div>
                    </AnimatePresence>

                    <Avatar className="size-7">
                      <AvatarFallback className="text-[10px]">MJ</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                {/* Live Subtasks Checklist */}
                <div className="mt-3.5 space-y-2 border-t border-border/80 pt-3">
                  {FEATURED_SUBTASKS.map((subtask, idx) => {
                    const isDone = idx < currentStage.completedSubtasks;
                    return (
                      <div
                        key={subtask}
                        className="flex items-center gap-2.5 text-xs"
                      >
                        <motion.span
                          animate={{
                            backgroundColor: isDone
                              ? "var(--color-primary)"
                              : "transparent",
                            borderColor: isDone
                              ? "var(--color-primary)"
                              : "var(--color-border)",
                          }}
                          transition={{ duration: 0.25 }}
                          className="flex size-4 shrink-0 items-center justify-center rounded-xs border"
                        >
                          {isDone ? (
                            <Check className="size-3 text-primary-foreground" />
                          ) : null}
                        </motion.span>
                        <span
                          className={cn(
                            "transition-colors",
                            isDone
                              ? "text-muted-foreground line-through"
                              : "text-foreground",
                          )}
                        >
                          {subtask}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Secondary tasks */}
              {STATIC_TASKS.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-4 shrink-0 text-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {task.subtasks}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Badge variant={task.badgeVariant}>{task.status}</Badge>
                    <Avatar className="size-7">
                      <AvatarFallback className="text-[10px]">
                        {task.assignee}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
