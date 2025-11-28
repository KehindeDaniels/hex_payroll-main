import { z } from "zod";
import {
  Gender,
  WorkMode,
  PaymentType,
  Status,
  Probation,
  ALLOWED_IMAGE_TYPES,
  MAX_FILE_SIZE,
} from "../utils/constants";
import { fileValidation } from "../utils/helpers";

export const formSchemaEmployeeBiodata = z.object({
  employee_photo: z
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
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  email: z
    .string({ message: "Email is required" })
    .email("Invalid email format")
    .toLowerCase(),
  phone_number: z.union([
    z.string()
      .min(10, { message: 'Invalid phone number eg: 08123456789' })
      .transform((val) => {
        let sanitized = val.trim();
        if (sanitized.startsWith('0')) {
          sanitized = sanitized.slice(1);
        }
        if (sanitized.startsWith('234')) {
          sanitized = sanitized.slice(3);
        }
        return `234${sanitized}`;
      })
      .refine((val) => /^\d+$/.test(val), {
        message: "Phone number must contain only numbers",
      }),
    z.undefined()
  ]),
  gender: z.enum(Gender, { message: "Invalid option" }),
  date_of_birth: z.coerce.date({ message: "Invalid date" }),
  address: z.string().min(1, { message: "Address is required" }),
  state: z.string().min(1, { message: "State is required" }),
  country: z.string().min(1, { message: "Country is required" }),
  employee_id: z.string().min(1, { message: "Employee ID is required" }),
  date_joined: z.coerce.date({ message: "Invalid date" }),
  manager: z
    .string()
    .min(1, { message: "Manager name is required" })
    .optional(),
  department: z.string().min(1, { message: "department is required" }),
  work_mode: z.enum(WorkMode, { message: "Invalid option" }),
  designation: z.string().min(1, { message: "Job designation is required" }),
  payment_type: z.enum(PaymentType, { message: "Invalid option" }),
  payment_amount: z.string().min(1, { message: "Amount is required" }),
  probation: z.enum(Probation, { message: "Invalid option" }).optional(),
  probation_length: z
    .object({
      from: z.coerce.date({ message: "Invalid date" }),
      to: z.coerce.date({ message: "Invalid date" }),
    })
    .optional(),
  probation_salary: z.string().optional(),
  offer_letter: fileValidation.optional(),
  contract_agreement: fileValidation.optional(),
  curriculum_vitae: fileValidation.optional(),
  cover_letter: fileValidation.optional(),
  bank_account_number: z
    .string()
    .min(10, { message: "Account number must be at least 10 digits long" })
    .max(10, { message: "Account number must be at most 10 digits long" }),
  bank_name: z.string().min(1, { message: "Bank name is required" }),
  bank_code: z.string().min(1, { message: "Bank name is required" }),
  next_of_kin_name: z
    .string()
    .min(1, { message: "Next of kin name is required" }),
  next_of_kin_relationship: z
    .string()
    .min(1, { message: "Next of kin relationship is required" }),
  next_of_kin_phone: z.union([
    z.string()
      .min(10, { message: 'Invalid phone number eg: 08123456789' })
      .transform((val) => {
        let sanitized = val.trim();
        if (sanitized.startsWith('0')) {
          sanitized = sanitized.slice(1);
        }
        if (sanitized.startsWith('234')) {
          sanitized = sanitized.slice(3);
        }
        return `234${sanitized}`;
      })
      .refine((val) => /^\d+$/.test(val), {
        message: "Phone number must contain only numbers",
      }),
    z.undefined()
  ]),
  next_of_kin_address: z
    .string()
    .min(1, { message: "Next of kin address is required" }),
});

export const formSchemaAddEmployeeViaLink = z.object({
  date_joined: z.coerce.date({ message: "Invalid date" }),
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  email: z
    .string({ message: "Email is required" })
    .email("Invalid email format"),
  employee_id: z.string().min(1, { message: "employee id is required" }),
  manager: z.string().optional(),
  office_name: z.string().optional(),
  department: z.string().min(1, { message: "Department is required" }),
  work_mode: z.enum(WorkMode, { message: "Invalid option" }),
  designation: z.string().min(1, { message: "Job designation is required" }),
  payroll_active: z.boolean().default(true),
  payment_type: z.enum(PaymentType, { message: "Payment type is required" }),
  payment_amount: z.coerce
    .number().min(1, { message: "payment amount is required" })
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Salary must be a positive number",
    }),
  probation_status: z
    .enum(Probation, { message: "Invalid option" }),
  probation_length: z
    .object({
      from: z.coerce.date({ message: "Invalid date" }),
      to: z.coerce.date({ message: "Invalid date" }),
    })
    .optional(),
  probation_salary: z.coerce.number({ message: "Invalid amount" }).optional(),
  // .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
  //     message: "Probation salary must be a positive number",
  // })
}).refine(
  (data) => {
    // If probation is "true", ensure probation_length and probation_salary are filled
    if (data.probation_status === "ACTIVE") {
      return (
        !!data.probation_length?.from &&
        !!data.probation_length?.to &&
        !!data.probation_salary
      );
    }
    return true;
  },
  {
    message:
      "Probation length and salary are required when probation is true",
    path: ["probation"],
  }
)
  .refine(
    (data) => {
      // Ensure that if payroll is true, payment type and amount are provided
      if (data.payroll_active === true) {
        return !!data.payment_type && !!data.payment_amount;
      }
      return true;
    },
    {
      message: "Payment type and amount are required when payroll is active",
      path: ["payroll"],
    }
  )

