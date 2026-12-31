import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),

  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^[+()\d\s-]+$/, "Please enter a valid phone number."),

  service: z
    .string()
    .min(1, "Please select a service.")
    .max(100),

  budget: z.string().max(100).optional(),

  message: z
    .string()
    .trim()
    .min(10, "Please provide a little more detail.")
    .max(2000, "Message must be under 2,000 characters."),

  consent: z
    .boolean()
    .refine((value) => value, "Please agree to be contacted."),
});

export type LeadFormValues = z.infer<typeof leadSchema>;