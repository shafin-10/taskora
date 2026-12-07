import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Github,
  Kanban,
  Paperclip,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth.store";
import { GITHUB_REPO_URL } from "@/constants/links";

export function FinalCtaSection() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const reduceMotion = useReducedMotion();

  const cardHover = reduceMotion ? undefined : { y: -4 };

  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
          {/* Subtle Indigo background accent behind the masonry collage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-primary/12 blur-3xl dark:bg-primary/18"
          />

          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left column: Headline, copy & CTAs */}
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative z-10 p-8 sm:p-12 lg:col-span-6 lg:pr-8"
            >
              <Badge variant="default" className="mb-4">
                Free &amp; open source
              </Badge>

              <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
                Ready to bring order to your next project?
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
                Create your free workspace in seconds, or inspect the
                open-source full-stack codebase on GitHub.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild>
                  <Link to={isAuthenticated ? "/app/dashboard" : "/register"}>
                    {isAuthenticated ? "Open Dashboard" : "Launch Workspace"}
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

            {/* Right column: Staggered 2-column Masonry Product Showcase */}
            <div className="relative border-t border-border bg-surface/50 p-6 sm:p-8 lg:col-span-6 lg:border-t-0 lg:border-l">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {/* Masonry Column 1 */}
                <div className="space-y-3.5">
                  {/* Tile 1 (tall): Kanban Board Snapshot */}
                  <motion.div
                    initial={
                      reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={cardHover}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: 0.05 }}
                    className="rounded-xl border border-border bg-card p-4 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                        <Kanban className="size-3.5 text-primary" />
                        Kanban Board
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums text-primary">
                        84%
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      <div className="space-y-1.5 rounded-md bg-surface p-1.5">
                        <span className="block h-1.5 w-8 rounded-full bg-muted-foreground/35" />
                        <div className="h-7 rounded-sm border border-border bg-card" />
                        <div className="h-5 rounded-sm border border-border bg-card" />
                      </div>
                      <div className="space-y-1.5 rounded-md bg-surface p-1.5">
                        <span className="block h-1.5 w-9 rounded-full bg-warning/70" />
                        <div className="h-8 rounded-sm border border-primary/40 bg-primary/10" />
                        <div className="h-6 rounded-sm border border-border bg-card" />
                      </div>
                      <div className="space-y-1.5 rounded-md bg-surface p-1.5">
                        <span className="block h-1.5 w-7 rounded-full bg-success/70" />
                        <div className="h-6 rounded-sm border border-border bg-card" />
                        <div className="h-7 rounded-sm border border-border bg-card" />
                        <div className="h-4 rounded-sm border border-border bg-card" />
                      </div>
                    </div>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full w-4/5 rounded-full bg-primary" />
                    </div>
                  </motion.div>

                  {/* Tile 2 (compact): Attachments */}
                  <motion.div
                    initial={
                      reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={cardHover}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="rounded-xl border border-border bg-card p-4 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <Paperclip className="size-3.5 text-primary" />
                      Task Attachments
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5">
                        <span className="truncate font-medium text-foreground">
                          sprint-spec.pdf
                        </span>
                        <span className="text-muted-foreground">420 KB</span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5">
                        <span className="truncate font-medium text-foreground">
                          wireframes.png
                        </span>
                        <span className="text-muted-foreground">280 KB</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Masonry Column 2 (offset down for staggered masonry feel) */}
                <div className="space-y-3.5 sm:mt-6">
                  {/* Tile 3 (compact): Role-Based Team */}
                  <motion.div
                    initial={
                      reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={cardHover}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="rounded-xl border border-border bg-card p-4 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                        <Users className="size-3.5 text-primary" />
                        Team Roles
                      </span>
                      <ShieldCheck className="size-3.5 text-primary" />
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {["LC", "AK", "MJ", "NT"].map((initials) => (
                          <Avatar
                            key={initials}
                            className="size-7 border-2 border-card"
                          >
                            <AvatarFallback className="text-[10px] font-medium">
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <span className="text-[11px] tabular-nums text-muted-foreground">
                        +2 online
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      <Badge variant="default" className="text-[10px]">
                        Admin
                      </Badge>
                      <Badge variant="secondary" className="text-[10px]">
                        Project Admin
                      </Badge>
                      <Badge variant="outline" className="text-[10px]">
                        Member
                      </Badge>
                    </div>
                  </motion.div>

                  {/* Tile 4 (tall): Project Notes & Subtasks */}
                  <motion.div
                    initial={
                      reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={cardHover}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="rounded-xl border border-border bg-card p-4 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                        <FileText className="size-3.5 text-primary" />
                        Notes &amp; Subtasks
                      </span>
                      <CheckCircle2 className="size-3.5 text-success" />
                    </div>

                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                      Release checklist finalized and shared with every project
                      member.
                    </p>

                    <div className="mt-3 space-y-1.5 border-t border-border pt-2.5 text-[11px]">
                      {[
                        "Verify JWT refresh cookies",
                        "Assign sprint leads",
                        "Publish project notes",
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <span className="flex size-3.5 shrink-0 items-center justify-center rounded-xs bg-primary text-primary-foreground">
                            <Check className="size-2.5" />
                          </span>
                          <span className="truncate text-foreground">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
