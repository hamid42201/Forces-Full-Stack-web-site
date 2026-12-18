import  { z } from "zod"

export const registerSchema = z.object({
  fullName: z.string().min(3, "Full name kam az kam 3 characters ka ho"),
  email: z.string().email("Valid email address likhein"),
  password: z
    .string()
    .min(8, "Password kam az kam 8 characters ka ho")
    .regex(/[A-Z]/, "Kam az kam ek capital letter zaroori hai")
    .regex(/[0-9]/, "Kam az kam ek number zaroori hai"),
  selectedForce: z.enum(["ARMY", "NAVY", "AIRFORCE"]),
  targetPost: z.string().min(1, "Target post select karein"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
