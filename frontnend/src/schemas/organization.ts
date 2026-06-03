import { z } from "zod";

import { GST_REGEX, IN_MOBILE_REGEX, PAN_REGEX } from "@/schemas/common";

export const organizationFormSchema = z
  .object({
    name: z.string().trim().min(1, "Organization name is required"),
    address: z.string().trim().min(1, "Address is required"),
    isUnregistered: z.boolean(),
    gstNumber: z.string().trim().toUpperCase().optional().default(""),
    companyPan: z
      .string()
      .trim()
      .toUpperCase()
      .refine((v) => PAN_REGEX.test(v), "Enter a valid PAN (e.g. ABCDE1234F)"),
    companyMobile: z
      .string()
      .trim()
      .regex(IN_MOBILE_REGEX, "Enter a valid 10-digit Indian mobile number"),
    companyEmail: z.string().trim().toLowerCase().email("Enter a valid email"),
  })
  .superRefine((data, ctx) => {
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
    }
  });

export type OrganizationFormValues = z.infer<typeof organizationFormSchema>;

export const defaultOrganizationFormValues: OrganizationFormValues = {
  name: "",
  address: "",
  isUnregistered: false,
  gstNumber: "",
  companyPan: "",
  companyMobile: "",
  companyEmail: "",
};
