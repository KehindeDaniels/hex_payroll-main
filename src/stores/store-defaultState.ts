import { AddEmployeeTypes, AuthTypes, ForgotPasswordTypes, SignupTypes, UserSessionTypes, VerifyEmailTypes } from "./store.types";

export const defaultSignupState: SignupTypes = {
    name: '',
    email: '',
    website: '',
    company_name: '',
    industry: "TECHNOLOGY",
    password: '',
    confirm_password: '',
};

export const defaultForgotPasswordState: ForgotPasswordTypes = {
    email: '',
    otp: '',
    password: '',
    confirm_password: '',
};

export const defaultVerifyEmailState: VerifyEmailTypes = {
    email: '',
    otp: '',
};

export const defaultAddEmployeeState: AddEmployeeTypes = {
    employee_photo: undefined,
    photo_preview: "",
    employee_id: '',
    first_name: '',
    last_name: '',
    date_joined: undefined,
    date_of_birth: undefined,
    address: '',
    email: '',
    phone_number: '',
    gender: undefined,
    country: '',
    state: '',
    department: '',
    department_id: '',
    manager: '',
    work_mode: undefined,
    office_name: '',
    designation: '',
    payroll_active: true,
    probation_status: undefined,
    payment_amount: undefined,
    payment_type: undefined,
    probation_length: {
        from: undefined,
        to: undefined,
    },
    probation_salary: undefined,
    offer_letter: undefined,
    contract_agreement: undefined,
    curriculum_vitae: undefined,
    cover_letter: undefined,
    bank_name: '',
    bank_account_number: '',
    bank_code: '',
    next_of_kin_name: '',
    next_of_kin_address: '',
    next_of_kin_phone: '',
    next_of_kin_relationship: '',
}


export const defaultAuthState: AuthTypes = {
    isLoggedOut: false
}

export const defaultUserSessionState: UserSessionTypes = {
    message: "",
    status: false,
    statusCode: 0,
    data: {
        user: {
            id: "",
            name: "",
            email: "",
            role: "",
            is_company_owner: false,
            profile_photo: null,
            provider: "",
            status: "",
            company: {
                id: "",
                name: "",
                email: "",
                time_zone: "",
                bio: "",
                company_currency: "",
                payment_currency: "",
                work_mode: "",
                website: "",
                company_logo: null,
                industry: "",
                language: "",
                subscriptions: [],
                loggedDevices: [],
                _count: {
                    departments: 0,
                    employees: 0,
                }
            }
        },
    }
}