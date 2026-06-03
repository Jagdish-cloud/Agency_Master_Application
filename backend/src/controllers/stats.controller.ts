import type { Request, Response } from "express";

import { getStatsService } from "../services/stats.service.js";

export async function getStatsController(_req: Request, res: Response): Promise<void> {
  const result = await getStatsService();
  res.status(200).json(result);
}
