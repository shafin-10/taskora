import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  FolderKanban,
  Paperclip,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const TASK_STAGES = [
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

// Full choreographed sequence across Tasks -> Team Members -> Project Notes
const TIMELINE = [
  { view: "tasks", subStep: 0 },
  { view: "tasks", subStep: 1 },
  { view: "tasks", subStep: 2 },
  { view: "members", subStep: 0 },
  { view: "members", subStep: 1 },
  { view: "notes", subStep: 0 },
  { view: "notes", subStep: 1 },
];

const WORKSPACE_VIEWS = [
  { id: "tasks", label: "Tasks & Subtasks", shortLabel: "Tasks", icon: CheckCircle2 },
  { id: "members", label: "Team Members", shortLabel: "Members", icon: Users },
  { id: "notes", label: "Project Notes", shortLabel: "Notes", icon: FileText },
];

const SIDEBAR_PROJECTS = [
  { name: "Taskora Web App", members: 5, active: true },
  { name: "Mobile Companion", members: 4, active: false },
  { name: "API v1 Release", members: 6, active: false },
];

const TEAM_AVATARS = [
  { initials: "LC", role: "Admin" },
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
    assignee: "LC",
    subtasks: "2/2 subtasks",
  },
];

const BASE_MEMBERS = [
  {
    id: "m-1",
    initials: "LC",
    name: "Liam Carter",
    handle: "@liam_c",
    role: "Admin",
    badgeVariant: "default",
  },
  {
    id: "m-2",
    initials: "AK",
    name: "Alex Kim",
    handle: "@alex_k",
    role: "Project Admin",
    badgeVariant: "secondary",
  },
  {
    id: "m-3",
    initials: "MJ",
    name: "Maya Jensen",
    handle: "@maya_j",
    role: "Member",
    badgeVariant: "outline",
    promotedRole: "Project Admin",
    promotedVariant: "secondary",
  },
  {
    id: "m-4",
    initials: "NT",
    name: "Nadia Tan",
    handle: "@nadia_t",
    role: "Member",
    badgeVariant: "outline",
  },
];

const NEW_INVITED_MEMBER = {
  id: "m-5",
  initials: "DR",
  name: "Daniel Reyes",
  handle: "@daniel_r",
  role: "Member",
  badgeVariant: "outline",
};

const BASE_NOTES = [
  {
    id: "n-1",
    title: "Sprint 4 Architecture Decisions",
    author: "Liam Carter",
    initials: "LC",
    role: "Admin",
    time: "2h ago",
    content:
      "Standardized TanStack Query cache invalidation across projects, Kanban drops, and member role updates.",
  },
  {
    id: "n-2",
    title: "API Security & Auth Checklist",
    author: "Liam Carter",
    initials: "LC",
    role: "Admin",
    time: "Yesterday",
    content:
      "Verified httpOnly JWT cookies, SHA-256 hashed verification tokens, and cross-project RBAC isolation.",
  },
];

