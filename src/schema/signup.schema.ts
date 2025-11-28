import { z } from "zod";
import { Industries } from "../utils/constants";

export const baseFormSchemaRegister = z.object({
    name: z
        .string()
        .min(2, { message: "The name must be at least two characters long." })
        .regex(/^[a-zA-Z\s\-'éàèêôöûüçñ]+$/, {
            message:
                "The name can only include letters, spaces, hyphen, apostrophes, and accent marks. Numbers and other special characters are not allowed.",
        })
        .toLowerCase()
        .refine((name) => !/\d/.test(name), {
            message: "The name cannot contain numbers.",
        }),
    email: z.string({ message: 'Email is required' }).email("Invalid email format").toLowerCase(),
    company_name: z.string().min(1, { message: 'Company name is required' }).toLowerCase(),
    website: z.string({ message: 'Website is required' })
        .url("Invalid URL format")
        .toLowerCase(),
    industry: z.enum(Industries, { message: 'Invalid option' }),
    password: z.string().min(8, "Password must be at least 8 characters long")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/\d/, "Password must contain at least one number")
        .regex(/[@$!%*?&#]/, "Password must contain at least one special character")
        .refine((val) => !/\s/.test(val), {
            message: "Password cannot contain spaces"
        }),
});

export const formSchemaSignupOne = baseFormSchemaRegister.pick({
    name: true,
    email: true
});

export const formSchemaSignupTwo = baseFormSchemaRegister.pick({
    company_name: true,
    website: true,
    industry: true,
});

export const formSchemaSignupThree = z.object({
    password: z.string().min(8, "Password must be at least 8 characters long")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/\d/, "Password must contain at least one number")
        .regex(/[@$!%*?&#]/, "Password must contain at least one special character")
        .refine((val) => !/\s/.test(val), {
            message: "Password cannot contain spaces"
        }),
    confirm_password: z.string().min(8, "Password must be at least 8 characters long")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/\d/, "Password must contain at least one number")
        .regex(/[@$!%*?&#]/, "Password must contain at least one special character")
        .refine((val) => !/\s/.test(val), {
            message: "Password cannot contain spaces"
        })
}).refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
});

export const formSchemaGoogleSignup = z.object({
    company_name: z.string().min(1, { message: 'Company name is required' }).toLowerCase(),
    website: z.string({ message: 'Website is required' }).url("Invalid URL format").toLowerCase(),
    industry: z.enum(Industries, { message: 'Invalid option' }),
})
