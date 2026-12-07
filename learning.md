# Learning Log — Building Taskora

A structured summary of the backend, frontend, security, and architectural concepts I practiced and learned while building **Taskora** end to end.

---

## 1. Backend Architecture (Node.js, Express 5 & MongoDB)

### Clean Layered API Structure
- Separated responsibilities into `routes/`, `middlewares/`, `validators/`, `controllers/`, `models/`, `config/`, and `utils/`.
- Standardized every response using `ApiResponse` (`{ statusCode, data, message, success }`) and every failure using `ApiError` + `asyncHandler` + centralized `errorMiddleware`.
- Learned how **Express 5** handles empty request bodies (`req.body` can be `undefined` when no JSON body is sent, so always use optional chaining like `req.body?.refreshToken` or fallback `req.body || {}`).

### MongoDB & Mongoose Data Modeling
- Modeled a realistic collaborative domain with 6 collections: `User`, `Project`, `ProjectMember`, `Task`, `SubTask`, and `ProjectNote`.
- Used a **join collection (`ProjectMember`)** with a compound unique index (`{ user: 1, project: 1 }`) so the same user can hold **different roles in different projects** (`admin` in Project A, `member` in Project B).
- Added a compound unique index (`{ name: 1, createdBy: 1 }`) on `Project` and handled duplicate checks cleanly (`409 Conflict`) instead of letting MongoDB throw raw `E11000` `500` errors.
- Learned when to use **Mongoose `.populate()`** (simple reference joins like fetching a note's author or a task's assignee) vs **MongoDB Aggregation Pipelines** (`$match`, `$lookup` with sub-`pipeline`, `$project`, `$unwind`, `$addFields`, `$arrayElemAt`, `$size`) for computing member counts or joining nested subtasks with their creators.
- Learned to always validate route params with `mongoose.Types.ObjectId.isValid(id)` before constructing `new mongoose.Types.ObjectId(id)` to avoid uncaught `500 BSONError` crashes.
- Learned about **cascade cleanup**: deleting a task should also remove its subtasks (`SubTask.deleteMany({ task: deletedTask._id })`), and deleting a project can clean up its `ProjectMember` rows without touching `User` accounts.

### Authentication & Security Lessons
- **Always `await` async helpers:** Forgetting `await` on `user.isPasswordCorrect(password)` returns a `Promise` object, which is always truthy in JavaScript — creating a critical authentication bypass!
- **Two-token JWT architecture:** Short-lived `accessToken` + longer-lived `refreshToken` stored in `httpOnly` cookies, with refresh token rotation on `/auth/refresh-token` and invalidation on `/auth/logout`.
- **Protecting sensitive fields:** Always exclude `-password -refreshToken -emailVerificationToken -emailVerificationExpiry -forgotPasswordToken -forgotPasswordExpiry` when attaching `req.user` in `verifyJWT`, so `/current-user` never leaks reset or verification tokens.
- **Hashing temporary tokens:** Generate a random token (`crypto.randomBytes`), email the unhashed token to the user, and store only its `SHA-256` hash + expiry timestamp in MongoDB.
- **CORS with credentials:** When `credentials: true` is enabled for cookies, browsers reject wildcard `Access-Control-Allow-Origin: *`. Reflecting the allowed origin (`origin: true` in dev or an explicit allowlist in prod) keeps cookie auth working cleanly.
- **Email flows:** Built HTML + plain-text transactional emails with `mailgen` and `nodemailer` (tested via Mailtrap) and learned to always configure a valid `from` address (`config.mailFrom`).

### Role-Based Access Control (RBAC) & Project Isolation
- Built a reusable middleware factory `validatePermissionProject(roles)` that checks membership in `ProjectMember`, attaches the user's project role, and enforces allowed roles per route.
- Understood the distinction between **project-scoped roles** (`admin`, `project_admin`, `member` on `ProjectMember`) and a global **app-wide role** (e.g. `super_admin` on the `User` model).
- Enforced **cross-project isolation**: queries for updating/deleting tasks and notes scope by both `_id` and `project: projectId`, and subtask operations populate `task.project` to verify the subtask belongs to the authorized project.
- Enforced **fine-grained role rules inside controllers**: in `updateSubtask`, `member` can toggle `isCompleted`, while only `admin` and `project_admin` can edit `title`.

### File Uploads with Multer
- Learned why **middleware order matters** on `multipart/form-data` routes:
  ```text
  verifyJWT -> validatePermissionProject -> upload.array("attachments", 5) -> validator -> controller
  ```
  - Running auth & RBAC before Multer stops unauthorized users from writing files to disk.
  - Running Multer before `express-validator` ensures `req.body` is parsed before validation runs.
- Learned to store `file.filename` (the actual timestamped name saved on disk) rather than `file.originalname`, avoid spaces in generated filenames, and match Mongoose schema casing (`mimeType` vs `mimetype`, `fullName` vs `fullname`) so Mongoose `strict` mode doesn't silently strip fields.

