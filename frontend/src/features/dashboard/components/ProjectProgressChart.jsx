import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/shared/EmptyState";

export function ProjectProgressChart({ data }) {
  const hasTasks = data.some((project) => project.total > 0);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Tasks by Project</CardTitle>
        <CardDescription>
          Completed vs. active workload across your projects
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {data.length === 0 || !hasTasks ? (
          <EmptyState
            icon={BarChart3}
            title="No project activity yet"
            description="Once projects have tasks, workload comparisons will appear here."
            className="h-60"
          />
        ) : (
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "var(--accent)", opacity: 0.5 }}
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    borderColor: "var(--border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "var(--popover-foreground)",
                  }}
                />
                <Bar
                  dataKey="completed"
                  name="Completed"
                  stackId="tasks"
                  fill="#059669"
                  radius={[0, 0, 4, 4]}
                />
                <Bar
                  dataKey="inProgress"
                  name="In Progress"
                  stackId="tasks"
                  fill="#d97706"
                />
                <Bar
                  dataKey="todo"
                  name="Todo"
                  stackId="tasks"
                  fill="var(--primary)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
