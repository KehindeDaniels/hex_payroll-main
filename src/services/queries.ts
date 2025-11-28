// queries.ts
import { useToast } from "@/hooks/use-toast";
import useAxiosPrivate from "@/hooks/useAxiosPrivate";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { handleError } from "@/utils/helpers";
import { keepPreviousData, useQueries, useQuery } from "@tanstack/react-query";
import axios from "axios";


interface EmployeeFilters {
    first_name?: string;
    last_name?: string;
    status?: string;
    department?: string;
}
interface Filters {
    name?: string;
    email?: string;
    status?: string;
    department?: string;
}

const fetchData = async (
    axiosInstance: any,
    endpoint: string,
    params = {}
) => {
    const res = await axiosInstance.get(endpoint, { params });
    return res.data;
};


//------------EMPLOYEES--------------

export const useEmployees = () => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.EMPLOYEES,],
        queryFn: () => axiosPrivate.get(ApiEndpoints.EMPLOYEES).then((res) => res.data),

    });
};

export const useEmployee = (employeeId: string | string[]) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.EMPLOYEE, { employeeId },],
        queryFn: () => axiosPrivate.get(`${ApiEndpoints.EMPLOYEES}/${employeeId}`).then((res) => res.data),
        enabled: !!employeeId
    });
};
export const useValidateId = (employeeId: string) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.EMPLOYEE, { employeeId },],
        queryFn: () => axiosPrivate.get(`${ApiEndpoints.EMPLOYEES}/validate/${employeeId}`).then((res) => res.data),
        enabled: !!employeeId
    });
};

export const useValidateEmail = (email: string) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.EMPLOYEE],
        queryFn: () => axiosPrivate.get(`${ApiEndpoints.EMPLOYEES}/validate-email/?email=${email}`).then((res) => res.data),
        enabled: !!email
    });
};



export const useEmployeeTable = ({
    page = 1,
    limit = 10,
    filters = {} as EmployeeFilters,
}: { page: number; limit: number; filters?: EmployeeFilters }) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [
            QueryKeys.EMPLOYEES,
            { page, limit, ...filters },
        ],
        queryFn: async () => {

            const filterParams = Object.entries(filters)
                .filter(([_, value]) => value)
                .map(([key, value]) => `${key}:${value}`)
                .join(",");

            const params = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
            }).toString();

            const url = `employees/?${params}${filterParams ? `&filter=${filterParams}` : ""
                }`;

            return fetchData(axiosPrivate, url);
        },
        placeholderData: keepPreviousData,
    });
};
export const useIncompleteProfile = ({
    page = 1,
    limit = 10,
    filters = {} as EmployeeFilters,
}: { page: number; limit: number; filters?: EmployeeFilters }) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [
            QueryKeys.INCOMPLETE_PROFILES,
            { page, limit, ...filters },
        ],
        queryFn: async () => {

            const filterParams = Object.entries(filters)
                .filter(([_, value]) => value)
                .map(([key, value]) => `${key}:${value}`)
                .join(",");

            const params = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
            }).toString();

            const url = `employee-invitations/?${params}${filterParams ? `&filter=${filterParams}` : ""
                }`;

            return fetchData(axiosPrivate, url);
        },
        placeholderData: keepPreviousData,
    });
};

export const useEmployeeDocument = (documentId: string) => {
    const axiosPrivate = useAxiosPrivate();
    return useQuery({
        queryKey: [QueryKeys.EMPLOYEE_DOCUMENTS, , documentId],
        queryFn: async () => {
            return fetchData(
                axiosPrivate,
                `${ApiEndpoints.EMPLOYEE_DOCUMENTS}/${documentId}`
            );
        },
        enabled: !!documentId,
    });
};
export const useEmployeeCsv = () => {
    const axiosPrivate = useAxiosPrivate();

    const fetchCsv = async () => {
        const response = await axiosPrivate.get(`${ApiEndpoints.EMPLOYEES_EXPORT_CSV}`);
        return response.data;
    };

    return { fetchCsv };
};

export const useEmployeeInvitation = (token: string) => {
    const axiosPrivate = useAxiosPrivate();
    return useQuery({
        queryKey: [QueryKeys.EMPLOYEE_LINK, axiosPrivate, token],
        queryFn: async () => {
            const response = await axiosPrivate.get(`${ApiEndpoints.EMPLOYEE_LINK_VERIFY}/?token=${token}`);
            return response.data;
        },
        enabled: !!token,
    });
};
//---------------------COMPANY--------------------

export const useGetUser = (isChecking?: boolean) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.WHOAMI],
        queryFn: () => axiosPrivate.get(ApiEndpoints.WHOAMI).then((res) => res.data),
        enabled: isChecking
    });
};

