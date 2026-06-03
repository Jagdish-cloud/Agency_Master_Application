import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { ErrorAlert } from "@/components/common/ErrorAlert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  createAdminFormSchema,
  defaultCreateAdminValues,
  updateAdminFormSchema,
  type CreateAdminFormValues,
  type UpdateAdminFormValues,
} from "@/schemas/admin";
import {
  createAdmin,
  updateAdmin,
  type CreateAdminPayload,
  type UpdateAdminPayload,
} from "@/services/adminsService";
import type { Admin } from "@/types/admin";

type AdminFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  admin?: Admin | null;
  onSaved: () => void;
};

export function AdminFormDialog({
  open,
  onOpenChange,
  organizationId,
  admin,
  onSaved,
}: AdminFormDialogProps) {
  const isEdit = Boolean(admin);

  const createForm = useForm<CreateAdminFormValues>({
    resolver: zodResolver(createAdminFormSchema) as never,
    defaultValues: defaultCreateAdminValues,
  });

  const editForm = useForm<UpdateAdminFormValues>({
    resolver: zodResolver(updateAdminFormSchema) as never,
    defaultValues: {
      name: "",
      email: "",
      number: "",
      designation: "",
      password: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    if (admin) {
      editForm.reset({
        name: admin.name,
        email: admin.email,
        number: admin.number,
        designation: admin.designation,
        password: "",
      });
    } else {
      createForm.reset(defaultCreateAdminValues);
    }
  }, [open, admin, createForm, editForm]);

  async function handleCreate(values: CreateAdminFormValues) {
    const payload: CreateAdminPayload = values;
    try {
      await createAdmin(organizationId, payload);
      onSaved();
      onOpenChange(false);
    } catch (err) {
      createForm.setError("root", { message: (err as Error).message });
    }
  }

  async function handleUpdate(values: UpdateAdminFormValues) {
    if (!admin) return;
    const payload: UpdateAdminPayload = {
      name: values.name,
      email: values.email,
      number: values.number,
      designation: values.designation,
    };
    if (values.password && values.password.length > 0) {
      payload.password = values.password;
    }
    try {
      await updateAdmin(admin.id, payload);
      onSaved();
      onOpenChange(false);
    } catch (err) {
      editForm.setError("root", { message: (err as Error).message });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit admin" : "Add admin"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update this organization admin's profile. Leave the password blank to keep it unchanged."
              : "Create a new organization admin. Password will be hashed with bcrypt."}
          </DialogDescription>
        </DialogHeader>

        {isEdit ? (
          <Form {...editForm}>
            <form
              onSubmit={editForm.handleSubmit(handleUpdate)}
              className="space-y-4"
            >
              <AdminFields control={editForm.control as never} />
              <PasswordField
                control={editForm.control as never}
                name="password"
                placeholder="Leave blank to keep unchanged"
                required={false}
              />
              {editForm.formState.errors.root ? (
                <ErrorAlert error={new Error(editForm.formState.errors.root.message)} />
              ) : null}
              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={editForm.formState.isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={editForm.formState.isSubmitting}>
                  {editForm.formState.isSubmitting ? "Saving..." : "Save changes"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        ) : (
          <Form {...createForm}>
            <form
              onSubmit={createForm.handleSubmit(handleCreate)}
              className="space-y-4"
            >
              <AdminFields control={createForm.control as never} />
              <PasswordField
                control={createForm.control as never}
                name="password"
                placeholder="At least 8 chars with upper, lower, number, special"
                required
              />
              {createForm.formState.errors.root ? (
                <ErrorAlert error={new Error(createForm.formState.errors.root.message)} />
              ) : null}
              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={createForm.formState.isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={createForm.formState.isSubmitting}>
                  {createForm.formState.isSubmitting ? "Creating..." : "Create admin"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function AdminFields({ control }: { control: never }) {
  return (
    <>
      <FormField
        control={control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input placeholder="Full name" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="admin@org.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mobile</FormLabel>
              <FormControl>
                <Input placeholder="9876543210" maxLength={10} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
      <FormField
        control={control}
        name="designation"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Designation</FormLabel>
            <FormControl>
              <Input placeholder="e.g. Director" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  );
}

function PasswordField({
  control,
  name,
  placeholder,
  required,
}: {
  control: never;
  name: string;
  placeholder: string;
  required: boolean;
}) {
  return (
    <FormField
      control={control}
      name={name as never}
      render={({ field }) => (
        <FormItem>
          <FormLabel>Password{required ? "" : " (optional)"}</FormLabel>
          <FormControl>
            <Input type="password" placeholder={placeholder} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
