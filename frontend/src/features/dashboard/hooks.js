import { useMemo } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/axios";
import { TaskStatusEnum, UserRoleEnum } from "@/constants/enums";

async function fetchUserProjects() {
  const { data } = await apiClient.get("/projects");
  return data?.data ?? [];
}

async function fetchProjectTasks(projectId) {
  const { data } = await apiClient.get(`/tasks/${projectId}`);
  return data?.data ?? [];
}

export function useDashboardData() {
  const projectsQuery = useQuery({
    queryKey: ["projects"],
    queryFn: fetchUserProjects,
  });

  const projectItems = useMemo(
    () => projectsQuery.data ?? [],
    [projectsQuery.data],
  );

  const taskQueries = useQueries({
    queries: projectItems.map((item) => ({
      queryKey: ["tasks", item.project._id],
      queryFn: () => fetchProjectTasks(item.project._id),
      enabled: Boolean(item?.project?._id),
    })),
  });

  const isLoadingProjects = projectsQuery.isLoading;
  const isLoadingTasks =
    projectItems.length > 0 && taskQueries.some((query) => query.isLoading);

  const summary = useMemo(() => {
    const allTasks = [];
    const projectProgress = [];

    projectItems.forEach((item, index) => {
      const project = item.project;
      const tasks = taskQueries[index]?.data ?? [];

      let todo = 0;
      let inProgress = 0;
      let completed = 0;

      tasks.forEach((task) => {
        if (task.status === TaskStatusEnum.COMPLETED) completed += 1;
        else if (task.status === TaskStatusEnum.IN_PROGRESS) inProgress += 1;
        else todo += 1;

        allTasks.push({
          ...task,
          projectId: project._id,
          projectName: project.name,
        });
      });

      projectProgress.push({
        projectId: project._id,
        name:
          project.name.length > 16
            ? `${project.name.slice(0, 15)}…`
            : project.name,
        fullName: project.name,
        todo,
        inProgress,
        completed,
        total: tasks.length,
      });
    });

    const totalProjects = projectItems.length;
    const adminProjects = projectItems.filter(
      (item) => item.role === UserRoleEnum.ADMIN,
    ).length;

    const totalTasks = allTasks.length;
    const todoCount = allTasks.filter(
      (t) => t.status === TaskStatusEnum.TODO,
    ).length;
    const inProgressCount = allTasks.filter(
      (t) => t.status === TaskStatusEnum.IN_PROGRESS,
    ).length;
    const completedCount = allTasks.filter(
      (t) => t.status === TaskStatusEnum.COMPLETED,
    ).length;

    const completionRate =
      totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    const statusDistribution = [
      {
        key: TaskStatusEnum.TODO,
        name: "Todo",
        value: todoCount,
        color: "#71717a",
      },
      {
        key: TaskStatusEnum.IN_PROGRESS,
        name: "In Progress",
        value: inProgressCount,
        color: "#d97706",
      },
      {
        key: TaskStatusEnum.COMPLETED,
        name: "Completed",
        value: completedCount,
        color: "#059669",
      },
    ];

    const recentProjects = [...projectItems]
      .sort(
        (a, b) =>
          new Date(b.project.createdAt).getTime() -
          new Date(a.project.createdAt).getTime(),
      )
      .slice(0, 4);

    const recentTasks = [...allTasks]
      .sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt).getTime() -
          new Date(a.updatedAt || a.createdAt).getTime(),
      )
      .slice(0, 6);

    return {
      totalProjects,
      adminProjects,
      totalTasks,
      todoCount,
      inProgressCount,
      completedCount,
      completionRate,
      statusDistribution,
      projectProgress: projectProgress.slice(0, 6),
      recentProjects,
      recentTasks,
    };
  }, [projectItems, taskQueries]);

  return {
    summary,
    isLoading: isLoadingProjects || isLoadingTasks,
    isError: projectsQuery.isError,
    error: projectsQuery.error,
    refetch: projectsQuery.refetch,
  };
}
