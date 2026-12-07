import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TASK_STATUS_META, TaskStatusEnum } from "@/constants/enums";
import { taskSchema } from "@/features/tasks/schemas";

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 1 * 1000 * 1000; // 1 MB (matches backend Multer limit)

export function TaskFormDialog({
  open,
  onOpenChange,
  task = null,
  defaultStatus = TaskStatusEnum.TODO,
  members = [],
  onSubmit,
  isSubmitting = false,
}) {
  const isEditing = Boolean(task);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [fileError, setFileError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: defaultStatus,
      assignedTo: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        title: task?.title || "",
        description: task?.description || "",
        status: task?.status || defaultStatus,
        assignedTo: task?.assignedTo?._id || task?.assignedTo || "",
      });
      setSelectedFiles([]);
      setFileError("");
    }
  }, [open, task, defaultStatus, reset]);

  const handleFileChange = (event) => {
    setFileError("");
    const incoming = Array.from(event.target.files || []);
    if (incoming.length === 0) return;

    const oversized = incoming.find((f) => f.size > MAX_FILE_SIZE_BYTES);
    if (oversized) {
      setFileError(`"${oversized.name}" exceeds the 1 MB file size limit.`);
      return;
    }

    const combined = [...selectedFiles, ...incoming].slice(0, MAX_FILES);
    if (selectedFiles.length + incoming.length > MAX_FILES) {
      setFileError(`You can attach at most ${MAX_FILES} files per upload.`);
    }

    setSelectedFiles(combined);
    event.target.value = "";
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setFileError("");
  };

  const handleFormSubmit = async (values) => {
    try {
      await onSubmit({
        ...values,
        assignedTo: values.assignedTo || undefined,
        files: selectedFiles,
      });
      onOpenChange(false);
    } catch {
      // Handled by mutation onError
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit task" : "Create task"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update task details, status, assignee, or add new file attachments."
              : "Add a new task to this project workspace."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              placeholder="e.g. Build project invitation workflow"
              aria-invalid={Boolean(errors.title)}
              {...register("title")}
            />
            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-description">
              Description{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <Textarea
              id="task-description"
              rows={3}
              placeholder="Describe deliverables, context, or acceptance criteria..."
              aria-invalid={Boolean(errors.description)}
              {...register("description")}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="task-status">Status</Label>
              <select
                id="task-status"
                {...register("status")}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
              >
                {Object.values(TaskStatusEnum).map((statusKey) => (
                  <option key={statusKey} value={statusKey}>
                    {TASK_STATUS_META[statusKey].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-assignee">Assignee</Label>
              <select
                id="task-assignee"
                {...register("assignedTo")}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
              >
                <option value="">Unassigned</option>
                {members.map((member) => {
                  const user = member.user;
                  if (!user?._id) return null;
                  return (
                    <option key={user._id} value={user._id}>
                      {user.fullName || user.username} (@{user.username})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-attachments">
              Attachments{" "}
              <span className="font-normal text-muted-foreground">
                (up to 5 files, 1 MB each)
              </span>
            </Label>
            <Input
              id="task-attachments"
              type="file"
              multiple
              onChange={handleFileChange}
              className="cursor-pointer py-1.5 text-xs"
            />
            {fileError ? (
              <p className="text-xs text-destructive">{fileError}</p>
            ) : null}

            {selectedFiles.length > 0 ? (
              <ul className="mt-2 space-y-1.5">
                {selectedFiles.map((file, idx) => (
                  <li
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs"
                  >
                    <span className="flex min-w-0 items-center gap-1.5 truncate text-foreground">
                      <Paperclip className="size-3 shrink-0 text-muted-foreground" />
                      <span className="truncate">{file.name}</span>
                      <span className="shrink-0 text-muted-foreground">
                        ({Math.max(1, Math.round(file.size / 1024))} KB)
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="ml-2 text-muted-foreground hover:text-destructive"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="size-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  {isEditing ? "Saving..." : "Creating..."}
                </>
              ) : isEditing ? (
                "Save changes"
              ) : (
                "Create task"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
