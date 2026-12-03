import Router from "Router"
import { healthCheck } from "../controllers/healthCheck.controller.js";

const router = Router();

router.route("/").get(healthCheck);

export default router;