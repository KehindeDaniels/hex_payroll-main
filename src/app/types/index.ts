import { string } from "zod";

export interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    company_id: string;
  };
}

export interface FullEmployee {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  is_public_company: boolean;
  admin: string;
  created_at: string;
  status: string;
}

export interface EmployeeResponse {
  address: string;
  company_id: string;
  country: string;
  created_at: string;
  date_joined: string;
  date_of_birth: string;
  department: {
    company_id: string;
    lead_by: string;
    name: string;
    updated_at: string;
  };
  department_id: string;
  designation: string;
  email: string;
  employee_id: string;
  employee_photo: string;
  first_name: string;
  gender: string;
  id: string;
  last_name: string;
  manager_id: string;
  next_of_kin_name: string;
  next_of_kin_address: string;
  next_of_kin_phone: string;
  payment_schedule: string;
  payroll_status: string;
  phone_number: string;
  probation_ends_at: string;
  probation_salary: string;
  probation_starts_at: string;
  probation_status: string;
  profile_complete: boolean;
  state: string;
  status: string;
  updated_at: Date;
  work_mode: string;
  link?: TLink;
}

type TLink = {
  id: string;
  created_at: Date;
  company_id: string;
  expiration_date: Date;
  link: string;
  status: string;
  temporary_employee_id: string;
  updated_at: Date;
};

export interface SubscriptionResponse {
  id: string;
  amount: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface DisplayEmployee {
  id: string;
  name: string;
  first_name: string;
  last_name: string;
  designation: string;
  status: string;
  date_joined: Date;
  email: string;
  salary?: string;
  department: string;
  phone_number: string;
  employee_photo: string;
}

export interface StatusProps {
  prop: DisplayEmployee;
}

export interface UtilityActionProps {
  prop: DisplayEmployee;
  handleRowClick: (prop: DisplayEmployee) => void;
  handleOnDelete: (id: number) => void;
}
export interface EmployeeProfileProps {
  row: DisplayEmployee;
  handleRowClick: (prop: DisplayEmployee) => void;
}

export interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

export type TTableFilter = {
  first_name: string;
  designation: string;
  status: string;
  department_id: string;
};
