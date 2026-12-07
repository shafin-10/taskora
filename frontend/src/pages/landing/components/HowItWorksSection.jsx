import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { FolderPlus, ListChecks, UserPlus } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Create a project",
    description:
      "Start a dedicated workspace with a clear name, description, and project notes to align everyone from day one.",
    icon: FolderPlus,
    range: [0.04, 0.3],
  },
  {
    number: "02",
    title: "Invite your team",
    description:
      "Add collaborators by email and assign Admin, Project Admin, or Member roles based on their responsibilities.",
    icon: UserPlus,
    range: [0.3, 0.58],
  },
  {
    number: "03",
    title: "Organize and complete tasks",
    description:
      "Create tasks with attachments and subtasks, assign owners, and track progress from Todo to Completed.",
    icon: ListChecks,
    range: [0.58, 0.86],
  },
];

function DesktopScrollStepCard({ step, progress, reduceMotion }) {
  const Icon = step.icon;
  const [start, end] = step.range;

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [48, 0]);
  const scale = useTransform(progress, [start, end], [0.94, 1]);

  return (
    <motion.div
      style={reduceMotion ? undefined : { opacity, y, scale }}
      className="relative rounded-xl border border-border bg-card p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-primary">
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
}

export function HowItWorksSection() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const barScaleX = useTransform(smoothProgress, [0.04, 0.86], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative scroll-mt-20 border-b border-border bg-background"
    >
      {/* Desktop scroll-scrubbed sticky showcase */}
      <div className="hidden md:block md:min-h-[210vh]">
        <div className="sticky top-20 flex min-h-[calc(100vh-5rem)] flex-col justify-center py-12">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                  How it Works
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  From idea to shipped in three simple steps
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  No complex setup or cluttered workflows. Spin up a workspace
                  and get your team moving in minutes.
                </p>
              </div>

              <div className="w-44 shrink-0">
                <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>01</span>
                  <span>02</span>
                  <span>03</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    style={
                      reduceMotion
                        ? { scaleX: 1 }
                        : { scaleX: barScaleX, transformOrigin: "0% 50%" }
                    }
                    className="h-full w-full rounded-full bg-primary"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {STEPS.map((step) => (
                <DesktopScrollStepCard
                  key={step.number}
                  step={step}
                  progress={smoothProgress}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile bidirectional scroll reveal */}
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:hidden">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            How it Works
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
            From idea to shipped in three simple steps
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            No complex setup or cluttered workflows. Spin up a workspace and get
            your team moving in minutes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 28, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-primary">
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
