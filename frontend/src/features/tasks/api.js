import { apiClient } from "@/lib/axios";

export async function getProjectTasksApi(projectId) {
  const { data } = await apiClient.get(`/tasks/${projectId}`);
  return data?.data ?? [];
}

export async function getTaskByIdApi({ projectId, taskId }) {
  const { data } = await apiClient.get(`/tasks/${projectId}/t/${taskId}`);
  return data?.data ?? null;
}

export async function createTaskApi({
  projectId,
  title,
  description,
  assignedTo,
  status,
  files = [],
}) {
  const formData = new FormData();
  formData.append("title", title);
  if (description) formData.append("description", description);
  if (assignedTo) formData.append("assignedTo", assignedTo);
  if (status) formData.append("status", status);
  files.forEach((file) => {
    formData.append("attachments", file);
  });

  const { data } = await apiClient.post(`/tasks/${projectId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function updateTaskApi({
  projectId,
  taskId,
  title,
  description,
  assignedTo,
  status,
  files = [],
}) {
  if (files && files.length > 0) {
    const formData = new FormData();
    if (title !== undefined) formData.append("title", title);
    if (description !== undefined) formData.append("description", description);
    if (assignedTo !== undefined) formData.append("assignedTo", assignedTo);
    if (status !== undefined) formData.append("status", status);
    files.forEach((file) => {
      formData.append("attachments", file);
    });

    const { data } = await apiClient.put(
      `/tasks/${projectId}/t/${taskId}`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );
    return data;
  }

  const payload = {};
  if (title !== undefined) payload.title = title;
  if (description !== undefined) payload.description = description;
  if (assignedTo !== undefined) payload.assignedTo = assignedTo;
  if (status !== undefined) payload.status = status;

  const { data } = await apiClient.put(
    `/tasks/${projectId}/t/${taskId}`,
    payload,
  );
  return data;
}

export async function deleteTaskApi({ projectId, taskId }) {
  const { data } = await apiClient.delete(`/tasks/${projectId}/t/${taskId}`);
  return data;
}

export async function createSubtaskApi({ projectId, taskId, title }) {
  const { data } = await apiClient.post(
    `/tasks/${projectId}/t/${taskId}/subtasks`,
    { title },
  );
  return data;
}

export async function updateSubtaskApi({
  projectId,
  subTaskId,
  title,
  isCompleted,
}) {
  const payload = {};
  if (title !== undefined) payload.title = title;
  if (isCompleted !== undefined) payload.isCompleted = isCompleted;

  const { data } = await apiClient.put(
    `/tasks/${projectId}/st/${subTaskId}`,
    payload,
  );
  return data;
}

export async function deleteSubtaskApi({ projectId, subTaskId }) {
  const { data } = await apiClient.delete(
    `/tasks/${projectId}/st/${subTaskId}`,
  );
  return data;
}
