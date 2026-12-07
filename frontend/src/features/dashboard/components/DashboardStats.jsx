import { CheckCircle2, Clock, FolderKanban, ListTodo } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardStats({ summary }) {
  const cards = [
    {
      label: "Total Projects",
      value: summary.totalProjects,
      subtext: `${summary.adminProjects} managed as Admin`,
      icon: FolderKanban,
    },
    {
      label: "Total Tasks",
      value: summary.totalTasks,
      subtext: `${summary.todoCount} waiting in Todo`,
      icon: ListTodo,
    },
    {
      label: "In Progress",
      value: summary.inProgressCount,
      subtext: "Active tasks underway",
      icon: Clock,
    },
    {
      label: "Completed",
      value: summary.completedCount,
      subtext: `${summary.completionRate}% overall completion`,
      icon: CheckCircle2,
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
                <p className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <div className="flex size-8 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground">
                  <Icon className="size-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-foreground">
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
