import { z } from "zod";

// What the apply form sends. Shared by the form and the server so both check
// the same rules. The fee is NOT part of this: the server looks it up.

export const levels = ["Complete beginner", "I know some basics", "I already work with tech"] as const;
export const ageRanges = ["18–24", "25–30", "31+"] as const;

export const applicationSchema = z.object({
  programSlug: z.string().min(1, "Choose a program"),
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number"),
  country: z.string().trim().min(2, "Enter your country").max(60),
  ageRange: z.enum(ageRanges, { message: "Choose your age range" }),
  level: z.enum(levels, { message: "Choose where you’re starting from" }),
  reason: z.string().trim().min(10, "Tell us a little more (a few lines is enough)").max(2000),
  cvLink: z.union([z.literal(""), z.string().trim().url("Enter a full link, starting with https://")]),
  agreeTerms: z.literal(true, { message: "Please agree to continue" }),
  marketingOptIn: z.boolean(),
  plan: z.enum(["general", "personal"], { message: "Choose a coaching option" }),
});

export type Application = z.infer<typeof applicationSchema>;
