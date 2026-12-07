import { motion } from "motion/react";
import { FolderPlus, ListChecks, UserPlus } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Create a project",
    description:
      "Start a dedicated workspace with a clear name, description, and project notes to align everyone from day one.",
    icon: FolderPlus,
  },
  {
    number: "02",
    title: "Invite your team",
    description:
      "Add collaborators by email and assign Admin, Project Admin, or Member roles based on their responsibilities.",
    icon: UserPlus,
  },
  {
    number: "03",
    title: "Organize and complete tasks",
    description:
      "Create tasks with attachments and subtasks, assign owners, and track progress from Todo to Completed.",
    icon: ListChecks,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            How it Works
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From idea to shipped in three simple steps
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            No complex setup or cluttered workflows. Spin up a workspace and get
            your team moving in minutes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="relative rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
