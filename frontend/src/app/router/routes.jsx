import { Navigate } from "react-router";
import { PublicLayout } from "@/layouts/PublicLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import { AppLayout } from "@/layouts/AppLayout";
import { ProtectedRoute } from "@/app/router/ProtectedRoute";
import { GuestRoute } from "@/app/router/GuestRoute";

import { LandingPage } from "@/pages/landing/LandingPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { ForgotPasswordPage } from "@/pages/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "@/pages/auth/ResetPasswordPage";
import { VerifyEmailPage } from "@/pages/auth/VerifyEmailPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { ProjectsPage } from "@/features/projects/ProjectsPage";
import { ProjectDetailsPage } from "@/features/projects/ProjectDetailsPage";
import { TasksPage } from "@/features/tasks/TasksPage";
import { TaskDetailsPage } from "@/features/tasks/TaskDetailsPage";
import { MembersPage } from "@/features/members/MembersPage";
import { NotificationsPage } from "@/features/notifications/NotificationsPage";
import { SettingsPage } from "@/features/settings/SettingsPage";

export const routes = [
  // Public website (always accessible — never auto-redirects visitors)
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
    ],
  },

  // Guest-only auth routes (redirect authenticated users to /app/dashboard)
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
        ],
      },
    ],
  },

  // Public auth utility routes (accessible regardless of auth state)
  {
    element: <AuthLayout />,
    children: [
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
      { path: "/reset-password", element: <ResetPasswordPage /> },
      { path: "/reset-password/:resetToken", element: <ResetPasswordPage /> },
      {
        path: "/verify-email/:verificationToken",
        element: <VerifyEmailPage />,
      },
    ],
  },

  // Protected internal application routes
  {
    path: "/app",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Navigate to="/app/dashboard" replace /> },
          { path: "dashboard", element: <DashboardPage /> },
          { path: "projects", element: <ProjectsPage /> },
          { path: "projects/:projectId", element: <ProjectDetailsPage /> },
          {
            path: "projects/:projectId/tasks/:taskId",
            element: <TaskDetailsPage />,
          },
          { path: "tasks", element: <TasksPage /> },
          { path: "tasks/:taskId", element: <TaskDetailsPage /> },
          { path: "members", element: <MembersPage /> },
          { path: "notifications", element: <NotificationsPage /> },
          { path: "settings", element: <SettingsPage /> },
        ],
      },
    ],
  },

  // Catch-all 404
  {
    path: "*",
    element: <NotFoundPage />,
  },
];
