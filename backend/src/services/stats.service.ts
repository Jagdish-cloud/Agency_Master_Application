import { countAdminsService } from "./admin.service.js";
import { countContactsService } from "./contact.service.js";
import { countOrganizationsService } from "./organization.service.js";

export async function getStatsService(): Promise<{
  organizations: number;
  admins: number;
  contacts: number;
}> {
  const [organizations, admins, contacts] = await Promise.all([
    countOrganizationsService(),
    countAdminsService(),
    countContactsService(),
  ]);
  return { organizations, admins, contacts };
}
