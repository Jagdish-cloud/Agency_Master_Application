import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ErrorAlert } from "@/components/common/ErrorAlert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  defaultOrganizationFormValues,
  organizationFormSchema,
  type OrganizationFormValues,
} from "@/schemas/organization";

export type OrganizationFormProps = {
  defaultValues?: Partial<OrganizationFormValues>;
  submitLabel: string;
  cancelHref?: string;
  onCancel?: () => void;
  onSubmit: (values: OrganizationFormValues) => Promise<void>;
  submitError?: unknown;
};

export function OrganizationForm({
  defaultValues,
  submitLabel,
  onCancel,
  onSubmit,
  submitError,
}: OrganizationFormProps) {
  const form = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationFormSchema) as never,
    defaultValues: {
      ...defaultOrganizationFormValues,
      ...defaultValues,
    },
  });

  const isUnregistered = form.watch("isUnregistered");

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(async (values) => {
          await onSubmit(values);
        })}
        className="space-y-5"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Organization name</FormLabel>
              <FormControl>
                <Input placeholder="Acme Pvt Ltd" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Textarea placeholder="Registered address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="companyEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="contact@acme.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="companyMobile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company mobile</FormLabel>
                <FormControl>
                  <Input placeholder="9876543210" maxLength={10} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="companyPan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company PAN</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    {...field}
                    onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gstNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>GST number</FormLabel>
                <FormControl>
                  <Input
                    placeholder={isUnregistered ? "Not applicable" : "22AAAAA0000A1Z5"}
                    maxLength={15}
                    disabled={isUnregistered}
                    {...field}
                    value={field.value ?? ""}
                    onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="isUnregistered"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center gap-2 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    const next = checked === true;
                    field.onChange(next);
                    if (next) {
                      form.setValue("gstNumber", "");
                      form.clearErrors("gstNumber");
                    }
                  }}
                />
              </FormControl>
              <FormLabel className="!mt-0 cursor-pointer">
                Organization is unregistered (no GST)
              </FormLabel>
            </FormItem>
          )}
        />

        {submitError ? <ErrorAlert error={submitError} /> : null}

        <div className="flex items-center justify-end gap-2 pt-2">
          {onCancel ? (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Saving..." : submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  );
}
