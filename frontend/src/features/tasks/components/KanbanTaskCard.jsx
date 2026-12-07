import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { formatDistanceToNow } from "date-fns";
import {
  ExternalLink,
  GripVertical,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Trash2,
} from "lucide-react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

function getInitials(user) {
  const source = user?.fullName || user?.username || "?";
  return source
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TaskCardBody({
  task,
  projectId,
  canManage,
  onEdit,
  onDelete,
  onCardClick,
  isOverlay = false,
}) {
  const attachmentCount = task.attachments?.length || 0;
  const assignee = task.assignedTo;
  const timestamp = task.updatedAt || task.createdAt;

  return (
    <div
      onClick={onCardClick}
      className={cn(
        "rounded-lg border border-border bg-card p-3.5 text-left shadow-xs transition-colors",
        !isOverlay && "cursor-pointer hover:border-primary/40",
        isOverlay && "rotate-1 border-primary/40 shadow-md",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-start gap-1.5">
          {canManage ? (
            <GripVertical className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/60" />
          ) : null}
          <Link
            to={`/app/projects/${projectId}/tasks/${task._id}`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="line-clamp-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {task.title}
          </Link>
        </div>

        {!isOverlay ? (
          <div
            data-no-card-nav="true"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
                  aria-label="Task actions"
                >
                  <MoreHorizontal className="size-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to={`/app/projects/${projectId}/tasks/${task._id}`}>
                    <ExternalLink className="size-4" />
                    Open details
                  </Link>
                </DropdownMenuItem>
                {canManage ? (
                  <>
                    <DropdownMenuItem onClick={() => onEdit(task)}>
                      <Pencil className="size-4" />
                      Edit task
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(task)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="size-4" />
                      Delete task
                    </DropdownMenuItem>
                  </>
                ) : null}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : null}
      </div>

      {task.description ? (
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {task.description}
        </p>
      ) : null}

      <div className="mt-3 flex items-center justify-between gap-2 pt-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2.5">
          {attachmentCount > 0 ? (
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Paperclip className="size-3" />
              {attachmentCount}
            </span>
          ) : null}
          {timestamp ? (
            <span>
              {formatDistanceToNow(new Date(timestamp), { addSuffix: true })}
            </span>
          ) : null}
        </div>

        {assignee ? (
          <div
            data-no-card-nav="true"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <AnimatedTooltip
              avatarClassName="size-7"
              items={[
                {
                  id: assignee._id || assignee.username || "assignee",
                  name: assignee.fullName || assignee.username || "Assignee",
                  designation: assignee.username
                    ? `@${assignee.username}`
                    : "Assigned",
                  image: assignee.avatar?.url,
                },
              ]}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function KanbanTaskCard({
  task,
  projectId,
  canManage,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();
  const wasDraggedRef = useRef(false);

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task._id,
      disabled: !canManage,
      data: {
        task,
        status: task.status,
      },
    });

  useEffect(() => {
    if (isDragging) {
      wasDraggedRef.current = true;
    }
  }, [isDragging]);

  const handleCardClick = (event) => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    if (event.target.closest("[data-no-card-nav='true']")) {
      return;
    }
    navigate(`/app/projects/${projectId}/tasks/${task._id}`);
  };

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(canManage ? { ...listeners, ...attributes } : {})}
      onPointerDown={(event) => {
        wasDraggedRef.current = false;
        listeners?.onPointerDown?.(event);
      }}
      className={cn(
        canManage ? "cursor-pointer active:cursor-grabbing" : "cursor-pointer",
        isDragging && "opacity-35",
      )}
    >
      <TaskCardBody
        task={task}
        projectId={projectId}
        canManage={canManage}
        onEdit={onEdit}
        onDelete={onDelete}
        onCardClick={handleCardClick}
      />
    </div>
  );
}
