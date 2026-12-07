import express from "express";
import cors from "cors";
import config from "./config/index.js";
import { healthCheck } from "./controllers/healthCheck.controller.js";
import authRouter from "./routes/auth.router.js";
import projectRouter from "./routes/project.router.js";
import taskRouter from "./routes/task.route.js";
import notesRouter from "./routes/notes.route.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
const corsOrigin =
    config.cors_origin === "*"
        ? true
        : config.cors_origin?.split(",").map((origin) => origin.trim()) ||
        "http://localhost:5173";

app.use(
    cors({
        origin: corsOrigin,
        credentials: true,
        methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }),
);
app.use(cookieParser());

app.use("/api/v1/healthCheck", healthCheck);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/notes", notesRouter);

app.use(errorMiddleware);
export default app;
