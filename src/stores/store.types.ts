import { Industries, PaymentType, WorkMode, Gender, Probation } from "@/utils/constants";

type WorkModeType = typeof WorkMode[number];
type PaymentType = typeof PaymentType[number];
type GenderType = typeof Gender[number];
type ProbationType = typeof Probation[number];

export type AuthTypes = {
    isLoggedOut: boolean
}

export type SignupTypes = {
    name: string;
    email: string;
    website: string;
    company_name: string;
    industry: "ENGINEERING" | "TECHNOLOGY" | "MEDICINE" | "CONSTRUCTION" | "OTHERS";
    password: string;
    confirm_password: string;
};

export type ForgotPasswordTypes = {
    email: string;
    otp: string;
    password: string;
    confirm_password: string;
};

export type VerifyEmailTypes = {
    email: string
    otp: string;
};

export type AddEmployeeTypes = {
    id?: string
    employee_photo: FileList | File[] | undefined;
    photo_preview?: string | null;
    employee_id: string;
    first_name: string;
    last_name: string;
    date_joined: Date | undefined;
    date_of_birth: Date | undefined;
    email: string;
    phone_number: string;
    department: string;
    department_id: string;
    address: string;
    gender: GenderType | undefined;
    country: string;
    state: string;
    manager: string;
    work_mode: WorkModeType | undefined;
    office_name: string;
    designation: string;
    payroll_active: boolean;
    probation_status: ProbationType | undefined;
    payment_amount: number | undefined;
    payment_type: PaymentType | undefined;
    probation_length: {
        from: Date | undefined,
        to: Date | undefined,
    } | undefined;
    probation_salary: number | undefined;
    offer_letter: FileList | File[] | undefined;
    contract_agreement: FileList | File[] | undefined;
    curriculum_vitae: FileList | File[] | undefined;
    cover_letter: FileList | File[] | undefined;
    bank_name: string;
    bank_account_number: string;
    bank_code: string;
    next_of_kin_name: string;
    next_of_kin_address: string;
    next_of_kin_phone: string;
    next_of_kin_relationship: string;
}

export interface Subscription {
    id: string;
    is_trial: boolean;
    end_date: string;
    status: string;
}

export interface UserSessionTypes {
    message: string;
    status: boolean;
    statusCode: number;
    data: {
        user: {
            id: string;
            name: string;
            email: string;
            role: string;
            is_company_owner: boolean;
            profile_photo: string | null;
            provider: string;
            status: string;
            company: {
                id: string;
                name: string;
                website: string;
                company_logo: string | null;
                email: string,
                time_zone: string,
                bio: string,
                company_currency: string;
                payment_currency: string;
                industry: string;
                language: string;
                work_mode: string;
                subscriptions: Subscription[];
                loggedDevices: LoggedDevice[]
                _count: {
                    departments: number,
                    employees: number,
                }
            };
        }
    }
}

export type LoggedDevice = {
    id: string;
    device: string;
    location: string;
    ip_address: string;
    timestamp: string;
    company_id: string;
    user_id: string;
};

