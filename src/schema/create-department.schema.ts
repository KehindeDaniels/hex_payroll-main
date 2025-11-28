import { z } from "zod";

export const formSchemaCreateDepartment = z.object({
    department_name: z.string().min(1, { message: 'Department name is required' }),
    department_lead: z
        .string()
        .optional()
        .refine((val) => !val || val.length >= 2, {
            message: "Department lead must be at least 2 characters long",
        }),
})