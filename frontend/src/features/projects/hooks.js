import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import {
  createProjectApi,
  deleteProjectApi,
  getProjectByIdApi,
  getProjectsApi,
  updateProjectApi,
} from "@/features/projects/api";
import { getApiErrorMessage } from "@/utils/api-error";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: getProjectsApi,
  });
}

export function useProject(projectId) {
  return useQuery({
    queryKey: ["project", projectId],
    queryFn: () => getProjectByIdApi(projectId),
    enabled: Boolean(projectId),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProjectApi,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success(response?.message || "Project created successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to create project"));
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProjectApi,
    onSuccess: (response, variables) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({
        queryKey: ["project", variables.projectId],
      });
      toast.success(response?.message || "Project updated successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to update project"));
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: deleteProjectApi,
    onSuccess: (response, projectId) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.removeQueries({ queryKey: ["project", projectId] });
      queryClient.removeQueries({ queryKey: ["tasks", projectId] });
      queryClient.removeQueries({ queryKey: ["notes", projectId] });
      toast.success(response?.message || "Project deleted successfully");
      navigate("/app/projects", { replace: true });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to delete project"));
    },
  });
}
