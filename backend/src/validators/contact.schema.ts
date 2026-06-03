import { z } from "zod";

import { IN_MOBILE_REGEX } from "./common.js";

const baseContactFields = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  number: z
    .string()
    .trim()
    .regex(IN_MOBILE_REGEX, "Enter a valid 10-digit Indian mobile number"),
  designation: z.string().trim().min(1, "Designation is required"),
});

export const createContactSchema = baseContactFields;
export const updateContactSchema = baseContactFields.partial();

export type CreateContactInput = z.infer<typeof createContactSchema>;
export type UpdateContactInput = z.infer<typeof updateContactSchema>;
