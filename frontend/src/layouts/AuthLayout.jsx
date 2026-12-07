import { Link, Outlet } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { TaskoraLogo } from "@/components/shared/TaskoraLogo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-surface text-foreground">
      {/* Minimal top bar */}
      <header className="flex h-16 items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
        <ThemeToggle />
      </header>

      {/* Centered auth card */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 pt-2 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full max-w-[420px]"
        >
          <div className="mb-6 flex justify-center">
            <Link to="/">
              <TaskoraLogo />
            </Link>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs sm:p-8">
            <Outlet />
          </div>
        </motion.div>
      </main>
    </div>
  );
}
