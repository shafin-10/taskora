import {
  CheckSquare,
  FileText,
  FolderKanban,
  Paperclip,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

const FEATURES = [
  {
    title: "Project management",
    description:
      "Create dedicated project workspaces with clear ownership, member counts, and focused descriptions.",
    icon: <FolderKanban className="h-4 w-4 text-primary" />,
    className: "md:col-span-2",
    header: (
      <div className="flex h-full min-h-[6rem] w-full flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200/70 p-4 dark:from-neutral-900 dark:to-neutral-800">
        <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-3 shadow-xs">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Core Platform</span>
              <span className="tabular-nums text-muted-foreground">
                6 members
              </span>
            </div>
            <div className="mt-2.5 h-1.5 w-full rounded-full bg-secondary">
              <div className="h-full w-4/5 rounded-full bg-primary" />
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 shadow-xs">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Client Portal</span>
              <span className="tabular-nums text-muted-foreground">
                4 members
              </span>
            </div>
            <div className="mt-2.5 h-1.5 w-full rounded-full bg-secondary">
              <div className="h-full w-3/5 rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Role-based permissions",
    description:
      "Three-tier access control across Admin, Project Admin, and Member keeps sensitive actions protected.",
    icon: <ShieldCheck className="h-4 w-4 text-primary" />,
    className: "",
    header: (
      <div className="flex h-full min-h-[6rem] w-full flex-1 flex-wrap content-center items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200/70 p-4 dark:from-neutral-900 dark:to-neutral-800">
        <Badge variant="default">Admin</Badge>
        <Badge variant="secondary">Project Admin</Badge>
        <Badge variant="outline">Member</Badge>
      </div>
    ),
  },
  {
    title: "Task & subtask organization",
    description:
      "Break deliverables into tasks and checklists across Todo, In Progress, and Completed.",
    icon: <CheckSquare className="h-4 w-4 text-primary" />,
    className: "",
    header: (
      <div className="flex h-full min-h-[6rem] w-full flex-1 flex-col justify-center gap-2 rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200/70 p-3.5 text-xs dark:from-neutral-900 dark:to-neutral-800">
        <div className="flex items-center justify-between rounded-md border border-border bg-card px-2.5 py-1.5">
          <span className="truncate text-muted-foreground line-through">
            API schema
          </span>
          <Badge variant="success">Completed</Badge>
        </div>
        <div className="flex items-center justify-between rounded-md border border-border bg-card px-2.5 py-1.5">
          <span className="truncate text-foreground">Kanban board</span>
          <Badge variant="warning">In Progress</Badge>
        </div>
      </div>
    ),
  },
  {
    title: "Team collaboration",
    description:
      "Invite teammates via email, assign tasks directly to project members, and let members update subtask completion status.",
    icon: <Users className="h-4 w-4 text-primary" />,
    className: "md:col-span-2",
    header: (
      <div className="flex h-full min-h-[6rem] w-full flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200/70 p-4 dark:from-neutral-900 dark:to-neutral-800">
        <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-xs shadow-xs">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
              AK
            </span>
            <div>
              <p className="font-medium text-foreground">alex@taskora.dev</p>
              <p className="text-muted-foreground">Invited as Project Admin</p>
            </div>
          </div>
          <Badge variant="secondary">Active</Badge>
        </div>
      </div>
    ),
  },
  {
    title: "File attachments",
    description:
      "Attach specs, screenshots, and supporting documents directly to tasks with full file metadata tracking.",
    icon: <Paperclip className="h-4 w-4 text-primary" />,
    className: "md:col-span-2",
    header: (
      <div className="flex h-full min-h-[6rem] w-full flex-1 flex-wrap content-center items-center justify-center gap-2.5 rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200/70 p-4 text-xs text-muted-foreground dark:from-neutral-900 dark:to-neutral-800">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-foreground shadow-xs">
          <Paperclip className="size-3.5 text-primary" />
          architecture-spec.pdf
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-foreground shadow-xs">
          <Paperclip className="size-3.5 text-primary" />
          wireframe-v2.png
        </span>
      </div>
    ),
  },
  {
    title: "Project notes",
    description:
      "Maintain centralized meeting summaries, decisions, and documentation right inside each project workspace.",
    icon: <FileText className="h-4 w-4 text-primary" />,
    className: "",
    header: (
      <div className="flex h-full min-h-[6rem] w-full flex-1 items-center rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200/70 p-3.5 text-xs dark:from-neutral-900 dark:to-neutral-800">
        <div className="w-full rounded-lg border border-border bg-card p-3 shadow-xs">
          <p className="font-medium text-foreground">Sprint 4 Release Notes</p>
          <p className="mt-1 line-clamp-2 text-muted-foreground">
            Finalized role-based access rules and email verification workflow...
          </p>
        </div>
      </div>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-border bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Features
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything your team needs to ship on time
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Designed around a clean project hierarchy so work stays organized
            from kickoff notes down to individual subtasks.
          </p>
        </div>

        <BentoGrid className="mt-12 max-w-none">
          {FEATURES.map((item) => (
            <BentoGridItem
              key={item.title}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={item.className}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
