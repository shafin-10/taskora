import { apiClient } from "@/lib/axios";

export async function getProjectsApi() {
  const { data } = await apiClient.get("/projects");
  return data?.data ?? [];
}

export async function getProjectByIdApi(projectId) {
  const { data } = await apiClient.get(`/projects/${projectId}`);
  return data?.data ?? null;
}

export async function createProjectApi(payload) {
  const { data } = await apiClient.post("/projects", payload);
  return data;
}

export async function updateProjectApi({ projectId, ...payload }) {
  const { data } = await apiClient.put(`/projects/${projectId}`, payload);
  return data;
}

export async function deleteProjectApi(projectId) {
  const { data } = await apiClient.delete(`/projects/${projectId}`);
  return data;
}