---

## 2. Frontend Architecture (React 19, Vite & Tailwind CSS v4)

### Incremental Milestone-Driven Development
- Built the frontend step by step across clear milestones instead of generating everything at once:
  1. Project Initialization (React 19 + Vite + JavaScript + `jsconfig.json` `@/*` aliases)
  2. Routing & Layout Foundation
  3. Design System (Tailwind CSS v4 + `shadcn/ui` + Light/Dark theme)
  4. Landing Page (animated showcase, Bento features, interactive roles)
  5. Authentication UI (React Hook Form + Zod)
  6. Internal SaaS Layout (collapsible sidebar, mobile drawer, breadcrumbs, profile menu)
  7. Live Auth Integration (Axios + TanStack Query)
  8. Dashboard Analytics (Recharts)
  9. Project & Notes Management
  10. Task Management, File Uploads, Subtasks & 3-Column Kanban (`@dnd-kit`)
  11. Team & Role Management
  12. Notifications & Settings

### Routing & Layout Architecture
- Separated the app into three distinct layout shells using React Router v7 (`createBrowserRouter`):
  - `PublicLayout` for the public website (`/`) — never auto-redirects visitors.
  - `AuthLayout` for centered authentication flows (`/login`, `/register`, `/forgot-password`, `/reset-password/:resetToken`, `/verify-email/:verificationToken`).
  - `AppLayout` for the authenticated workspace (`/app/*`).
- Implemented `ProtectedRoute` (waits for initial session check, redirects to `/login` while saving `state={{ from: location }}` so users return to their intended page after login) and `GuestRoute` (redirects signed-in users away from `/login` and `/register`).

### Design System & Styling
- Configured **Tailwind CSS v4** with `@tailwindcss/vite` and CSS-first semantic design tokens (`--background`, `--surface`, `--card`, `--primary`, `--border`, `--muted-foreground`, status colors) via `:root`, `.dark`, and `@theme inline`.
- Prevented dark-mode flash on page reload using a tiny synchronous inline script in `index.html` synced with Zustand (`ui.store.js`) and `ThemeProvider`.
- Built reusable `shadcn/ui` components on top of accessible Radix UI primitives (`Slot` for `asChild` link buttons, `Dialog`, `DropdownMenu`, `Avatar`, `Label`, `Separator`).
- Used `motion/react` purposefully for subtle entrances, `layoutId` active tab highlights, animated mobile drawer transitions, and the live landing-page dashboard preview.

### State Management & API Communication
- **Clear state boundary:**
  - **TanStack Query** manages all server state, caching, background refetching, and cross-page invalidation (`["projects"]`, `["tasks", projectId]`, `["members", projectId]`, `["notes", projectId]`).
  - **Zustand** manages only lightweight client state (`useAuthStore` session mirror and `useUIStore` theme & sidebar preferences).
- Built a centralized **Axios client** (`withCredentials: true`) with a **queued `401` response interceptor**: when an access token expires, concurrent requests wait while a single `POST /auth/refresh-token` call runs, then automatically retry.
- Built a shared `getApiErrorMessage()` helper to extract Express `ApiError` and field-level validation messages cleanly for Sonner toast notifications.
- Learned a key **React 19 StrictMode** edge case: one-time API calls inside `useEffect` (like `GET /auth/verify-email/:token`) must be guarded with a `useRef` so StrictMode's double-mount in dev doesn't consume the token twice and show a false error.

### Interactive Features
- **Forms & Validation:** Combined React Hook Form + Zod (`@hookform/resolvers`) with schemas mirroring backend validation rules, plus a live `PasswordRequirements` checklist.
- **Kanban Drag-and-Drop (`@dnd-kit/core`):** Built a 3-column board (`Todo`, `In Progress`, `Completed`) with `DragOverlay`, pointer activation distance (so clicks don't trigger drags), role-gated dragging, and **optimistic UI updates** in TanStack Query (`onMutate` + rollback on `onError`).
- **Analytics (`Recharts`):** Built theme-aware donut and stacked bar charts hydrated from live `useQueries` across user projects, paired with clean skeleton loaders and empty states.

---

## 3. Common Pitfalls I Learned to Catch Early
- Node ESM (`"type": "module"`) requires explicit `.js` extensions on relative imports and exact matching of default vs named exports (`export default asyncHandler` vs `export const SubTask`).
- MongoDB collection names in `$lookup` are lowercase and pluralized by Mongoose (`"SubTask"` → `"subtasks"`), and every entry in a `$lookup` `pipeline` must be wrapped in a stage like `{ $project: { ... } }`.
- Typos in option keys (`httpOnlt` instead of `httpOnly`), route paths (`/forgot-passsword`), or request objects (`req.parmas`) fail silently or crash at runtime — careful code reviews and verifying module/build checks catch them fast.
- Never fake backend functionality in the UI: keep API contracts honest, mirror exact backend payload keys (`{ newRole }` vs `{ role }`), and surface real states clearly.
