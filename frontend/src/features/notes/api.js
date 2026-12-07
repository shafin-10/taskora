import { apiClient } from "@/lib/axios";

export async function getProjectNotesApi(projectId) {
  const { data } = await apiClient.get(`/notes/${projectId}`);
  return data?.data ?? [];
}

export async function createProjectNoteApi({ projectId, content }) {
  const { data } = await apiClient.post(`/notes/${projectId}`, { content });
  return data;
}

export async function updateProjectNoteApi({ projectId, noteId, content }) {
  const { data } = await apiClient.put(`/notes/${projectId}/n/${noteId}`, {
    content,
  });
  return data;
}

export async function deleteProjectNoteApi({ projectId, noteId }) {
  const { data } = await apiClient.delete(`/notes/${projectId}/n/${noteId}`);
  return data;
}
