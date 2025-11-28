import { z } from "zod";

export const formSchemaSendOtp = z.object({
    email: z.string({ message: 'Email is required' }).email("Invalid email format").toLowerCase(),
})

export const formSchemaOtpInput = z.object({
    otp: z.string().min(1, { message: 'Invalid otp' }).optional().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: "Invalid Otp",
    }),
})

export const formSchemaVerifyEmail = z.object({
    email: z.string({ message: 'Email is required' }).email("Invalid email format").toLowerCase(),
    otp: z.string().min(1, { message: 'Invalid otp' }).optional().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: "Invalid Otp",
    }),
})

