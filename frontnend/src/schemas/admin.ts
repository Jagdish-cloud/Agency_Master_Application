import { z } from "zod";

import { IN_MOBILE_REGEX } from "@/schemas/common";

const passwordRules = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must include an uppercase letter")
  .regex(/[a-z]/, "Password must include a lowercase letter")
  .regex(/[0-9]/, "Password must include a number")
  .regex(/[^A-Za-z0-9]/, "Password must include a special character");

const baseFields = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  number: z
    .string()
    .trim()
    .regex(IN_MOBILE_REGEX, "Enter a valid 10-digit Indian mobile number"),
  designation: z.string().trim().min(1, "Designation is required"),
});

export const createAdminFormSchema = baseFields.extend({
  password: passwordRules,
});

export const updateAdminFormSchema = baseFields.extend({
  password: z.string().optional().refine(
    (v) => !v || passwordRules.safeParse(v).success,
    "Password must be 8+ chars with upper, lower, number, special",
  ),
});

export type CreateAdminFormValues = z.infer<typeof createAdminFormSchema>;
export type UpdateAdminFormValues = z.infer<typeof updateAdminFormSchema>;

export const defaultCreateAdminValues: CreateAdminFormValues = {
  name: "",
  email: "",
  number: "",
  designation: "",
  password: "",
};
