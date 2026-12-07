import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ListChecks, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  useCreateSubtask,
  useDeleteSubtask,
  useUpdateSubtask,
} from "@/features/tasks/hooks";
import { subtaskSchema } from "@/features/tasks/schemas";
import { cn } from "@/lib/utils";

export function SubtasksSection({ projectId, taskId, subtasks = [], canManage }) {
  const createSubtask = useCreateSubtask(projectId, taskId);
  const updateSubtask = useUpdateSubtask(projectId, taskId);
  const deleteSubtask = useDeleteSubtask(projectId, taskId);

  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(subtaskSchema),
    defaultValues: { title: "" },
  });

  const completedCount = subtasks.filter((st) => st.isCompleted).length;
  const progress =
    subtasks.length > 0
      ? Math.round((completedCount / subtasks.length) * 100)
      : 0;

  const handleAddSubtask = async ({ title }) => {
    try {
      await createSubtask.mutateAsync(title);
      reset();
    } catch {
      // Handled by mutation onError
    }
  };

  const handleToggleComplete = (subtask) => {
    updateSubtask.mutate({
      subTaskId: subtask._id,
      isCompleted: !subtask.isCompleted,
    });
  };

  const handleSaveTitle = async (subTaskId) => {
    const trimmed = editingTitle.trim();
    if (!trimmed) return;

    try {
      await updateSubtask.mutateAsync({ subTaskId, title: trimmed });
      setEditingId(null);
      setEditingTitle("");
    } catch {
      // Handled by mutation onError
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Subtasks</CardTitle>
            <CardDescription>
              {subtasks.length > 0
                ? `${completedCount} of ${subtasks.length} completed (${progress}%)`
                : "Break this task down into actionable steps"}
            </CardDescription>
          </div>

          {subtasks.length > 0 ? (
            <span className="text-xs font-semibold tabular-nums text-foreground">
              {progress}%
            </span>
          ) : null}
        </div>

        {subtasks.length > 0 ? (
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-4">
        {canManage ? (
          <form
            onSubmit={handleSubmit(handleAddSubtask)}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <div className="flex-1">
              <Input
                placeholder="Add a subtask..."
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              {errors.title ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.title.message}
                </p>
              ) : null}
            </div>
            <Button
              type="submit"
              size="sm"
              className="h-9 shrink-0"
              disabled={createSubtask.isPending}
            >
              {createSubtask.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Plus className="size-4" />
              )}
              Add
            </Button>
          </form>
        ) : null}

        {subtasks.length === 0 ? (
          <EmptyState
            icon={ListChecks}
            title="No subtasks yet"
            description={
              canManage
                ? "Add subtasks above to track progress step by step."
                : "No subtasks have been added to this task yet."
            }
          />
        ) : (
          <ul className="divide-y divide-border rounded-lg border border-border">
            {subtasks.map((subtask) => {
              const isEditing = editingId === subtask._id;
              return (
                <li
                  key={subtask._id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleComplete(subtask)}
                      aria-label={
                        subtask.isCompleted
                          ? `Mark "${subtask.title}" incomplete`
                          : `Mark "${subtask.title}" complete`
                      }
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-xs border transition-colors",
                        subtask.isCompleted
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-input bg-background hover:border-primary",
                      )}
                    >
                      {subtask.isCompleted ? <Check className="size-3" /> : null}
                    </button>

                    {isEditing ? (
                      <div className="flex flex-1 items-center gap-2">
                        <Input
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="h-8 text-sm"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleSaveTitle(subtask._id);
                            }
                            if (e.key === "Escape") {
                              setEditingId(null);
                              setEditingTitle("");
                            }
                          }}
                        />
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => handleSaveTitle(subtask._id)}
                          disabled={
                            !editingTitle.trim() || updateSubtask.isPending
                          }
                        >
                          Save
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setEditingId(null);
                            setEditingTitle("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <span
                        className={cn(
                          "truncate text-sm",
                          subtask.isCompleted
                            ? "text-muted-foreground line-through"
                            : "text-foreground",
                        )}
                      >
                        {subtask.title}
                      </span>
                    )}
                  </div>

                  {canManage && !isEditing ? (
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7 text-muted-foreground hover:text-foreground"
                        onClick={() => {
                          setEditingId(subtask._id);
                          setEditingTitle(subtask.title);
                        }}
                        aria-label="Edit subtask"
                      >
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7 text-muted-foreground hover:text-destructive"
                        onClick={() => deleteSubtask.mutate(subtask._id)}
                        disabled={deleteSubtask.isPending}
                        aria-label="Delete subtask"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
