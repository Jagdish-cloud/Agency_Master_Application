import { ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorAlert } from "@/components/common/ErrorAlert";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminFormDialog } from "@/pages/admins/AdminFormDialog";
import { ContactFormDialog } from "@/pages/contacts/ContactFormDialog";
import { deleteAdmin } from "@/services/adminsService";
import { deleteContact } from "@/services/contactsService";
import {
  deleteOrganization,
  getOrganization,
} from "@/services/organizationsService";
import type { Admin } from "@/types/admin";
import type { Contact } from "@/types/contact";
import type { OrganizationDetail } from "@/types/organization";

export function OrganizationDetailPage() {
  const navigate = useNavigate();
  const { id = "" } = useParams<{ id: string }>();

  const [data, setData] = useState<OrganizationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  const [adminDialogOpen, setAdminDialogOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);
  const [adminToDelete, setAdminToDelete] = useState<Admin | null>(null);

  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [contactToDelete, setContactToDelete] = useState<Contact | null>(null);

  const [orgDeleteOpen, setOrgDeleteOpen] = useState(false);

  const reload = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const fresh = await getOrganization(id);
      setData(fresh);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void reload();
  }, [reload]);

  if (loading && !data) {
    return <p className="text-sm text-muted-foreground">Loading organization...</p>;
  }

  if (error && !data) {
    return <ErrorAlert error={error} />;
  }

  if (!data) {
    return null;
  }

  return (
    <div>
      <PageHeader
        title={data.name}
        description={data.companyEmail}
        actions={
          <>
            <Button asChild variant="outline">
              <Link to="/organizations">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>
            <Button asChild>
              <Link to={`/organizations/${data.id}/edit`}>
                <Pencil className="h-4 w-4" />
                Edit
              </Link>
            </Button>
            <Button variant="destructive" onClick={() => setOrgDeleteOpen(true)}>
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </>
        }
      />

      <Tabs defaultValue="details">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="admins">Admins ({data.admins.length})</TabsTrigger>
          <TabsTrigger value="contacts">Contacts ({data.contacts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Organization details</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                <Field label="Name" value={data.name} />
                <Field
                  label="Status"
                  value={data.isUnregistered ? "Unregistered" : "Registered"}
                />
                <Field label="Company email" value={data.companyEmail} />
                <Field label="Company mobile" value={data.companyMobile} />
                <Field label="Company PAN" value={data.companyPan} />
                <Field label="GST number" value={data.gstNumber ?? "—"} />
                <Field
                  label="Address"
                  value={data.address}
                  className="sm:col-span-2 whitespace-pre-line"
                />
                <Field
                  label="Created"
                  value={new Date(data.createdAt).toLocaleString()}
                />
                <Field
                  label="Updated"
                  value={new Date(data.updatedAt).toLocaleString()}
                />
              </dl>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="admins">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Organization admins</CardTitle>
              <Button
                size="sm"
                onClick={() => {
                  setEditingAdmin(null);
                  setAdminDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                Add admin
              </Button>
            </CardHeader>
            <CardContent>
              {data.admins.length === 0 ? (
                <EmptyState
                  title="No admins yet"
                  description="Add an admin user with login credentials for this organization."
                />
              ) : (
                <PersonTable
                  rows={data.admins}
                  onEdit={(row) => {
                    setEditingAdmin(row as Admin);
                    setAdminDialogOpen(true);
                  }}
                  onDelete={(row) => setAdminToDelete(row as Admin)}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Contact persons</CardTitle>
              <Button
                size="sm"
                onClick={() => {
                  setEditingContact(null);
                  setContactDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                Add contact
              </Button>
            </CardHeader>
            <CardContent>
              {data.contacts.length === 0 ? (
                <EmptyState
                  title="No contacts yet"
                  description="Add a contact person for this organization."
                />
              ) : (
                <PersonTable
                  rows={data.contacts}
                  onEdit={(row) => {
                    setEditingContact(row as Contact);
                    setContactDialogOpen(true);
                  }}
                  onDelete={(row) => setContactToDelete(row as Contact)}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AdminFormDialog
        open={adminDialogOpen}
        onOpenChange={setAdminDialogOpen}
        organizationId={data.id}
        admin={editingAdmin}
        onSaved={reload}
      />

      <ContactFormDialog
        open={contactDialogOpen}
        onOpenChange={setContactDialogOpen}
        organizationId={data.id}
        contact={editingContact}
        onSaved={reload}
      />

      <ConfirmDialog
        open={Boolean(adminToDelete)}
        onOpenChange={(open) => {
          if (!open) setAdminToDelete(null);
        }}
        title="Delete admin?"
        description={
          adminToDelete
            ? `This will permanently remove ${adminToDelete.name} (${adminToDelete.email}).`
            : ""
        }
        confirmLabel="Delete admin"
        variant="destructive"
        onConfirm={async () => {
          if (!adminToDelete) return;
          await deleteAdmin(adminToDelete.id);
          setAdminToDelete(null);
          await reload();
        }}
      />

      <ConfirmDialog
        open={Boolean(contactToDelete)}
        onOpenChange={(open) => {
          if (!open) setContactToDelete(null);
        }}
        title="Delete contact?"
        description={
          contactToDelete
            ? `This will permanently remove ${contactToDelete.name}.`
            : ""
        }
        confirmLabel="Delete contact"
        variant="destructive"
        onConfirm={async () => {
          if (!contactToDelete) return;
          await deleteContact(contactToDelete.id);
          setContactToDelete(null);
          await reload();
        }}
      />

      <ConfirmDialog
        open={orgDeleteOpen}
        onOpenChange={setOrgDeleteOpen}
        title="Delete this organization?"
        description="This permanently deletes the organization along with all its admins and contact persons."
        confirmLabel="Delete organization"
        variant="destructive"
        onConfirm={async () => {
          await deleteOrganization(data.id);
          navigate("/organizations");
        }}
      />
    </div>
  );
}

function Field({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium">{value}</dd>
    </div>
  );
}

type PersonRow = {
  id: string;
  name: string;
  email: string;
  number: string;
  designation: string;
};

function PersonTable({
  rows,
  onEdit,
  onDelete,
}: {
  rows: PersonRow[];
  onEdit: (row: PersonRow) => void;
  onDelete: (row: PersonRow) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="px-3 py-2 font-medium">Name</th>
            <th className="px-3 py-2 font-medium">Email</th>
            <th className="px-3 py-2 font-medium">Mobile</th>
            <th className="px-3 py-2 font-medium">Designation</th>
            <th className="px-3 py-2 font-medium" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-border last:border-0">
              <td className="px-3 py-2 font-medium">{row.name}</td>
              <td className="px-3 py-2 text-muted-foreground">{row.email}</td>
              <td className="px-3 py-2 text-muted-foreground">{row.number}</td>
              <td className="px-3 py-2 text-muted-foreground">{row.designation}</td>
              <td className="px-3 py-2 text-right">
                <Button variant="ghost" size="sm" onClick={() => onEdit(row)}>
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => onDelete(row)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
