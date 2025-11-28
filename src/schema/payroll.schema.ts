import { z } from "zod";

export const fundAccountData = z.object({
  amount: z
    .string()
    .refine((val) => !isNaN(Number(val)) && val.trim() !== "", {
      message: "Amount must be a valid number",
    })
    .transform((val) => Number(val))
    .refine((num) => num >= 100, {
      message: "Amount must be at least N100",
    }),
});

export const formPayrollData = z.object({
  name: z.string().min(1, { message: "name is required" }),
  date: z.coerce.date({ message: "Invalid date" }),
  time: z.string().min(1, { message: "time is required" }),
});

export const bankCardData = z.object({
  card_number: z.string().min(1, { message: "name is required" }),
  date: z.string().min(1, { message: "date is required" }),
  cvv: z.string().min(1, { message: "time is required" }),
  pin: z.string().min(1, { message: "time is required" }),
});

export const bankAccountData = z.object({
  bank: z.string().min(1, { message: "name is required" }),
  account: z.string().min(1, { message: "date is required" }),
});
export const createPayrollSchema = z.object({
  payroll_title: z.string().min(1, { message: "payroll title is required" }),
});