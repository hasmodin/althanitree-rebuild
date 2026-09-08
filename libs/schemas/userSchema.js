import { z } from "zod";

// Base schema mapping to your Sequelize model
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const userSchema = z.object({
  usr: z
    .string({ required_error: "Email address is required." })
    .trim()
    .toLowerCase() // Normalizes "User@Domain.com" to "user@domain.com"
    .regex(EMAIL_REGEX, "Please provide a valid email address.")
    .max(255, "Email address cannot exceed 255 characters."),

  pwd: z
    .string({ required_error: "Password is required." })
    .min(6, "Password must be at least 8 characters long.")
    .max(50, "Password is too long."),

  fid: z
    .number()
    .int("Franchise ID must be an integer.")
    .positive("Invalid Franchise ID.")
    .nullable()
    .optional(),

  rid: z
    .number()
    .int("Role ID must be an integer.")
    .positive("Invalid Role ID.")
    .nullable()
    .optional(),

  type: z
    .enum(["admin", "normal"], {
      errorMap: () => ({ message: "Type must be either admin or normal." }),
    })
    .default("normal"),

  status: z
    .enum(["active", "disabled"], {
      errorMap: () => ({ message: "Status must be either active or disabled." }),
    })
    .default("active"),
});