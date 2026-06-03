import { z } from "zod";

import { GST_REGEX, IN_MOBILE_REGEX, PAN_REGEX } from "./common.js";

const baseOrganizationFields = z.object({
  name: z.string().trim().min(1, "Organization name is required"),
  address: z.string().trim().min(1, "Address is required"),
  gstNumber: z
    .string()
    .trim()
    .toUpperCase()
    .nullable()
    .transform((v) => (v === "" ? null : v)),
  isUnregistered: z.boolean(),
  companyPan: z
    .string()
    .trim()
    .toUpperCase()
    .refine((v) => PAN_REGEX.test(v), "Enter a valid PAN"),
  companyMobile: z
    .string()
    .trim()
    .regex(IN_MOBILE_REGEX, "Enter a valid 10-digit Indian mobile number"),
  companyEmail: z.string().trim().toLowerCase().email("Enter a valid email"),
});

function refineGst(data: {
  isUnregistered: boolean;
  gstNumber: string | null;
}, ctx: z.RefinementCtx) {
  if (!data.isUnregistered) {
    if (!data.gstNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["gstNumber"],
        message: "GST number is required for registered organizations",
      });
    } else if (!GST_REGEX.test(data.gstNumber)) {
      ctx.addIssue({
        code: "custom",
        path: ["gstNumber"],
        message: "Enter a valid GST number",
      });
    }
  } else if (data.gstNumber !== null) {
    ctx.addIssue({
      code: "custom",
      path: ["gstNumber"],
      message: "GST number must be null for unregistered organizations",
    });
  }
}

export const createOrganizationSchema = baseOrganizationFields.superRefine(refineGst);

export const updateOrganizationSchema = baseOrganizationFields.partial().superRefine((data, ctx) => {
  if (data.isUnregistered === undefined && data.gstNumber === undefined) {
    return;
  }
  refineGst(
    {
      isUnregistered: data.isUnregistered ?? false,
      gstNumber: data.gstNumber ?? null,
    },
    ctx,
  );
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
