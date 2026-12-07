import { useDroppable } from "@dnd-kit/core";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KanbanTaskCard } from "@/features/tasks/components/KanbanTaskCard";
import { cn } from "@/lib/utils";

export function KanbanColumn({
  statusKey,
  label,
  dotColor,
  tasks,
  projectId,
  canManage,
  onCreateInColumn,
  onEditTask,
  onDeleteTask,
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: statusKey,
    data: {
      type: "column",
      status: statusKey,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex min-h-[26rem] flex-col rounded-xl border border-border bg-surface/60 p-3 transition-colors",
        isOver && "border-primary/60 bg-primary/[0.04]",
      )}
    >
      {/* Column header */}
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span
            className="size-2.5 rounded-full"
            style={{ backgroundColor: dotColor }}
          />
          <h3 className="text-xs font-semibold tracking-wide text-foreground uppercase">
            {label}
          </h3>
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
            {tasks.length}
          </span>
        </div>

        {canManage ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onCreateInColumn(statusKey)}
            aria-label={`Add task to ${label}`}
            className="size-7 text-muted-foreground hover:text-foreground"
          >
            <Plus className="size-3.5" />
          </Button>
        ) : null}
      </div>

      {/* Column task list */}
      <div className="flex flex-1 flex-col gap-2.5">
        {tasks.length === 0 ? (
          <div
            className={cn(
              "flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/80 px-3 py-8 text-center text-xs text-muted-foreground",
              isOver && "border-primary/50 text-primary",
            )}
          >
            {isOver
              ? `Drop to move to ${label}`
              : canManage
                ? "Drag a task here or click +"
                : "No tasks in this column"}
          </div>
        ) : (
          tasks.map((task) => (
            <KanbanTaskCard
              key={task._id}
              task={task}
              projectId={projectId}
              canManage={canManage}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
}
