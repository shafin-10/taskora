import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/shared/EmptyState";

export function TaskStatusChart({ data, totalTasks }) {
  const nonZeroData = data.filter((item) => item.value > 0);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Task Status Distribution</CardTitle>
        <CardDescription>
          Breakdown of tasks across Todo, In Progress, and Completed
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {totalTasks === 0 ? (
          <EmptyState
            icon={PieChartIcon}
            title="No task data yet"
            description="Create tasks inside a project to see your status breakdown here."
            className="h-60"
          />
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={nonZeroData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={54}
                    outerRadius={80}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {nonZeroData.map((entry) => (
                      <Cell key={entry.key} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      borderColor: "var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "var(--popover-foreground)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              {data.map((item) => (
                <div key={item.key} className="flex items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-semibold tabular-nums text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
