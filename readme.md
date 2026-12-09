# Taskora

> **Every project. Every task. One workspace.**

**Live App:** https://taskora-five-gamma.vercel.app  
**Live API:** https://taskora-api-blush.vercel.app/api/v1 ([Health Check](https://taskora-api-blush.vercel.app/api/v1/healthCheck))

Taskora is a full-stack collaborative project and task management web application built with **React 19**, **Vite**, **Tailwind CSS v4**, **Node.js**, **Express 5**, and **MongoDB**. Teams can organize projects, invite collaborators with role-based permissions, track tasks and subtasks across a drag-and-drop Kanban board, attach files, and maintain shared project notes.

---

## Features

### Public Website & Authentication
- **SaaS Landing Page:** Hero section with a live animated dashboard preview (`Todo → In Progress → Completed`), Bento feature grid, 3-step workflow, and an interactive role-permission explorer.
- **Full Auth Lifecycle:** Registration, email verification (Resend / SMTP + Mailgen), login, logout, forgot/reset password, change password, profile avatar uploads, and automatic JWT access-token refresh via `httpOnly` cookies.
- **Route Guards:** Separate `PublicLayout`, `AuthLayout`, and `AppLayout` shells with `ProtectedRoute` (preserving intended destination) and `GuestRoute`.

### Internal Workspace (`/app/*`)
- **Live Dashboard:** Overview KPI cards, Recharts task-status donut chart, stacked bar chart of workload by project, recent projects, and recent task activity.
- **Project Management:** Create, search, role-filter, edit, and delete projects (Admin-only settings & Danger Zone).
- **Task Management & 3-Column Kanban Board:** Switch between a drag-and-drop Kanban board (`Todo`, `In Progress`, `Completed` with optimistic status updates) and List view; filter by status/assignee, sort, attach up to 5 files per task, and manage subtask checklists.
- **Team & Role-Based Access Control:** Three-tier project RBAC (`admin`, `project_admin`, `member`) enforced in both Express middleware and React UI — invite users by email, update roles inline, and remove members.
- **Project Notes:** Shared project documentation where all members can read and Admins can create, inline-edit, and delete notes.
- **Notifications & Settings:** Account details, live email-verification status & resend, password change, Light/Dark/System theme switching, compact sidebar preference, and live workspace alerts.

---

## Tech Stack

### Frontend (`frontend/`)
- **Core:** React 19, JavaScript, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`)
- **UI & Motion:** shadcn/ui (Radix UI primitives), Lucide React, Motion (`motion/react`), Sonner
- **State & Data:** TanStack Query, Zustand, Axios (with queued `401` token-refresh interceptor)
- **Routing & Forms:** React Router v7, React Hook Form, Zod, `@hookform/resolvers`
- **Features:** `@dnd-kit/core` + `@dnd-kit/sortable` (Kanban drag-and-drop), Recharts (analytics), `date-fns`

### Backend (`backend/`)
- **Core:** Node.js (ESM), Express 5, MongoDB, Mongoose 9
- **Auth & Security:** `jsonwebtoken`, `bcrypt`, `cookie-parser`, `cors`, `express-validator`
- **Files & Email:** `multer` (memory storage + Vercel Blob / local disk), `resend` (with Nodemailer SMTP fallback), `mailgen`
- **Deployment:** Vercel (frontend Vite SPA + backend Express serverless API)

---

## Role Permission Matrix

| Capability | Admin (`admin`) | Project Admin (`project_admin`) | Member (`member`) |
| --- | :---: | :---: | :---: |
| Create / Update / Delete Projects | ✓ | ✗ | ✗ |
| Invite / Update Role / Remove Members | ✓ | ✗ | ✗ |
| Create / Update / Delete Project Notes | ✓ | ✗ | ✗ |
| Create / Update / Delete Tasks | ✓ | ✓ | ✗ |
| Drag-and-Drop Task Status on Kanban | ✓ | ✓ | ✗ |
| Create / Edit Title / Delete Subtasks | ✓ | ✓ | ✗ |
| Toggle Subtask Completion (`isCompleted`) | ✓ | ✓ | ✓ |
| View Projects, Tasks, Subtasks & Notes | ✓ | ✓ | ✓ |

---

## Project Structure

```text
taskora/
├── PRD.md
├── readme.md
├── learning.md
├── backend/
│   ├── public/images/          # Uploaded task attachments
│   └── src/
│       ├── config/             # Environment variable loader
│       ├── controllers/        # auth, project, task, notes, healthCheck
│       ├── db/                 # MongoDB connection
│       ├── middlewares/        # verifyJWT, validatePermissionProject, multer, validator, error
│       ├── models/             # User, Project, ProjectMember, Task, SubTask, ProjectNote
│       ├── routes/             # auth, project, task, notes, healthCheck
│       ├── utils/              # ApiError, ApiResponse, asyncHandler, constants, mail
│       ├── validators/         # express-validator chains
│       ├── app.js
│       └── index.js
└── frontend/
    └── src/
        ├── app/
        │   ├── providers/      # QueryClientProvider, ThemeProvider, AuthProvider, Toaster
        │   └── router/         # AppRouter, routes, ProtectedRoute, GuestRoute
        ├── components/
        │   ├── layout/         # PublicNavbar, PublicFooter, AppSidebar, MobileSidebar, AppHeader, UserProfileMenu
        │   ├── shared/         # TaskoraLogo, ThemeToggle, PageHeader, EmptyState
        │   └── ui/             # shadcn/ui components
        ├── constants/          # enums, links, navigation
        ├── features/           # auth, dashboard, projects, tasks, notes, members, notifications, settings
        ├── layouts/            # PublicLayout, AuthLayout, AppLayout
        ├── lib/                # axios, queryClient, utils (cn)
        ├── pages/              # landing, auth, NotFoundPage
        ├── stores/             # auth.store, ui.store (Zustand)
        └── utils/              # api-error extractor
