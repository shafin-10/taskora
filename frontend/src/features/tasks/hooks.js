import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createSubtaskApi,
  createTaskApi,
  deleteSubtaskApi,
  deleteTaskApi,
  getProjectTasksApi,
  getTaskByIdApi,
  updateSubtaskApi,
  updateTaskApi,
} from "@/features/tasks/api";
import { getProjectMembersApi } from "@/features/members/api";
import { getApiErrorMessage } from "@/utils/api-error";

export function useProjectTasks(projectId) {
  return useQuery({
    queryKey: ["tasks", projectId],
    queryFn: () => getProjectTasksApi(projectId),
    enabled: Boolean(projectId),
  });
}

export function useProjectMembersQuery(projectId) {
  return useQuery({
    queryKey: ["members", projectId],
    queryFn: () => getProjectMembersApi(projectId),
    enabled: Boolean(projectId),
  });
}

export function useTaskDetails(projectId, taskId) {
  return useQuery({
    queryKey: ["task", projectId, taskId],
    queryFn: () => getTaskByIdApi({ projectId, taskId }),
    enabled: Boolean(projectId && taskId),
  });
}

export function useCreateTask(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => createTaskApi({ projectId, ...payload }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      toast.success(response?.message || "Task created successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to create task"));
    },
  });
}

export function useUpdateTask(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, ...payload }) =>
      updateTaskApi({ projectId, taskId, ...payload }),

    // Optimistically update task status/fields so Kanban drops feel instant
    onMutate: async (variables) => {
      const { taskId, status, title, description } = variables;

      await queryClient.cancelQueries({ queryKey: ["tasks", projectId] });
      const previousTasks = queryClient.getQueryData(["tasks", projectId]);

      if (Array.isArray(previousTasks)) {
        queryClient.setQueryData(
          ["tasks", projectId],
          previousTasks.map((task) =>
            task._id === taskId
              ? {
                  ...task,
                  ...(status !== undefined ? { status } : {}),
                  ...(title !== undefined ? { title } : {}),
                  ...(description !== undefined ? { description } : {}),
                }
              : task,
          ),
        );
      }

      return { previousTasks };
    },

    onError: (error, _variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks", projectId], context.previousTasks);
      }
      toast.error(getApiErrorMessage(error, "Failed to update task"));
    },

    onSuccess: (response, variables) => {
      if (!variables.silentToast) {
        toast.success(response?.message || "Task updated successfully");
      }
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      if (variables?.taskId) {
        queryClient.invalidateQueries({
          queryKey: ["task", projectId, variables.taskId],
        });
      }
    },
  });
}

export function useDeleteTask(projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId) => deleteTaskApi({ projectId, taskId }),
    onSuccess: (response, taskId) => {
      queryClient.invalidateQueries({ queryKey: ["tasks", projectId] });
      queryClient.removeQueries({ queryKey: ["task", projectId, taskId] });
      toast.success(response?.message || "Task deleted successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to delete task"));
    },
  });
}

export function useCreateSubtask(projectId, taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (title) => createSubtaskApi({ projectId, taskId, title }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["task", projectId, taskId] });
      toast.success(response?.message || "Subtask created successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to create subtask"));
    },
  });
}

export function useUpdateSubtask(projectId, taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ subTaskId, title, isCompleted }) =>
      updateSubtaskApi({ projectId, subTaskId, title, isCompleted }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task", projectId, taskId] });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to update subtask"));
    },
  });
}

export function useDeleteSubtask(projectId, taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subTaskId) => deleteSubtaskApi({ projectId, subTaskId }),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["task", projectId, taskId] });
      toast.success(response?.message || "Subtask deleted successfully");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, "Failed to delete subtask"));
    },
  });
}
