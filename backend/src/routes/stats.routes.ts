import { Router } from "express";

import { getStatsController } from "../controllers/stats.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const statsRouter = Router();

statsRouter.get("/", asyncHandler(getStatsController));
