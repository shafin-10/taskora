import { Monitor, Moon, PanelLeft, Sun } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUIStore } from "@/stores/ui.store";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    description: "Clean bright surfaces",
    icon: Sun,
  },
  {
    id: "dark",
    label: "Dark",
    description: "Low-glare dark workspace",
    icon: Moon,
  },
  {
    id: "system",
    label: "System",
    description: "Match OS appearance",
    icon: Monitor,
  },
];

export function PreferencesCard() {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);
  const setSidebarCollapsed = useUIStore((state) => state.setSidebarCollapsed);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Choose how Taskora looks across your browser session.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {THEME_OPTIONS.map((option) => {
              const Icon = option.icon;
              const selected = theme === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTheme(option.id)}
                  className={cn(
                    "flex flex-col items-start rounded-lg border p-4 text-left transition-colors",
                    selected
                      ? "border-primary bg-primary/[0.06]"
                      : "border-border bg-surface/50 hover:border-foreground/20",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4",
                      selected ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <span className="mt-3 text-sm font-medium text-foreground">
                    {option.label}
                  </span>
                  <span className="mt-0.5 text-xs text-muted-foreground">
                    {option.description}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Navigation Layout</CardTitle>
          <CardDescription>
            Control whether the desktop sidebar stays expanded or compact.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground">
                <PanelLeft className="size-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Compact sidebar
                </p>
                <p className="text-xs text-muted-foreground">
                  Show icons only on desktop to maximize workspace width.
                </p>
              </div>
            </div>

            <div className="inline-flex rounded-lg border border-border bg-surface p-0.5">
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  !sidebarCollapsed
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Expanded
              </button>
              <button
                type="button"
                onClick={() => setSidebarCollapsed(true)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  sidebarCollapsed
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Compact
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
