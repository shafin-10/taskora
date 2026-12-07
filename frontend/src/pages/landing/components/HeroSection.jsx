import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardPreview } from "@/pages/landing/components/DashboardPreview";
import { GITHUB_REPO_URL } from "@/constants/links";

export function HeroSection() {
  return (
    <section className="border-b border-border bg-background pt-16 pb-20 sm:pt-24 sm:pb-28">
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

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            Every project. Every task. One workspace.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Organize projects, break work into tasks and subtasks, assign team
            members with role-based permissions, and keep project notes and
            files together without losing track of what matters.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link to="/register">
                Get Started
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
