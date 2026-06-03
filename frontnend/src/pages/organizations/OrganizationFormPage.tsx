import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { ErrorAlert } from "@/components/common/ErrorAlert";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { OrganizationForm } from "@/pages/organizations/OrganizationForm";
import type { OrganizationFormValues } from "@/schemas/organization";
import {
  createOrganization,
  getOrganization,
  updateOrganization,
} from "@/services/organizationsService";

type Props = {
  mode: "create" | "edit";
};

export function OrganizationFormPage({ mode }: Props) {
  const navigate = useNavigate();
  const params = useParams<{ id?: string }>();
  const id = params.id;

  const [defaults, setDefaults] = useState<Partial<OrganizationFormValues> | undefined>(undefined);
  const [loading, setLoading] = useState(mode === "edit");
  const [loadError, setLoadError] = useState<unknown>(null);
  const [submitError, setSubmitError] = useState<unknown>(null);

  useEffect(() => {
    if (mode !== "edit" || !id) return;
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    getOrganization(id)
      .then((org) => {
        if (cancelled) return;
        setDefaults({
          name: org.name,
          address: org.address,
          isUnregistered: org.isUnregistered,
          gstNumber: org.gstNumber ?? "",
          companyPan: org.companyPan,
          companyMobile: org.companyMobile,
          companyEmail: org.companyEmail,
        });
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [mode, id]);

  async function handleSubmit(values: OrganizationFormValues) {
    setSubmitError(null);
    const payload = {
      name: values.name,
      address: values.address,
      isUnregistered: values.isUnregistered,
      gstNumber: values.isUnregistered ? null : values.gstNumber || null,
      companyPan: values.companyPan,
      companyMobile: values.companyMobile,
      companyEmail: values.companyEmail,
    };

    try {
      if (mode === "create") {
        const created = await createOrganization(payload);
        navigate(`/organizations/${created.id}`);
      } else if (id) {
        await updateOrganization(id, payload);
        navigate(`/organizations/${id}`);
      }
    } catch (err) {
      setSubmitError(err);
    }
  }

  return (
    <div>
      <PageHeader
        title={mode === "create" ? "New Organization" : "Edit Organization"}
        description={
          mode === "create"
            ? "Fill in the organization details. Admins and contacts can be added afterwards."
            : "Update the organization's core details."
        }
        actions={
          <Button asChild variant="outline">
            <Link to={mode === "edit" && id ? `/organizations/${id}` : "/organizations"}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
        }
      />

      <Card className="max-w-3xl">
        <CardContent className="pt-6">
          {loading ? (
            <div className="py-8 text-center text-sm text-muted-foreground">Loading...</div>
          ) : loadError ? (
            <ErrorAlert error={loadError} />
          ) : (
            <OrganizationForm
              defaultValues={defaults}
              submitLabel={mode === "create" ? "Create organization" : "Save changes"}
              submitError={submitError}
              onCancel={() =>
                navigate(mode === "edit" && id ? `/organizations/${id}` : "/organizations")
              }
              onSubmit={handleSubmit}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
