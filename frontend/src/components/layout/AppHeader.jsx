import { Fragment } from "react";
import { Link, useLocation } from "react-router";
import { Bell, ChevronRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { getRouteBreadcrumb } from "@/constants/navigation";

export function AppHeader({ onOpenMobileMenu }) {
  const location = useLocation();
  const crumbs = getRouteBreadcrumb(location.pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-xs sm:px-6">
      {/* Left: mobile drawer trigger + breadcrumb */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="size-8 md:hidden"
        >
          <Menu className="size-4" />
        </Button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm"
        >
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <Fragment key={crumb}>
                {idx > 0 ? (
                  <ChevronRight className="size-3.5 text-muted-foreground" />
                ) : null}
                <span
                  className={
                    isLast
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  }
                >
                  {crumb}
                </span>
              </Fragment>
            );
          })}
        </nav>
      </div>

      {/* Right: notifications, theme toggle, profile menu */}
      <div className="flex items-center gap-1.5">
        <Button
          variant="ghost"
          size="icon"
          asChild
          aria-label="Notifications"
          className="size-8 text-muted-foreground hover:text-foreground"
        >
          <Link to="/app/notifications">
            <Bell className="size-4" />
          </Link>
        </Button>

        <ThemeToggle />

        <UserProfileMenu />
      </div>
    </header>
  );
}
