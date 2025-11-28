import { z } from "zod";

export const formSchemaLogin = z.object({
    email: z.string().email({ message: 'Invalid email format' }).min(1, "email is required").toLowerCase(),
    password: z.string()
})