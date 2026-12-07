import { Link } from "react-router";
import { Github, Globe, Mail } from "lucide-react";
import { TaskoraLogo } from "@/components/shared/TaskoraLogo";
import { GITHUB_REPO_URL } from "@/constants/links";

const FOOTER_LINKS = [
  { label: "Features", href: "/#features", type: "anchor" },
  { label: "How it Works", href: "/#how-it-works", type: "anchor" },
  { label: "Roles", href: "/#roles", type: "anchor" },
  { label: "Sign In", href: "/login", type: "route" },
  { label: "Launch Workspace", href: "/register", type: "route" },
];

export function PublicFooter() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Centered brand logo & horizontal navigation */}
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="focus-visible:outline-none">
            <TaskoraLogo />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-muted-foreground"
          >
            {FOOTER_LINKS.map((item) =>
              item.type === "route" ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>

        {/* Dashed divider */}
        <div className="my-10 w-full border-t border-dashed border-border" />

        {/* Bottom copyright & social icon row */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Taskora. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Taskora on GitHub"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Github className="size-4" />
            </a>
            <Link
              to="/"
              aria-label="Taskora Website"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Globe className="size-4" />
            </Link>
            <Link
              to="/register"
              aria-label="Contact or Get Started"
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Mail className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
