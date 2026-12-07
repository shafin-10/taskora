import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addProjectMemberApi,
  getProjectMembersApi,
  removeProjectMemberApi,
  updateProjectMemberRoleApi,
} from "@/features/members/api";
import { getApiErrorMessage } from "@/utils/api-error";

export function useProjectMembers(projectId) {
  return useQuery({
    queryKey: ["members", projectId],
    queryFn: () => getProjectMembersApi(projectId),
    enabled: Boolean(projectId),
  });
}

export function useAddProjectMember(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, role }) =>
      addProjectMemberApi({ projectId, email, role }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["members", projectId] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success(response?.message || "Member added to project");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to add project member"));
    },
  });
}

export function useUpdateMemberRole(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, newRole }) =>
      updateProjectMemberRoleApi({ projectId, userId, newRole }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["members", projectId] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success(response?.message || "Member role updated");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to update member role"));
    },
  });
}

export function useRemoveProjectMember(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId) => removeProjectMemberApi({ projectId, userId }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["members", projectId] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success(response?.message || "Member removed from project");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to remove member"));
    },
  });
}
