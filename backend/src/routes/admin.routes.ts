import { Router } from "express";

import {
  deleteAdminController,
  updateAdminController,
} from "../controllers/admin.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const adminRouter = Router();

adminRouter.patch("/:id", asyncHandler(updateAdminController));
adminRouter.delete("/:id", asyncHandler(deleteAdminController));
