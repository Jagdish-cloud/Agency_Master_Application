import { Router } from "express";

import {
  createAdminController,
  listAdminsController,
} from "../controllers/admin.controller.js";
import {
  createContactController,
  listContactsController,
} from "../controllers/contact.controller.js";
import {
  createOrganizationController,
  deleteOrganizationController,
  getOrganizationController,
  listOrganizationsController,
  updateOrganizationController,
} from "../controllers/organization.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const organizationRouter = Router();

organizationRouter.get("/", asyncHandler(listOrganizationsController));
organizationRouter.post("/", asyncHandler(createOrganizationController));
organizationRouter.get("/:id", asyncHandler(getOrganizationController));
organizationRouter.patch("/:id", asyncHandler(updateOrganizationController));
organizationRouter.delete("/:id", asyncHandler(deleteOrganizationController));

organizationRouter.get("/:orgId/admins", asyncHandler(listAdminsController));
organizationRouter.post("/:orgId/admins", asyncHandler(createAdminController));

organizationRouter.get("/:orgId/contacts", asyncHandler(listContactsController));
organizationRouter.post("/:orgId/contacts", asyncHandler(createContactController));
