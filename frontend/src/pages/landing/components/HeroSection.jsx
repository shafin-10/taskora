import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CanvasText } from "@/components/ui/canvas-text";
import { DashboardPreview } from "@/pages/landing/components/DashboardPreview";
import { HeroBackground } from "@/pages/landing/components/HeroBackground";
import { GITHUB_REPO_URL } from "@/constants/links";

const HERO_CANVAS_COLORS = [
  "rgba(199, 210, 254, 1)",
  "rgba(165, 180, 252, 0.95)",
  "rgba(129, 140, 248, 0.9)",
  "rgba(99, 102, 241, 0.85)",
  "rgba(167, 139, 250, 0.8)",
  "rgba(56, 189, 248, 0.75)",
  "rgba(245, 158, 11, 0.65)",
  "rgba(129, 140, 248, 0.55)",
  "rgba(165, 180, 252, 0.4)",
  "rgba(199, 210, 254, 0.25)",
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background pt-28 pb-20 sm:pt-36 sm:pb-28">
      <HeroBackground />
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto max-w-3xl"
        >
          <Badge variant="outline" className="mb-5 px-3 py-1 font-normal">
            Built for structured team execution
          </Badge>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.15]">
            Every project. Every task.{" "}
            <CanvasText
              text="One workspace."
              backgroundClassName="bg-indigo-600 dark:bg-indigo-500"
              colors={HERO_CANVAS_COLORS}
              lineGap={4}
              animationDuration={20}
              className="whitespace-nowrap align-baseline"
            />
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Organize projects, break work into tasks and subtasks, assign team
            members with role-based permissions, and keep project notes and
            files together without losing track of what matters.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link to="/register">
                Launch Workspace
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                <Github className="size-4" />
                View on GitHub
              </a>
            </Button>
          </div>
        </motion.div>

        <DashboardPreview />
      </div>
    </section>
  );
}
