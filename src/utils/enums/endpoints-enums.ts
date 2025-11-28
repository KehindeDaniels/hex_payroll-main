export enum ApiEndpoints {
    // AUTH
    WHOAMI = "/auth/whoami",
    SIGNUP = "/auth/signup",
    LOGIN = "/auth/login",
    LOG_OUT = "/auth/logout",
    RESET_PASSWORD = "/auth/reset-password",
    VERIFY_EMAIL = "/auth/verify-email",
    GOOGLE_SIGNUP = "/auth/google/signup",
    SEND_OTP = "/auth/send-otp",
    VERIFY_OTP = "/auth/verify-otp",

    //EMPLOYEES
    EMPLOYEES = "/employees",
    GET_INCOMPLETE_PROFILES = "/employees/incomplete-profiles",
    EMPLOYEE_LINK = "/employee-invitations/generate",
    EMPLOYEE_LINK_VERIFY = "/employee-invitations/verify",
    EMPLOYEE_INVITATION_SUBMIT = "/employee-invitations/submit",
    EMPLOYEES_EXPORT_CSV = "/employees/export/csv",
    EMPLOYEE_DOCUMENTS = "/employees/documents",

    //COMPANY
    LOGIN_DETAILS = "/users/company/logged-in-details",
    COMPANY_SETTINGS = "/users/company/settings",

    //CALENDAR
    GOOGLE_CALENDAR_LOGIN = "/google_calendar/login",
    CALENDAR_EVENTS = "/google_calendar/events",

    //DEPARTMENT
    DEPARTMENTS = "/departments",

    //PAYMENTS
    PAYROLLS = "/payrolls",
    SCHEDULE_PAYROLL = "/payrolls/schedule",
    PAYSTACK = "/paystack/wallet/initialize-funding",
    PAYROLL_LAST_MONTH = "/payrolls/last-month",
    PAYMENT_INFORMATION = "/payment/information",
    TRANSACTIONS = "/payrolls/transactions",

    //SUBSCRIPTION
    INITIATE_SUBSCRIPTION = "subscriptions/initiate",
    SUBSCRIPTION_STATUS = "subscriptions/status",
}
