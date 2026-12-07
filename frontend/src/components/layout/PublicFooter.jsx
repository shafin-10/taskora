import { Link } from "react-router";
import { Github } from "lucide-react";
import { TaskoraLogo } from "@/components/shared/TaskoraLogo";
import { GITHUB_REPO_URL } from "@/constants/links";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Link to="/">
            <TaskoraLogo />
          </Link>
          <p className="text-xs text-muted-foreground">
            Collaborative project and task management built for focused teams.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <a href="/#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a
            href="/#how-it-works"
            className="transition-colors hover:text-foreground"
          >
            How it Works
          </a>
          <a href="/#roles" className="transition-colors hover:text-foreground">
            Roles
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Github className="size-4" />
            GitHub
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>&copy; {new Date().getFullYear()} Taskora. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="transition-colors hover:text-foreground">
              Sign In
            </Link>
            <Link
              to="/register"
              className="transition-colors hover:text-foreground"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