```

---

## API Overview (`/api/v1`)

| Module | Base Path | Key Endpoints |
| --- | --- | --- |
| **Auth** | `/api/v1/auth` | `POST /register`, `POST /login`, `POST /logout`, `GET /current-user`, `PATCH /avatar`, `POST /refresh-token`, `POST /change-password`, `GET /verify-email/:verificationToken`, `POST /resend-email-verification`, `POST /forgot-password`, `POST /reset-password/:resetToken` |
| **Projects** | `/api/v1/projects` | `GET /`, `POST /`, `GET /:projectId`, `PUT /:projectId`, `DELETE /:projectId`, `GET /:projectId/members`, `POST /:projectId/members`, `PUT /:projectId/members/:userId`, `DELETE /:projectId/members/:userId` |
| **Tasks & Subtasks** | `/api/v1/tasks` | `GET /:projectId`, `POST /:projectId`, `GET /:projectId/t/:taskId`, `PUT /:projectId/t/:taskId`, `DELETE /:projectId/t/:taskId`, `POST /:projectId/t/:taskId/subtasks`, `PUT /:projectId/st/:subTaskId`, `DELETE /:projectId/st/:subTaskId` |
| **Notes** | `/api/v1/notes` | `GET /:projectId`, `POST /:projectId`, `GET /:projectId/n/:noteId`, `PUT /:projectId/n/:noteId`, `DELETE /:projectId/n/:noteId` |
| **Health** | `/api/v1/healthCheck` | `GET /` |

---

## Getting Started

### Prerequisites
- Node.js `>= 20`
- MongoDB (local or MongoDB Atlas)
- Resend API key (recommended for email verification and password reset) or SMTP credentials for local sandbox testing

### 1. Clone the repository
```bash
git clone https://github.com/shafin-10/taskora.git
cd taskora
```

### 2. Configure & run the Backend
```bash
cd backend
npm install
```

Create `backend/.env` (see `backend/.env.example`):
```env
PORT=8000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
FRONTEND_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=7d

# Primary email provider (Resend)
RESEND_API_KEY=your_resend_api_key
MAIL_FROM=Taskora <onboarding@resend.dev>

# Optional fallback SMTP (local sandbox testing)
MAILTRAP_SMTP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_SMTP_PORT=587
MAILTRAP_SMTP_USER=your_mailtrap_user
MAILTRAP_SMTP_PASS=your_mailtrap_pass

SERVER_URL=http://localhost:8000
FORGOT_PASSWORD_REDIRECT_URL=http://localhost:5173/reset-password

# Optional cloud file storage on Vercel
BLOB_READ_WRITE_TOKEN=
```

Start the backend:
```bash
npm run dev
```

### 3. Configure & run the Frontend
```bash
cd ../frontend
npm install
```

Create `frontend/.env` (see `frontend/.env.example`):
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Start the frontend:
```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Planned Next Steps
- Automated testing (Vitest + React Testing Library + Playwright E2E)
- Route-level code splitting (`React.lazy` + Vite chunk optimization) and global error boundaries
- Dedicated backend `/api/v1/notifications` service
- Optional app-wide `super_admin` role on the `User` model
