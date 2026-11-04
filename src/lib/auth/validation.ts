import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(255),
  password: z.string().min(1, "Enter your password.").max(128),
});
export const recoveryEmailSchema = credentialsSchema.pick({ email: true });
export const resetPasswordSchema = z.object({
  password: z.string().min(8, "Use at least 8 characters.").max(128, "Use 128 characters or fewer."),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.", path: ["confirmPassword"],
});
export const profileSchema = z.object({
  displayName: z.string().trim().min(1, "Enter a display name.").max(100, "Use 100 characters or fewer."),
}).strict();
export const signupSchema = credentialsSchema.extend({
  password: z.string().min(8, "Use at least 8 characters.").max(128),
  displayName: profileSchema.shape.displayName,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.", path: ["confirmPassword"],
});

const destinations = new Set(["/", "/academy", "/ai-lab", "/certifications", "/dictionary", "/evidence", "/frameworks", "/reports", "/settings", "/simulator"]);
export function safeDestination(value: unknown): string {
  return typeof value === "string" && destinations.has(value) ? value : "/";
}