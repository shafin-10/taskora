import {
  Bell,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";

export const APP_NAVIGATION_GROUPS = [
  {
    label: "Workspace",
    items: [
      {
        to: "/app/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
      },
      {
        to: "/app/projects",
        label: "Projects",
        icon: FolderKanban,
      },
      {
        to: "/app/tasks",
        label: "Tasks",
        icon: CheckSquare,
      },
      {
        to: "/app/members",
        label: "Team Members",
        icon: Users,
      },
    ],
  },
  {
    label: "Account",
    items: [
      {
        to: "/app/notifications",
        label: "Notifications",
        icon: Bell,
      },
      {
        to: "/app/settings",
        label: "Settings",
        icon: Settings,
      },
    ],
  },
];

export function getRouteBreadcrumb(pathname) {
  if (pathname.startsWith("/app/dashboard")) return ["Dashboard"];
  if (pathname.match(/^\/app\/projects\/[^/]+\/tasks\/[^/]+/)) {
    return ["Projects", "Task Details"];
  }
  if (pathname.match(/^\/app\/projects\/[^/]+/)) {
    return ["Projects", "Project Details"];
  }
  if (pathname.startsWith("/app/projects")) return ["Projects"];
  if (pathname.match(/^\/app\/tasks\/[^/]+/)) return ["Tasks", "Task Details"];
  if (pathname.startsWith("/app/tasks")) return ["Tasks"];
  if (pathname.startsWith("/app/members")) return ["Team Members"];
  if (pathname.startsWith("/app/notifications")) return ["Notifications"];
  if (pathname.startsWith("/app/settings")) return ["Settings"];
  return ["Workspace"];
}
