export const UserRoleEnum = {
  ADMIN: "admin",
  PROJECT_ADMIN: "project_admin",
  MEMBER: "member",
};

export const ROLE_META = {
  [UserRoleEnum.ADMIN]: {
    label: "Admin",
    badgeVariant: "default",
  },
  [UserRoleEnum.PROJECT_ADMIN]: {
    label: "Project Admin",
    badgeVariant: "secondary",
  },
  [UserRoleEnum.MEMBER]: {
    label: "Member",
    badgeVariant: "outline",
  },
};

export const TaskStatusEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
};

export const TASK_STATUS_META = {
  [TaskStatusEnum.TODO]: {
    label: "Todo",
    badgeVariant: "outline",
    color: "#71717a",
  },
  [TaskStatusEnum.IN_PROGRESS]: {
    label: "In Progress",
    badgeVariant: "warning",
    color: "#d97706",
  },
  [TaskStatusEnum.COMPLETED]: {
    label: "Completed",
    badgeVariant: "success",
    color: "#059669",
  },
};
