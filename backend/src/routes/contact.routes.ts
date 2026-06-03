import { Router } from "express";

import {
  deleteContactController,
  updateContactController,
} from "../controllers/contact.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const contactRouter = Router();

contactRouter.patch("/:id", asyncHandler(updateContactController));
contactRouter.delete("/:id", asyncHandler(deleteContactController));