export const formSchemaAddEmployeeOne = formSchemaEmployeeBiodata.pick({
  employee_photo: true,
  first_name: true,
  last_name: true,
  email: true,
  date_of_birth: true,
  phone_number: true,
  gender: true,
  address: true,
  country: true,
  state: true,
});

export const formSchemaAddEmployeeTwo = z
  .object({
    status: z
      .enum(Status, { message: "Invalid option" })
      .optional()
      .default("ACTIVE"),
    leave_ends_at: z.coerce
      .date({ message: "Invalid date" })
      .optional()
      .nullable(),
    leave_salary: z.coerce
      .number()
      .min(1, { message: "Payment amount is required" })
      .optional(),
    date_joined: z.coerce.date({ message: "Invalid date" }),
    employee_id: z.string().min(1, { message: "Employee ID is required" }),
    manager: z.string().optional(),
    department: z.string().min(1, { message: "Department is required" }),
    work_mode: z.enum(WorkMode, { message: "Work mode is required" }),
    designation: z.string().min(1, { message: "Job designation is required" }),
    payroll_active: z.boolean().default(true),
    payment_type: z.enum(PaymentType, { message: "Payment type is required" }),
    payment_amount: z.coerce
      .number()
      .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: "Salary must be a positive number",
      }),
    probation_status: z.enum(Probation, { message: "Invalid option" }),
    probation_length: z
      .object({
        from: z.coerce.date({ message: "Invalid date" }).nullable(),
        to: z.coerce.date({ message: "Invalid date" }).nullable(),
      })
      .optional(),
    probation_salary: z.coerce.number({ message: "Invalid amount" }).optional(),
    // .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    //     message: "Probation salary must be a positive number",
    // })
  })
  .refine(
    (data) => {
      // If probation is "true", ensure probation_length and probation_salary are filled
      if (data.probation_status === "ACTIVE") {
        return (
          !!data.probation_length?.from &&
          !!data.probation_length?.to &&
          !!data.probation_salary
        );
      }
      return true;
    },
    {
      message:
        "Probation length and salary are required when probation is true",
      path: ["probation"],
    }
  )
  .refine(
    (data) => {
      // Ensure that if payroll is true, payment type and amount are provided
      if (data.payroll_active === true) {
        return !!data.payment_type && !!data.payment_amount;
      }
      return true;
    },
    {
      message: "Payment type and amount are required when payroll is active",
      path: ["payroll"],
    }
  )
  .refine(
    (data) => {
      // Ensure that if payroll is true, payment type and amount are provided
      if (data.status === "PAID_LEAVE") {
        return !!data.payment_type && !!data.payment_amount;
      }
      return true;
    },
    {
      message:
        "Leave date and salary are required when employee is on paid leave",
      path: ["status"],
    }
  );

export const formSchemaWorkData = z
  .object({
    date_joined: z.coerce.date({ message: "Invalid date" }),
    employee_id: z.string().min(1, { message: "Employee ID is required" }),
    manager: z.string().optional(),
    department: z.string().min(1, { message: "Department is required" }),
    work_mode: z.enum(WorkMode, { message: "Work mode is required" }),
    designation: z.string().min(1, { message: "Job designation is required" }),
    payroll_active: z.boolean().default(true),
    payment_type: z.enum(PaymentType, { message: "Payment type is required" }),
    payment_amount: z.coerce
      .number().min(1, { message: "payment amount is required" })
      .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: "Salary must be a positive number",
      }),
    probation_status: z
      .enum(Probation, { message: "Invalid option" }),
    probation_length: z
      .object({
        from: z.coerce.date({ message: "Invalid date" }),
        to: z.coerce.date({ message: "Invalid date" }),
      })
      .optional(),
    probation_salary: z.coerce.number({ message: "Invalid amount" }).optional(),
    // .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    //     message: "Probation salary must be a positive number",
    // })
  })
  .refine(
    (data) => {
      // If probation is "true", ensure probation_length and probation_salary are filled
      if (data.probation_status === "ACTIVE") {
        return (
          !!data.probation_length?.from &&
          !!data.probation_length?.to &&
          !!data.probation_salary
        );
      }
      return true;
    },
    {
      message:
        "Probation length and salary are required when probation is true",
      path: ["probation"],
    }
  )
  .refine(
    (data) => {
      // Ensure that if payroll is true, payment type and amount are provided
      if (data.payroll_active === true) {
        return !!data.payment_type && !!data.payment_amount;
      }
      return true;
    },
    {
      message: "Payment type and amount are required when payroll is active",
      path: ["payroll"],
    }
  );

export const formSchemaAddEmployeeThree = formSchemaEmployeeBiodata.pick({
  offer_letter: true,
  contract_agreement: true,
  curriculum_vitae: true,
  cover_letter: true,
});
export const formSchemaAddEmployeeFour = formSchemaEmployeeBiodata.pick({
  bank_account_number: true,
  bank_name: true,
  bank_code: true,
});
export const formSchemaAddEmployeeFive = formSchemaEmployeeBiodata.pick({
  next_of_kin_name: true,
  next_of_kin_address: true,
  next_of_kin_phone: true,
  next_of_kin_relationship: true,
});
