import { Link } from "react-router";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight, FolderKanban, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/shared/EmptyState";
import { ROLE_META } from "@/constants/enums";

export function RecentProjectsCard({ projects }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Recent Projects</CardTitle>
          <CardDescription>Your latest active workspaces</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/app/projects">
            View all
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent>
        {projects.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No projects yet"
            description="Create your first project to organize tasks, notes, and team members."
            action={
              <Button size="sm" asChild>
                <Link to="/app/projects">Go to Projects</Link>
              </Button>
            }
          />
        ) : (
          <div className="space-y-2.5">
            {projects.map((item) => {
              const { project, role } = item;
              const roleInfo = ROLE_META[role] || {
                label: role,
                badgeVariant: "outline",
              };

              return (
                <Link
                  key={project._id}
                  to={`/app/projects/${project._id}`}
                  className="flex items-start justify-between gap-4 rounded-lg border border-border bg-surface/50 p-3.5 transition-colors hover:border-foreground/20 hover:bg-accent/40"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {project.name}
                      </p>
                      <Badge variant={roleInfo.badgeVariant}>
                        {roleInfo.label}
                      </Badge>
                    </div>
                    {project.description ? (
                      <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                        {project.description}
                      </p>
                    ) : null}
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Users className="size-3.5" />
                        {project.members ?? 1}{" "}
                        {project.members === 1 ? "member" : "members"}
                      </span>
                      {project.createdAt ? (
                        <span>
                          Created{" "}
                          {formatDistanceToNow(new Date(project.createdAt), {
                            addSuffix: true,
                          })}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
