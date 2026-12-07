import { useState } from "react";
import { Link } from "react-router";
import { Github, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NoiseBackground } from "@/components/ui/noise-background";
import { TaskoraLogo } from "@/components/shared/TaskoraLogo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { useAuthStore } from "@/stores/auth.store";
import { GITHUB_REPO_URL } from "@/constants/links";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it Works" },
];

export function PublicNavbar() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pointer-events-auto flex h-14 items-center justify-between rounded-2xl border border-border/75 bg-background/55 px-4 shadow-xs backdrop-blur-md sm:px-5">
          <Link to="/" className="focus-visible:outline-none">
            <TaskoraLogo />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="size-4" />
              GitHub
            </a>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            {isAuthenticated ? (
              <Button size="sm" asChild>
                <Link to="/app/dashboard">Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/login">Login</Link>
                </Button>
                <NoiseBackground
                  containerClassName="w-fit p-1 rounded-full"
                  gradientColors={[
                    "rgb(255, 100, 150)",
                    "rgb(100, 150, 255)",
                    "rgb(255, 200, 100)",
                  ]}
                >
                  <Link
                    to="/register"
                    className="inline-flex h-full w-full cursor-pointer items-center rounded-full bg-amber-600 px-3.5 py-1.5 text-xs font-medium text-amber-50 shadow-xs transition-all duration-100 hover:bg-amber-600/90 active:scale-98 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-500/90"
                  >
                    Launch Workspace &rarr;
                  </Link>
                </NoiseBackground>
              </>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen ? (
          <div className="pointer-events-auto mt-2 rounded-2xl border border-border/75 bg-background/90 px-4 py-4 shadow-sm backdrop-blur-md md:hidden">
            <nav className="flex flex-col gap-3 text-sm">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Github className="size-4" />
                GitHub
              </a>
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              {isAuthenticated ? (
                <Button size="sm" asChild className="w-full">
                  <Link
                    to="/app/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </Button>
              ) : (
                <>
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                      Login
                    </Link>
                  </Button>
                  <Button size="sm" asChild className="w-full">
                    <Link
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Launch Workspace
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
