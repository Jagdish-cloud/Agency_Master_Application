import { apiRequest } from "@/services/apiClient";

export type Stats = {
  organizations: number;
  admins: number;
  contacts: number;
};

export function getStats(): Promise<Stats> {
  return apiRequest<Stats>("/stats");
}
