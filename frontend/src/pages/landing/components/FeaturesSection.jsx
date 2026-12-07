import { motion } from "motion/react";
import {
  CheckSquare,
  FileText,
  FolderKanban,
  Paperclip,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    title: "Project management",
    description:
      "Create dedicated project workspaces with clear ownership, member counts, and focused descriptions.",
    icon: FolderKanban,
    span: "md:col-span-3 lg:col-span-4",
    preview: (
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <div className="rounded-md border border-border bg-surface p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Core Platform</span>
            <span className="tabular-nums text-muted-foreground">6 members</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-secondary">
            <div className="h-full w-4/5 rounded-full bg-primary" />
          </div>
        </div>
        <div className="rounded-md border border-border bg-surface p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Client Portal</span>
            <span className="tabular-nums text-muted-foreground">4 members</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-secondary">
            <div className="h-full w-3/5 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Role-based permissions",
    description:
      "Three-tier access control across Admin, Project Admin, and Member keeps sensitive actions protected.",
    icon: ShieldCheck,
    span: "md:col-span-3 lg:col-span-2",
    preview: (
      <div className="mt-5 flex flex-wrap gap-1.5">
        <Badge variant="default">Admin</Badge>
        <Badge variant="secondary">Project Admin</Badge>
        <Badge variant="outline">Member</Badge>
      </div>
    ),
  },
  {
    title: "Task & subtask organization",
    description:
      "Break complex deliverables into structured tasks with checklist subtasks and clear Todo, In Progress, and Completed states.",
    icon: CheckSquare,
    span: "md:col-span-3 lg:col-span-2",
    preview: (
      <div className="mt-5 space-y-1.5 text-xs">
        <div className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5">
          <span className="text-muted-foreground line-through">API schema</span>
          <Badge variant="success">Completed</Badge>
        </div>
        <div className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5">
          <span className="text-foreground">Kanban board</span>
          <Badge variant="warning">In Progress</Badge>
        </div>
      </div>
    ),
  },
  {
    title: "Team collaboration",
    description:
      "Invite teammates via email, assign tasks directly to project members, and let members update subtask completion status.",
    icon: Users,
    span: "md:col-span-3 lg:col-span-4",
    preview: (
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">
            AK
          </span>
          <div>
            <p className="font-medium text-foreground">alex@taskora.dev</p>
            <p className="text-muted-foreground">Invited as Project Admin</p>
          </div>
        </div>
        <Badge variant="secondary">Active</Badge>
      </div>
    ),
  },
  {
    title: "File attachments",
    description:
      "Attach specs, screenshots, and supporting documents directly to tasks with full file metadata tracking.",
    icon: Paperclip,
    span: "md:col-span-3",
    preview: (
      <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1">
          <Paperclip className="size-3" />
          architecture-spec.pdf
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1">
          <Paperclip className="size-3" />
          wireframe-v2.png
        </span>
      </div>
    ),
  },
  {
    title: "Project notes",
    description:
      "Maintain centralized meeting summaries, decisions, and documentation right inside each project workspace.",
    icon: FileText,
    span: "md:col-span-3",
    preview: (
      <div className="mt-5 rounded-md border border-border bg-surface px-3 py-2.5 text-xs">
        <p className="font-medium text-foreground">Sprint 4 Release Notes</p>
        <p className="mt-1 line-clamp-1 text-muted-foreground">
          Finalized role-based access rules and email verification workflow...
        </p>
      </div>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-16 border-b border-border bg-surface/40 py-20 sm:py-24"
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

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
                className={cn(
                  "flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/20",
                  feature.span,
                )}
              >
                <div>
                  <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>

                {feature.preview}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
