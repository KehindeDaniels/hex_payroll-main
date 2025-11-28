import { z } from "zod";

export const formSchemaForgotPassword = z.object({
    email: z.string().email({ message: 'invalid email format' }).min(1, "email is required").toLowerCase(),
    otp: z.string().min(1, { message: 'Invalid otp' }).optional().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: "Invalid Otp",
    }),
})


export const formSchemaForgotPasswordOne = formSchemaForgotPassword.pick({
    email: true
});

export const formSchemaForgotPasswordTwo = formSchemaForgotPassword.pick({
    otp: true,
});
export const formSchemaForgotPasswordThree = z.object({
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