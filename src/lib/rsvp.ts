import { z } from "zod";
import { wedding } from "@/config/wedding";

export const rsvpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,25}$/, "Please enter a valid phone number.")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Please enter a valid phone number."),
  guests: z
    .number()
    .int()
    .min(1, "Please include at least one guest.")
    .max(50, "Please enter no more than 50 guests."),
  functions: z
    .array(z.string())
    .min(1, "Please choose at least one function.")
    .max(4)
    .refine(
      (values) =>
        values.every((value) => wedding.functions.some((event) => event.id === value)) &&
        new Set(values).size === values.length,
      "Please choose functions from the timetable.",
    ),
  message: z.string().trim().max(1000, "Please keep your message under 1,000 characters."),
  trap: z.string().max(200).default(""),
});
export type RsvpInput = z.infer<typeof rsvpSchema>;
