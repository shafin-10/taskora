import { CheckCircle2, Clock, FolderKanban, ListTodo } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function DashboardStats({ summary }) {
  const cards = [
    {
      label: "Total Projects",
      value: summary.totalProjects,
      subtext: `${summary.adminProjects} managed as Admin`,
      icon: FolderKanban,
      labelClass: "text-primary",
      valueClass: "text-primary",
      iconBoxClass: "border-primary/20 bg-primary/10 text-primary",
    },
    {
      label: "Total Tasks",
      value: summary.totalTasks,
      subtext: `${summary.todoCount} waiting in Todo`,
      icon: ListTodo,
      labelClass: "text-info",
      valueClass: "text-info",
      iconBoxClass: "border-info/20 bg-info/10 text-info",
    },
    {
      label: "In Progress",
      value: summary.inProgressCount,
      subtext: "Active tasks underway",
      icon: Clock,
      labelClass: "text-warning",
      valueClass: "text-warning",
      iconBoxClass: "border-warning/25 bg-warning/10 text-warning",
    },
    {
      label: "Completed",
      value: summary.completedCount,
      subtext: `${summary.completionRate}% overall completion`,
      icon: CheckCircle2,
      labelClass: "text-success",
      valueClass: "text-success",
      iconBoxClass: "border-success/20 bg-success/10 text-success",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className={cn("text-xs font-semibold", stat.labelClass)}>
                  {stat.label}
                </p>
                <div
                  className={cn(
                    "flex size-8 items-center justify-center rounded-md border",
                    stat.iconBoxClass,
                  )}
                >
                  <Icon className="size-4" />
                </div>
              </div>
              <p
                className={cn(
                  "mt-3 text-2xl font-semibold tracking-tight tabular-nums",
                  stat.valueClass,
                )}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.subtext}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
