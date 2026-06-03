import { z } from "zod";

import { IN_MOBILE_REGEX } from "@/schemas/common";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  number: z
    .string()
    .trim()
    .regex(IN_MOBILE_REGEX, "Enter a valid 10-digit Indian mobile number"),
  designation: z.string().trim().min(1, "Designation is required"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const defaultContactValues: ContactFormValues = {
  name: "",
  email: "",
  number: "",
  designation: "",
};
