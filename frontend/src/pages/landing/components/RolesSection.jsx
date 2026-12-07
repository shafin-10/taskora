import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Shield, ShieldCheck, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PERMISSIONS = [
  { key: "createProject", label: "Create, update & delete projects" },
  {
    key: "manageMembers",
    label: "Invite members, update roles & remove members",
  },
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
    allowed: [
      "createProject",
      "manageMembers",
      "manageNotes",
      "manageTasks",
      "manageSubtasks",
      "updateSubtaskStatus",
      "viewWorkspace",
    ],
  },
  {
    id: "project_admin",
    name: "Project Admin",
    badge: "Delivery lead",
    icon: Shield,
    summary:
      "Leads responsible for planning sprints, creating and assigning tasks, organizing subtasks, and tracking delivery.",
    allowed: [
      "manageTasks",
      "manageSubtasks",
      "updateSubtaskStatus",
      "viewWorkspace",
    ],
  },
  {
    id: "member",
    name: "Member",
    badge: "Contributor",
    icon: User,
    summary:
      "Team contributors who view project plans, notes, and assigned tasks, and mark subtasks complete as work progresses.",
    allowed: ["updateSubtaskStatus", "viewWorkspace"],
  },
];

export function RolesSection() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay || reduceMotion) return undefined;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3400);

    return () => clearInterval(timer);
  }, [autoPlay, reduceMotion]);

  const activeRole = ROLES[roleIndex];
  const ActiveIcon = activeRole.icon;

  const allowedPermissions = PERMISSIONS.filter((perm) =>
    activeRole.allowed.includes(perm.key),
  );

  const handleSelectRole = (index) => {
    setRoleIndex(index);
    setAutoPlay(false);
  };

  return (
    <section
      id="roles"
      className="scroll-mt-20 border-b border-border bg-surface/40 py-20 sm:py-24"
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
              Explore what each team member can manage across projects, tasks,
              subtasks, and notes.
            </p>
          </div>

          {/* Interactive + auto-playing role selector */}
          <div className="flex items-center gap-2 self-start">
            <div
              role="tablist"
              aria-label="Project roles"
              className="inline-flex rounded-lg border border-border bg-card p-1"
            >
              {ROLES.map((role, idx) => {
                const isSelected = idx === roleIndex;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectRole(idx)}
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

            {!autoPlay ? (
              <button
                type="button"
                onClick={() => setAutoPlay(true)}
                className="rounded-md border border-border bg-card px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Auto-play
              </button>
            ) : null}
          </div>
        </div>

        {/* Role detail card */}
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card md:h-[31rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid h-full min-h-[31rem] grid-cols-1 divide-y divide-border md:grid-cols-12 md:divide-x md:divide-y-0"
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

              {/* Allowed permissions animated one by one */}
              <div className="p-6 sm:p-8 md:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Allowed Permissions
                </p>

                <ul className="mt-4 space-y-2.5">
                  {allowedPermissions.map((perm, index) => (
                    <motion.li
                      key={`${activeRole.id}-${perm.key}`}
                      initial={
                        reduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, x: -16, y: 6 }
                      }
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: reduceMotion ? 0 : index * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface/60 px-3.5 py-2.5 text-sm"
                    >
                      <span className="flex items-center gap-2.5 text-foreground">
                        <motion.span
                          initial={
                            reduceMotion ? { scale: 1 } : { scale: 0.6 }
                          }
                          animate={{ scale: 1 }}
                          transition={{
                            duration: 0.25,
                            delay: reduceMotion ? 0 : index * 0.09 + 0.06,
                          }}
                          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success"
                        >
                          <Check className="size-3" />
                        </motion.span>
                        <span>{perm.label}</span>
                      </span>

                      <span className="shrink-0 text-xs font-medium text-success">
                        Allowed
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
