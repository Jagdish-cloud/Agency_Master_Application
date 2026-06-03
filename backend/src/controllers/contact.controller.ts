import type { Request, Response } from "express";

import {
  createContactService,
  deleteContactService,
  listContactsService,
  updateContactService,
} from "../services/contact.service.js";
import { getUuidParam } from "../utils/params.js";
import { createContactSchema, updateContactSchema } from "../validators/contact.schema.js";

export async function listContactsController(req: Request, res: Response): Promise<void> {
  const orgId = getUuidParam(req.params.orgId, "orgId");
  const result = await listContactsService(orgId);
  res.status(200).json({ items: result });
}

export async function createContactController(req: Request, res: Response): Promise<void> {
  const orgId = getUuidParam(req.params.orgId, "orgId");
  const input = createContactSchema.parse(req.body);
  const result = await createContactService(orgId, input);
  res.status(201).json(result);
}

export async function updateContactController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  const input = updateContactSchema.parse(req.body);
  const result = await updateContactService(id, input);
  res.status(200).json(result);
}

export async function deleteContactController(req: Request, res: Response): Promise<void> {
  const id = getUuidParam(req.params.id, "id");
  await deleteContactService(id);
  res.status(204).send();
}
