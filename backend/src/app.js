import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import config from "./config/index.js";
import connectDb from "./db/index.js";
import { healthCheck } from "./controllers/healthCheck.controller.js";
import authRouter from "./routes/auth.router.js";
import projectRouter from "./routes/project.router.js";
import taskRouter from "./routes/task.route.js";
import notesRouter from "./routes/notes.route.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.set("trust proxy", 1);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(express.static("public"));

const corsOrigin =
    config.cors_origin === "*"
        ? true
        : config.cors_origin
              ?.split(",")
              .map((origin) => origin.trim().replace(/\/+$/, ""))
              .filter(Boolean) || "http://localhost:5173";

app.use(
    cors({
        origin: corsOrigin,
        credentials: true,
        methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }),
);
app.use(cookieParser());

app.get("/", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "taskora-api",
        health: "/api/v1/healthCheck",
    });
});

app.use("/api/v1/healthCheck", healthCheck);

// Ensure MongoDB is connected on serverless cold starts before hitting DB routes
app.use("/api/v1", async (req, res, next) => {
    try {
        await connectDb();
        next();
    } catch (error) {
        next(error);
    }
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/notes", notesRouter);

app.use(errorMiddleware);

export default app;
