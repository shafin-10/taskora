import { Link } from "react-router";
import { formatDistanceToNow } from "date-fns";
import {
  ExternalLink,
  MoreHorizontal,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROLE_META, UserRoleEnum } from "@/constants/enums";

export function ProjectCard({ item, onEdit, onDelete }) {
  const { project, role } = item;
  const isAdmin = role === UserRoleEnum.ADMIN;
  const roleInfo = ROLE_META[role] || {
    label: role,
    badgeVariant: "outline",
  };

  return (
    <Card className="group flex flex-col justify-between transition-colors hover:border-foreground/20">
      <CardContent className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/app/projects/${project._id}`}
              className="min-w-0 flex-1"
            >
              <h3 className="truncate text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {project.name}
              </h3>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
                  aria-label="Project options"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to={`/app/projects/${project._id}`}>
                    <ExternalLink className="size-4" />
                    Open project
                  </Link>
                </DropdownMenuItem>
                {isAdmin ? (
                  <>
                    <DropdownMenuItem onClick={() => onEdit(project)}>
                      <Pencil className="size-4" />
                      Edit project
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(project)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="size-4" />
                      Delete project
                    </DropdownMenuItem>
                  </>
                ) : null}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
            {project.description || "No description provided."}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2.5">
            <Badge variant={roleInfo.badgeVariant}>{roleInfo.label}</Badge>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Users className="size-3.5" />
              {project.members ?? 1}
            </span>
          </div>

          {project.createdAt ? (
            <span>
              {formatDistanceToNow(new Date(project.createdAt), {
                addSuffix: true,
              })}
            </span>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
