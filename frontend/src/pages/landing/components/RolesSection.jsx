import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Minus, Shield, ShieldCheck, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PERMISSIONS = [
  { key: "createProject", label: "Create, update & delete projects" },
  { key: "manageMembers", label: "Invite members, update roles & remove members" },
  { key: "manageNotes", label: "Create, update & delete project notes" },
  { key: "manageTasks", label: "Create, update & delete tasks" },
  { key: "manageSubtasks", label: "Create & delete subtasks" },
  { key: "updateSubtaskStatus", label: "Update subtask completion status" },
  { key: "viewWorkspace", label: "View project details, tasks & notes" },
];

const ROLES = [
  {
    id: "admin",
    name: "Admin",
    badge: "Full control",
    icon: ShieldCheck,
    summary:
      "Project owners who manage workspace settings, team membership, role assignments, and official project notes.",
    allowed: {
      createProject: true,
      manageMembers: true,
      manageNotes: true,
      manageTasks: true,
      manageSubtasks: true,
      updateSubtaskStatus: true,
      viewWorkspace: true,
    },
  },
  {
    id: "project_admin",
    name: "Project Admin",
    badge: "Delivery lead",
    icon: Shield,
    summary:
      "Leads responsible for planning sprints, creating and assigning tasks, organizing subtasks, and tracking delivery.",
    allowed: {
      createProject: false,
      manageMembers: false,
      manageNotes: false,
      manageTasks: true,
      manageSubtasks: true,
      updateSubtaskStatus: true,
      viewWorkspace: true,
    },
  },
  {
    id: "member",
    name: "Member",
    badge: "Contributor",
    icon: User,
    summary:
      "Team contributors who view project plans, notes, and assigned tasks, and mark subtasks complete as work progresses.",
    allowed: {
      createProject: false,
      manageMembers: false,
      manageNotes: false,
      manageTasks: false,
      manageSubtasks: false,
      updateSubtaskStatus: true,
      viewWorkspace: true,
    },
  },
];

export function RolesSection() {
  const [selectedRoleId, setSelectedRoleId] = useState("admin");
  const activeRole =
    ROLES.find((role) => role.id === selectedRoleId) || ROLES[0];
  const ActiveIcon = activeRole.icon;

  return (
    <section
      id="roles"
      className="scroll-mt-16 border-b border-border bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Role-Based Collaboration
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Clear permissions for every teammate
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Select a role to explore what each team member can manage across
              projects, tasks, subtasks, and notes.
            </p>
          </div>

          {/* Interactive role selector */}
          <div
            role="tablist"
            aria-label="Project roles"
            className="inline-flex self-start rounded-lg border border-border bg-card p-1"
          >
            {ROLES.map((role) => {
              const isSelected = role.id === selectedRoleId;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRoleId(role.id)}
                  className={cn(
                    "relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    isSelected
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="active-role-tab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-primary"
                    />
                  ) : null}
                  <span className="relative z-10">{role.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Role detail card */}
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 divide-y divide-border md:grid-cols-12 md:divide-x md:divide-y-0"
            >
              {/* Role overview */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ActiveIcon className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {activeRole.name}
                      </h3>
                      <Badge variant="secondary" className="mt-0.5">
                        {activeRole.badge}
                      </Badge>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {activeRole.summary}
                  </p>
                </div>

                <div className="mt-8 rounded-lg border border-border bg-surface p-3.5 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Role key:</span>{" "}
                  <code className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-foreground">
                    {activeRole.id}
                  </code>
                </div>
              </div>

              {/* Permissions matrix list */}
              <div className="p-6 sm:p-8 md:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Permissions
                </p>
                <ul className="mt-4 space-y-3">
                  {PERMISSIONS.map((perm) => {
                    const isAllowed = activeRole.allowed[perm.key];
                    return (
                      <li
                        key={perm.key}
                        className="flex items-center justify-between gap-4 text-sm"
                      >
                        <span
                          className={cn(
                            isAllowed
                              ? "text-foreground"
                              : "text-muted-foreground/70",
                          )}
                        >
                          {perm.label}
                        </span>
                        {isAllowed ? (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
                            <Check className="size-3.5" />
                            Allowed
                          </span>
                        ) : (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                            <Minus className="size-3.5" />
                            Restricted
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
