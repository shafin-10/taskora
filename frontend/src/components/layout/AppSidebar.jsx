import { Link, NavLink } from "react-router";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TaskoraLogo } from "@/components/shared/TaskoraLogo";
import { APP_NAVIGATION_GROUPS } from "@/constants/navigation";
import { useUIStore } from "@/stores/ui.store";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  return (
    <aside
      className={cn(
        "hidden shrink-0 flex-col border-r border-border bg-card transition-[width] duration-200 md:flex",
        sidebarCollapsed ? "w-16" : "w-60",
      )}
    >
      {/* Top brand + collapse button */}
      <div
        className={cn(
          "flex h-14 items-center border-b border-border px-3",
          sidebarCollapsed ? "justify-center" : "justify-between px-4",
        )}
      >
        {!sidebarCollapsed ? (
          <Link to="/app/dashboard" className="focus-visible:outline-none">
            <TaskoraLogo />
          </Link>
        ) : null}

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="size-8 text-muted-foreground hover:text-foreground"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <PanelLeftClose className="size-4" />
          )}
        </Button>
      </div>

      {/* Navigation groups */}
      <nav
        aria-label="Workspace navigation"
        className="flex-1 space-y-5 overflow-y-auto px-2.5 py-4"
      >
        {APP_NAVIGATION_GROUPS.map((group) => (
          <div key={group.label}>
            {!sidebarCollapsed ? (
              <p className="mb-1.5 px-2.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                {group.label}
              </p>
            ) : null}

            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      title={sidebarCollapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                          sidebarCollapsed && "justify-center px-0",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground",
                        )
                      }
                    >
                      <Icon className="size-4 shrink-0" />
                      {!sidebarCollapsed ? (
                        <span className="truncate">{item.label}</span>
                      ) : null}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom footer */}
      <div className="border-t border-border p-3">
        <Link
          to="/"
          title={sidebarCollapsed ? "Taskora Home" : undefined}
          className={cn(
            "flex items-center rounded-md px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
            sidebarCollapsed && "justify-center px-0",
          )}
        >
          {sidebarCollapsed ? (
            <TaskoraLogo showWordmark={false} />
          ) : (
            <span>&larr; Public homepage</span>
          )}
        </Link>
      </div>
    </aside>
  );
}
