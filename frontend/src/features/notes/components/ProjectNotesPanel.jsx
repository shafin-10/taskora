import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formatDistanceToNow } from "date-fns";
import { FileText, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  useCreateProjectNote,
  useDeleteProjectNote,
  useProjectNotes,
  useUpdateProjectNote,
} from "@/features/notes/hooks";
import { projectNoteSchema } from "@/features/notes/schemas";

function getAuthorInitials(author) {
  const name = author?.fullName || author?.username || "U";
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ProjectNotesPanel({ projectId, isAdmin }) {
  const { data: notes = [], isLoading } = useProjectNotes(projectId);
  const createNote = useCreateProjectNote(projectId);
  const updateNote = useUpdateProjectNote(projectId);
  const deleteNote = useDeleteProjectNote(projectId);

  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectNoteSchema),
    defaultValues: { content: "" },
  });

  const handleCreate = async ({ content }) => {
    try {
      await createNote.mutateAsync(content);
      reset();
    } catch {
      // Handled by mutation onError
    }
  };

  const startEdit = (note) => {
    setEditingNoteId(note._id);
    setEditingContent(note.content);
  };

  const cancelEdit = () => {
    setEditingNoteId(null);
    setEditingContent("");
  };

  const handleSaveEdit = async (noteId) => {
    const trimmed = editingContent.trim();
    if (!trimmed) return;

    try {
      await updateNote.mutateAsync({ noteId, content: trimmed });
      cancelEdit();
    } catch {
      // Handled by mutation onError
    }
  };

  return (
    <div className="space-y-5">
      {isAdmin ? (
        <Card>
          <CardContent className="p-4">
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-3">
              <Textarea
                rows={3}
                placeholder="Write a project note, meeting summary, or decision..."
                aria-invalid={Boolean(errors.content)}
                {...register("content")}
              />
              {errors.content ? (
                <p className="text-xs text-destructive">
                  {errors.content.message}
                </p>
              ) : null}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  size="sm"
                  disabled={createNote.isPending}
                >
                  {createNote.isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus className="size-4" />
                      Add Note
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      ) : notes.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No project notes yet"
          description={
            isAdmin
              ? "Add your first note above to share meeting summaries and key project decisions."
              : "Project admins can publish shared notes here for the team."
          }
        />
      ) : (
        <div className="space-y-3">
          {notes.map((note) => {
            const isEditing = editingNoteId === note._id;
            const authorName =
              note.createdBy?.fullName || note.createdBy?.username || "Unknown";

            return (
              <Card key={note._id}>
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-7">
                        {note.createdBy?.avatar?.url ? (
                          <AvatarImage
                            src={note.createdBy.avatar.url}
                            alt={authorName}
                          />
                        ) : null}
                        <AvatarFallback className="text-[10px]">
                          {getAuthorInitials(note.createdBy)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          {authorName}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {note.createdAt
                            ? formatDistanceToNow(new Date(note.createdAt), {
                                addSuffix: true,
                              })
                            : ""}
                        </p>
                      </div>
                    </div>

                    {isAdmin && !isEditing ? (
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-8 text-muted-foreground hover:text-foreground"
                          onClick={() => startEdit(note)}
                          aria-label="Edit note"
                        >
                          <Pencil className="size-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-8 text-muted-foreground hover:text-destructive"
                          onClick={() => deleteNote.mutate(note._id)}
                          disabled={deleteNote.isPending}
                          aria-label="Delete note"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    ) : null}
                  </div>

                  {isEditing ? (
                    <div className="mt-3 space-y-2.5">
                      <Textarea
                        rows={3}
                        value={editingContent}
                        onChange={(e) => setEditingContent(e.target.value)}
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          disabled={
                            !editingContent.trim() || updateNote.isPending
                          }
                          onClick={() => handleSaveEdit(note._id)}
                        >
                          {updateNote.isPending ? "Saving..." : "Save changes"}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                      {note.content}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
