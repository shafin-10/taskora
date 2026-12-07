import { apiClient } from "@/lib/axios";

export async function getProjectMembersApi(projectId) {
  const { data } = await apiClient.get(`/projects/${projectId}/members`);
  return data?.data ?? [];
}

export async function addProjectMemberApi({ projectId, email, role }) {
  const { data } = await apiClient.post(`/projects/${projectId}/members`, {
    email,
    role,
  });
  return data;
}

export async function updateProjectMemberRoleApi({
  projectId,
  userId,
  newRole,
}) {
  const { data } = await apiClient.put(
    `/projects/${projectId}/members/${userId}`,
    { newRole },
  );
  return data;
}

export async function removeProjectMemberApi({ projectId, userId }) {
  const { data } = await apiClient.delete(
    `/projects/${projectId}/members/${userId}`,
  );
  return data;
}
