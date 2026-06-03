import type { Request, Response } from "express";

import {
  createAdminService,
  deleteAdminService,
  listAdminsService,
  updateAdminService,
} from "../services/admin.service.js";
import { getUuidParam } from "../utils/params.js";
import { createAdminSchema, updateAdminSchema } from "../validators/admin.schema.js";

export async function listAdminsController(req: Request, res: Response): Promise<void> {
  const orgId = getUuidParam(req.params.orgId, "orgId");
  const result = await listAdminsService(orgId);
  res.status(200).json({ items: result });
}

export async function createAdminController(req: Request, res: Response): Promise<void> {
  const orgId = getUuidParam(req.params.orgId, "orgId");
  const input = createAdminSchema.parse(req.body);
  const result = await createAdminService(orgId, input);
  res.status(201).json(result);
}

export async function updateAdminController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  const input = updateAdminSchema.parse(req.body);
  const result = await updateAdminService(id, input);
  res.status(200).json(result);
}

export async function deleteAdminController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  await deleteAdminService(id);
  res.status(204).send();
}