//---------------------DEPARTMENTS--------------------

export const useDepartments = () => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.DEPARTMENTS,],
        queryFn: async () => {
            return fetchData(axiosPrivate, ApiEndpoints.DEPARTMENTS);
        },
    });
};

export const useDepartment = (departmentId: string) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.DEPARTMENT, { departmentId },],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.DEPARTMENTS}/${departmentId}`);
        },
        enabled: !!departmentId
    });
};

export const useDepartmentTable = ({
    page = 1,
    limit = 10,
    filters = {} as Filters,
}) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [
            QueryKeys.DEPARTMENTS,
            { page, limit, ...filters },
        ],
        queryFn: async () => {

            // Convert numbers to strings and build the query string
            const params = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
                ...Object.entries(filters).reduce((acc, [key, value]) => {
                    if (value) acc[key] = value;
                    return acc;
                }, {} as Record<string, string>),
            }).toString();

            // Fetch filtered data
            return fetchData(axiosPrivate, `${ApiEndpoints.DEPARTMENTS}/?${params}`);
        },
        placeholderData: keepPreviousData,
    });
};

export const useDepartmentEmployeeTable = ({
    page = 1,
    limit = 10,
    dept_id,
}: {
    page: number;
    limit: number;
    dept_id: string;
}) => {
    const axiosPrivate = useAxiosPrivate();
    return useQuery({
        queryKey: [
            QueryKeys.EMPLOYEES,
            { page, limit, dept_id },
        ],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.EMPLOYEES}`, {
                page,
                limit,
                filter: dept_id ? `department_id:${dept_id}` : undefined,
            });
        },
        enabled: !!dept_id,
        placeholderData: keepPreviousData,
    });
};
export const useDepartmentWithEmployees = ({
    page = 1,
    limit = 10,
    filters = {} as EmployeeFilters,
}: {
    page: number;
    limit: number;
    filters?: EmployeeFilters
}) => {
    const axiosPrivate = useAxiosPrivate();

    const results = useQueries({
        queries: [
            {
                queryKey: [QueryKeys.DEPARTMENTS,],
                queryFn: async () => {
                    return fetchData(axiosPrivate, ApiEndpoints.DEPARTMENTS);
                },
            },
            {
                queryKey: [
                    QueryKeys.EMPLOYEES,
                    { page, limit, ...filters },
                    ,
                    axiosPrivate,
                ],
                queryFn: async () => {

                    const filterParams = Object.entries(filters)
                        .filter(([_, value]) => value)
                        .map(([key, value]) => `${key}:${value}`)
                        .join(",");

                    const params = new URLSearchParams({
                        page: page.toString(),
                        limit: limit.toString(),
                    }).toString();

                    const url = `employees/?${params}${filterParams ? `&filter=${filterParams}` : ""
                        }`;

                    return fetchData(axiosPrivate, url);
                },
                placeholderData: keepPreviousData,
            },
        ],
    });

    // Destructure results
    const departmentQuery = results[0];
    const employeesQuery = results[1];

    return {
        department: departmentQuery.data,
        isDepartmentSuccess: departmentQuery.isSuccess,
        isDepartmentFetching: departmentQuery.isFetching,

        employees: employeesQuery.data,
        isEmployeesSuccess: employeesQuery.isSuccess,
        isEmployeesFetching: employeesQuery.isFetching,
    };
};


////CALENDAR
export const useLoginCalendar = () => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.DEPARTMENT,],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.GOOGLE_CALENDAR_LOGIN}`);
        },
    });
};

export const useGetEvents = (date: string) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.DEPARTMENT,],
        queryFn: async () => {
            const url = `${ApiEndpoints.CALENDAR_EVENTS}?date=${date}`;
            return fetchData(axiosPrivate, url);
        },
    });
};

//PAYMENTS

export const useSubscriptionStatus = () => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.DEPARTMENT,],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.SUBSCRIPTION_STATUS}`);
        },
    });
};


export const useSubscriptionHistory = ({
    page = 1,
    limit = 10,
    filters = {} as EmployeeFilters,
}: { page: number; limit: number; filters?: EmployeeFilters }) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [
            QueryKeys.SUBSCRIPTIONS,
            { page, limit, ...filters },
        ],
        queryFn: async () => {

            const filterParams = Object.entries(filters)
                .filter(([_, value]) => value)
                .map(([key, value]) => `${key}:${value}`)
                .join(",");

            const params = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
            }).toString();

            const url = `subscriptions/payments/?${params}${filterParams ? `&filter=${filterParams}` : ""
                }`;

            return fetchData(axiosPrivate, url);
        },
        placeholderData: keepPreviousData,
    });
};