const NEW_PUBLISHED_NOTE = {
  id: "n-3",
  title: "v1.0 Release Sign-Off",
  author: "Shafin Rahman",
  initials: "SR",
  role: "Admin",
  time: "Just now",
  content:
    "All role permissions verified across Admin, Project Admin, and Member. Ready for production deployment.",
};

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
  const reduceMotion = useReducedMotion();
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay || reduceMotion) return undefined;

    const timer = setInterval(() => {
      setTimelineIndex((prev) => (prev + 1) % TIMELINE.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [autoPlay, reduceMotion]);

  const currentStep = TIMELINE[timelineIndex];
  const activeView = currentStep.view;
  const subStep = currentStep.subStep;

  const currentTaskStage =
    activeView === "tasks" ? TASK_STAGES[subStep] : TASK_STAGES[2];

  const handleSelectView = (viewId) => {
    const firstIdx = TIMELINE.findIndex((item) => item.view === viewId);
    if (firstIdx !== -1) {
      setTimelineIndex(firstIdx);
      setAutoPlay(false);
    }
  };

  const handleSelectSubStep = (viewId, targetSubStep) => {
    const idx = TIMELINE.findIndex(
      (item) => item.view === viewId && item.subStep === targetSubStep,
    );
    if (idx !== -1) {
      setTimelineIndex(idx);
      setAutoPlay(false);
    }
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
              app.taskora / projects / taskora-web-app /{" "}
              <span className="text-foreground">{activeView}</span>
            </span>
          </div>

          {/* Context-aware stage switcher */}
          <div className="flex items-center gap-2">
            {activeView === "tasks" ? (
              <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
                {TASK_STAGES.map((stage, idx) => {
                  const isActive = idx === subStep;
                  return (
                    <button
                      key={stage.key}
                      type="button"
                      onClick={() => handleSelectSubStep("tasks", idx)}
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
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-sm bg-secondary"
                        />
                      ) : null}
                      <span className="relative z-10">{stage.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : activeView === "members" ? (
              <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
                {["Team Roster", "Role Updated"].map((label, idx) => {
                  const isActive = idx === subStep;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => handleSelectSubStep("members", idx)}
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
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-sm bg-secondary"
                        />
                      ) : null}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center gap-1 rounded-md border border-border bg-background p-0.5">
                {["Saved Notes", "New Note"].map((label, idx) => {
                  const isActive = idx === subStep;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => handleSelectSubStep("notes", idx)}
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
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-sm bg-secondary"
                        />
                      ) : null}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {!autoPlay ? (
              <button
                type="button"
                onClick={() => setAutoPlay(true)}
                className="rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Auto-play
              </button>
            ) : null}
          </div>
        </div>

        {/* Mobile view switcher (< md) */}
        <div className="flex items-center gap-1 border-b border-border bg-surface/50 p-2 md:hidden">
          {WORKSPACE_VIEWS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectView(item.id)}
                className={cn(
                  "flex flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-3.5" />
                {item.shortLabel}
              </button>
            );
          })}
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
                      {project.active && activeView === "members" && subStep === 1
                        ? 5
                        : project.members}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <p className="px-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Workspace Views
                </p>
                <div className="mt-2 space-y-1 text-xs">
                  {WORKSPACE_VIEWS.map((view) => {
                    const Icon = view.icon;
                    const isActive = activeView === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => handleSelectView(view.id)}
                        className={cn(
                          "relative flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-medium transition-colors",
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="preview-active-view"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-md bg-secondary"
                          />
                        ) : null}
                        <Icon
                          className={cn(
                            "relative z-10 size-3.5",
                            isActive && "text-primary",
                          )}
                        />
                        <span className="relative z-10">{view.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Team online</span>
                <span className="tabular-nums text-muted-foreground">
                  {activeView === "members" && subStep === 1 ? "5 / 5" : "4 / 5"}
                </span>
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
                <AnimatePresence>
                  {activeView === "members" && subStep === 1 ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                    >
                      <Avatar className="size-7 border-2 border-primary/50">
                        <AvatarFallback className="bg-primary/15 text-[10px] font-semibold text-primary">
                          DR
                        </AvatarFallback>
                      </Avatar>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </aside>

          {/* Main Project Workspace Area */}
          <div className="min-h-[25.5rem] p-5 text-left sm:p-6 md:col-span-8 lg:col-span-9">
            {/* Project header */}
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold tracking-tight text-foreground">
                    Taskora Web App
                  </h2>
                  <Badge variant="default">Admin</Badge>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {activeView === "tasks"
                    ? "Core workspace features, RBAC endpoints & attachments"
                    : activeView === "members"
                      ? "Invite teammates and assign Admin, Project Admin, or Member roles"
                      : "Shared meeting summaries, architecture decisions & release notes"}
                </p>
              </div>

              {activeView === "tasks" ? (
                <div className="w-full sm:w-48">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Sprint progress
                    </span>
                    <span className="font-semibold tabular-nums text-foreground">
                      {currentTaskStage.progress}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      animate={{ width: `${currentTaskStage.progress}%` }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              ) : activeView === "members" ? (
                <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground sm:self-auto">
                  <ShieldCheck className="size-3.5 text-primary" />
                  Role-based access active
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 self-start rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground sm:self-auto">
                  <FileText className="size-3.5 text-primary" />
                  {subStep === 1 ? "3 project notes" : "2 project notes"}
                </div>
              )}
            </div>

            {/* Animated View Switcher Body */}
            <AnimatePresence mode="wait">
              {activeView === "tasks" ? (
                <motion.div
                  key="view-tasks"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-3"
                >
                  {/* Animated Featured Task */}
                  <motion.div
                    layout
                    className="rounded-lg border border-primary/35 bg-primary/[0.03] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-0.5">
                          <StatusIcon stageKey={currentTaskStage.key} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            Implement role-based task &amp; subtask permissions
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <CheckCircle2 className="size-3.5" />
                              {currentTaskStage.completedSubtasks}/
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
                            key={currentTaskStage.key}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Badge variant={currentTaskStage.badgeVariant}>
                              {currentTaskStage.label}
                            </Badge>
                          </motion.div>
                        </AnimatePresence>

                        <Avatar className="size-7">
                          <AvatarFallback className="text-[10px]">
                            MJ
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    </div>

                    {/* Live Subtasks Checklist */}
                    <div className="mt-3.5 space-y-2 border-t border-border/80 pt-3">
                      {FEATURED_SUBTASKS.map((subtask, idx) => {
                        const isDone = idx < currentTaskStage.completedSubtasks;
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
                </motion.div>
              ) : activeView === "members" ? (
                <motion.div
                  key="view-members"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-2.5"
                >
                  {/* Live role assignment banner */}
                  <AnimatePresence>
                    {subStep === 1 ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0, y: -6 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-2.5 flex items-center justify-between rounded-lg border border-primary/35 bg-primary/[0.06] px-3.5 py-2 text-xs">
                          <span className="inline-flex items-center gap-2 font-medium text-foreground">
                            <Sparkles className="size-3.5 text-primary" />
                            Maya Jensen assigned{" "}
                            <strong className="text-primary">
                              Project Admin
                            </strong>{" "}
                            &amp; Daniel Reyes invited
                          </span>
                          <Badge variant="default">Live RBAC</Badge>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {/* Member rows */}
                  {BASE_MEMBERS.map((member) => {
                    const isPromoted =
                      subStep === 1 && Boolean(member.promotedRole);
                    const displayedRole = isPromoted
                      ? member.promotedRole
                      : member.role;
                    const displayedVariant = isPromoted
                      ? member.promotedVariant
                      : member.badgeVariant;

                    return (
                      <motion.div
                        key={member.id}
                        layout
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-lg border px-4 py-3 transition-colors",
                          isPromoted
                            ? "border-primary/40 bg-primary/[0.04]"
                            : "border-border bg-background",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="size-8">
                            <AvatarFallback className="text-[11px] font-medium">
                              {member.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {member.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {member.handle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={displayedRole}
                              initial={{ opacity: 0, scale: 0.88, y: -4 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.88, y: 4 }}
                              transition={{ duration: 0.22 }}
                            >
                              <Badge variant={displayedVariant}>
                                {displayedRole}
                              </Badge>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Newly invited member animating in */}
                  <AnimatePresence>
                    {subStep === 1 ? (
                      <motion.div
                        key={NEW_INVITED_MEMBER.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.28 }}
                        className="flex items-center justify-between gap-3 rounded-lg border border-success/40 bg-success/[0.04] px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="size-8">
                            <AvatarFallback className="bg-success/15 text-[11px] font-medium text-success">
                              {NEW_INVITED_MEMBER.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <p className="text-sm font-medium text-foreground">
                                {NEW_INVITED_MEMBER.name}
                              </p>
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success">
                                <UserPlus className="size-3" />
                                Just added
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {NEW_INVITED_MEMBER.handle}
                            </p>
                          </div>
                        </div>
                        <Badge variant={NEW_INVITED_MEMBER.badgeVariant}>
                          {NEW_INVITED_MEMBER.role}
                        </Badge>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  key="view-notes"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-3"
                >
                  {/* Newly published Admin note animating in */}
                  <AnimatePresence>
                    {subStep === 1 ? (
                      <motion.div
                        key={NEW_PUBLISHED_NOTE.id}
                        initial={{ opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                        className="rounded-lg border border-primary/40 bg-primary/[0.04] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <Avatar className="size-7">
                              <AvatarFallback className="bg-primary/15 text-[10px] font-semibold text-primary">
                                {NEW_PUBLISHED_NOTE.initials}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {NEW_PUBLISHED_NOTE.title}
                              </p>
                              <p className="text-[11px] text-muted-foreground">
                                {NEW_PUBLISHED_NOTE.author} &middot;{" "}
                                {NEW_PUBLISHED_NOTE.time}
                              </p>
                            </div>
                          </div>
                          <Badge variant="default">
                            Published by {NEW_PUBLISHED_NOTE.role}
                          </Badge>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-foreground/90">
                          {NEW_PUBLISHED_NOTE.content}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {/* Existing project notes */}
                  {BASE_NOTES.map((note) => (
                    <motion.div
                      key={note.id}
                      layout
                      className="rounded-lg border border-border bg-background p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <Avatar className="size-7">
                            <AvatarFallback className="text-[10px]">
                              {note.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {note.title}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {note.author} &middot; {note.time}
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary">{note.role}</Badge>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                        {note.content}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
