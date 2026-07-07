import z from "zod";

export const SignUpSchema = z.object({
  name: z
    .string()
    .min(3, "name must be at least 3 characters long")
    .max(32, "name must be at most 32 characters long")
    .regex(
      /^[a-zA-Z0-9_.-]+$/,
      "name can only contain letters, numbers, underscores, hyphens, and dots",
    ),
  email: z.string().email("invalid email address"),
  password: z
    .string()
    .min(8, "password must be at least 8 characters long")
    .max(32, "password must be at most 32 characters long"),
});

export const LoginSchema = z.object({
  email: z.string().email("invalid email address"),
  password: z
    .string()
    .min(8, "password must be at least 8 characters long")
    .max(32, "password must be at most 32 characters long"),
});

export type SignUpInput = z.infer<typeof SignUpSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
