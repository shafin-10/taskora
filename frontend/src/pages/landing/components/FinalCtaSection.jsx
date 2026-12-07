import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GITHUB_REPO_URL } from "@/constants/links";

export function FinalCtaSection() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="rounded-2xl border border-border bg-card px-6 py-14 text-center sm:px-12 sm:py-16"
        >
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ready to bring order to your next project?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
            Create your free workspace in seconds, or inspect the open-source
            full-stack codebase on GitHub.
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
      </div>
    </section>
  );
}
