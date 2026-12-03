import express from "express"
import cors from "cors"
import config from "./config/index.js";
import { healthCheck } from "./controllers/healthCheck.controller.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"))
app.use(cors({
    origin: config.cors_origin?.split(",") || "http://localhost:5173",
    credentials : true,
    methods: ["GET","HEAD","PUT","PATCH","POST","DELETE"],
     allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use("/api/v1/healthCheck", healthCheck)

app.get("/", (req, res) => {
    res.send("hello world");
})


export default app;