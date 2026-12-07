import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createProjectNoteApi,
  deleteProjectNoteApi,
  getProjectNotesApi,
  updateProjectNoteApi,
} from "@/features/notes/api";
import { getApiErrorMessage } from "@/utils/api-error";

export function useProjectNotes(projectId) {
  return useQuery({
    queryKey: ["notes", projectId],
    queryFn: () => getProjectNotesApi(projectId),
    enabled: Boolean(projectId),
  });
}

export function useCreateProjectNote(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content) => createProjectNoteApi({ projectId, content }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
      toast.success(response?.message || "Note created successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to create note"));
    },
  });
}

export function useUpdateProjectNote(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ noteId, content }) =>
      updateProjectNoteApi({ projectId, noteId, content }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
      toast.success(response?.message || "Note updated successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to update note"));
    },
  });
}

export function useDeleteProjectNote(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (noteId) => deleteProjectNoteApi({ projectId, noteId }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["notes", projectId] });
      toast.success(response?.message || "Note deleted successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to delete note"));
    },
  });
}
