import { ALLOWED_IMAGE_TYPES, MAX_FILE_SIZE, WorkMode } from "@/utils/constants";
import { z } from "zod";


export const CompanySettingsSchema = z.object({
    company_logo: z
        .custom<FileList | File[]>((value) => {
            return (
                (value instanceof FileList && value.length > 0) ||
                (Array.isArray(value) && value.length > 0)
            );
        })
        .refine(
            (value) => {
                const file = value[0];
                return file.size <= MAX_FILE_SIZE;
            },
            {
                message: "Uploaded file must be less than 5MB",
            }
        )
        .refine(
            (value) => {
                const file = value[0];
                return ALLOWED_IMAGE_TYPES.includes(file.type);
            },
            {
                message: "Unsupported file type. Allowed types are .jpeg and .png.",
            }
        )
        .optional(),
    company_email: z.string().email("Invalid email format").toLowerCase().optional().or(z.literal("")),
    company_name: z.string().optional(),
    company_website: z.string().optional(),
    company_description: z.string().optional()
})
export const CompanyDetailsSchema = CompanySettingsSchema.pick({
    company_logo: true,
    company_email: true,
    company_name: true,
    company_website: true,
    company_description: true
})

export const DefaultSettingsSchema = z.object({
    company_currency: z.string().optional(),
    employee_currency: z.string().optional(),
    timezone: z.string().optional(),
    language: z.string().optional()
})

export const SetupOfficeSchema = z.object({
    work_mode: z.enum(WorkMode, { message: "Work mode is required" }).optional(),
    addresses: z
        .array(
            z.object({
                address: z.string().min(1, "Address is required"),
                state: z.string().min(1, "State is required"),
                country: z.string().min(1, "Country is required"),
            })
        )
        .optional()
        .refine(
            (addresses) => !addresses || addresses.every((a) => a.address && a.state && a.country),
            {
                message: "All address fields must be filled",
            }
        ),
});

