import { Navigate, Route, Routes } from "react-router-dom";

import { AdminShell } from "@/components/layout/AdminShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { OrganizationFormPage } from "@/pages/organizations/OrganizationFormPage";
import { OrganizationsListPage } from "@/pages/organizations/OrganizationsListPage";
import { OrganizationDetailPage } from "@/pages/organizations/OrganizationDetailPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AdminShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="organizations" element={<OrganizationsListPage />} />
        <Route path="organizations/new" element={<OrganizationFormPage mode="create" />} />
        <Route path="organizations/:id" element={<OrganizationDetailPage />} />
        <Route path="organizations/:id/edit" element={<OrganizationFormPage mode="edit" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
