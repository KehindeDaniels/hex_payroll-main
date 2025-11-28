export enum AppRoutes {
    // AUTH
    SIGNUP = "/auth/signup",
    LOGIN = "/auth/login",
    FORGOT_PASSWORD = "/auth/forgot-password",
    VERIFY_EMAIL = "/auth/verify-email",

    //SIDEBAR
    DASHBOARD = "/dashboard",
    DEPARTMENT = "/dashboard/department",
    EMPLOYEES = "/dashboard/employees",
    CHARTS = "/dashboard/chart",
    SETTINGS = "/dashboard/settings",
    RECRUITING = "/dashboard/recruiting",
    PAYROLL = "/dashboard/payroll",
    NEW_PAYMENT = "/dashboard/newpayment",
    PRICING = "/dashboard/pricing",
    HELP_CENTER = "/dashboard/help",
    CALENDAR = "/dashboard/calendar",

    // EMPLOYEES
    ADD_EMPLOYEE = "/dashboard/employees/add-employee",
    EMPLOYEE_DETAILS = "/dashboard/employees/employee-details",
    EMPLOYEE_BIODATA = "/employee-biodata",
    INCOMPLETE_PROFILES = "/dashboard/employees/incomplete-profiles",

    //PAYROLL
    PAYROLLS = "/dashboard/payroll/payrolls",
    TRANSACTIONS = "/dashboard/payroll/transactions",
    SCHEDULE_PAYROLL = "/dashboard/payroll/schedule",
    FUND_ACCOUNT = "/dashboard/payroll/fund-account",

}