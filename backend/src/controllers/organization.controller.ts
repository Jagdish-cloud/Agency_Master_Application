import type { Request, Response } from "express";

import {
  createOrganizationService,
  deleteOrganizationService,
  getOrganizationDetailService,
  listOrganizationsService,
  updateOrganizationService,
} from "../services/organization.service.js";
import { getUuidParam } from "../utils/params.js";
import {
  createOrganizationSchema,
  updateOrganizationSchema,
} from "../validators/organization.schema.js";
import { listQuerySchema } from "../validators/listQuery.schema.js";

export async function listOrganizationsController(req: Request, res: Response): Promise<void> {
  const query = listQuerySchema.parse(req.query);
  const result = await listOrganizationsService(query.search, query.page, query.pageSize);
  res.status(200).json(result);
}

export async function getOrganizationController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  const result = await getOrganizationDetailService(id);
  res.status(200).json(result);
}

export async function createOrganizationController(req: Request, res: Response): Promise<void> {
  const input = createOrganizationSchema.parse(req.body);
  const result = await createOrganizationService(input);
  res.status(201).json(result);
}

export async function updateOrganizationController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  const input = updateOrganizationSchema.parse(req.body);
  const result = await updateOrganizationService(id, input);
  res.status(200).json(result);
}

export async function deleteOrganizationController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  await deleteOrganizationService(id);
  res.status(204).send();
}