export const useGetBanks = () => {
    const toast = useToast()
    return useQuery({
        queryKey: [QueryKeys.GET_BANKS],
        queryFn: async () => {
            try {
                const response = await axios.get("https://api.paystack.co/bank", {
                    headers: {
                        Authorization: `Bearer ${process.env.NEXT_PUBLIC_PAYSTACK_KEY}`,
                    },
                });
                return response.data;
            } catch (err) {
                console.error('Error:', err);
                throw new Error("Failed to fetch banks.");
            }
        },
    });
};

export const useResolveBankName = (accountNumber: string, bankCode: string) => {
    return useQuery({
        queryKey: [QueryKeys.RESOLVE_BANK_NAME, accountNumber, bankCode],
        queryFn: async () => {
            try {
                const response = await axios.get("https://api.paystack.co/bank/resolve", {
                    headers: {
                        Authorization: `Bearer ${process.env.NEXT_PUBLIC_PAYSTACK_KEY}`,
                    },
                    params: {
                        account_number: accountNumber,
                        bank_code: bankCode,
                    },
                });
                return response.data;
            } catch (error) {
                handleError(error, "Error fetching account name, try again")
                throw new Error("Failed to resolve bank account name.");
            }
        },
        enabled: !!accountNumber && !!bankCode,
        staleTime: 0,
        refetchOnWindowFocus: false,
    });
};

export const useGetAllEmployees = ({
    page = 1,
    limit = 10,
    filters = {} as EmployeeFilters,
}: {
    page: number;
    limit: number;
    filters?: EmployeeFilters;
}) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [
            QueryKeys.GET_PAYROLL_EMPLOYEES,
            { page, limit },
        ],
        queryFn: async () => {
            const filterParams = Object.entries(filters)
                .filter(([_, value]) => value)
                .map(([key, value]) => `${key}:${value}`)
                .join(",");

            const params = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
            }).toString();

            const url = `${ApiEndpoints.PAYROLLS}/employees?${params}${filterParams ? `&filter=${filterParams}` : ""
                }`;

            return fetchData(axiosPrivate, url);
        },
        placeholderData: keepPreviousData,
    });
};

export const useGetPayrollEmployees = ({
    page = 1,
    limit = 10,
    payroll_id,
    filters = {} as EmployeeFilters,
}: {
    page: number;
    limit: number;
    payroll_id: string;
    filters?: EmployeeFilters;
}) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.GET_PAYROLL_EMPLOYEES, { page, limit, payroll_id, filters }],
        queryFn: async () => {
            const searchParams = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
            });

            const filterParams = Object.entries(filters)
                .filter(([_, value]) => value)
                .map(([key, value]) => `${key}:${value}`)
                .join(',');

            if (filterParams) {
                searchParams.set('filter', filterParams);
            }

            const url = `${ApiEndpoints.PAYROLLS}/${payroll_id}/employees?${searchParams.toString()}`;
            return fetchData(axiosPrivate, url);
        },
        enabled: !!payroll_id,
        placeholderData: keepPreviousData,
    });
};


export const useGetPayrollInformation = (payrollId: string | string[]) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.GET_PAYROLL, { payrollId },],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.PAYROLLS}/${payrollId}`);
        },
        enabled: !!payrollId
    });
};


export const useGetLastMonthPayroll = ({
    page = 1,
    limit = 10,
}: {
    page: number;
    limit: number;
}) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.GET_LAST_MONTH_PAYROLL, { page, limit },],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.PAYROLL_LAST_MONTH}`, {
                page,
                limit,
            });
        },
    });
};
export const useGetAllPayrolls = ({
    page = 1,
    limit = 10,
}: {
    page: number;
    limit: number;
}) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.PAYROLLS, { page, limit },],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.PAYROLLS}`, {
                page,
                limit,
            });
        },
    });
};

export const useGetPaymentPageInformationQuery = () => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [QueryKeys.PAYMENT_INFO,],
        queryFn: async () => {
            return fetchData(axiosPrivate, `${ApiEndpoints.PAYMENT_INFORMATION}`);
        },
    });
};

export const useGetTransactions = ({
    page = 1,
    limit = 10,
}: {
    page: number;
    limit: number;
}) => {
    const axiosPrivate = useAxiosPrivate();

    return useQuery({
        queryKey: [
            QueryKeys.TRANSACTIONS,
            { page, limit },
        ],
        queryFn: async () => {
            return fetchData(
                axiosPrivate,
                `${ApiEndpoints.TRANSACTIONS}`,
                {
                    page,
                    limit,
                }
            );
        },
    });
};
