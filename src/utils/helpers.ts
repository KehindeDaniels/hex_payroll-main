import { isAxiosError } from "axios";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner";
import { z } from "zod";
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from "./constants";
import { useGlobalStore } from "@/stores/global-store";

export const appendField = (formData: FormData, fieldName: string, value: any) => {
    if (value) {
        if (value instanceof FileList) {
            // If value is a FileList (e.g., files selected in <input type="file" />)
            formData.append(fieldName, value[0]);
        } else if (value instanceof Date) {
            // If value is a Date (convert to string format)
            formData.append(fieldName, value.toISOString());
        } else {
            formData.append(fieldName, value.toString());
        }
    }
};

export const fileValidation = z
    .custom<FileList | File[]>((value) => {
        return (
            (value instanceof FileList && value.length > 0) ||
            (Array.isArray(value) && value.length > 0)
        );
    })
    .refine((value) => {
        const file = value[0];
        return file.size <= MAX_FILE_SIZE;
    }, {
        message: "Uploaded file must be less than 5MB",
    })
    .refine((value) => {
        const file = value[0];
        return ALLOWED_FILE_TYPES.includes(file.type);
    }, {
        message: "Unsupported file type. Allowed types are .pdf and .docx.",
    })
    .optional();

export const handleError = (err: unknown, defaultMessage: string) => {
    console.error('Error:', err);
    if (isAxiosError(err)) {
        if (err.response) {
            if (err.code === 'ECONNABORTED') {
                toast.error('Timeout, network error');
            } else {
                toast.error(err.response.data?.message || defaultMessage);
            }
        } else if (err.request) {
            toast.error('No response from server. Please try again.');
        } else {
            toast.error(err.message || defaultMessage);
        }
    } else {
        // console.error('Non-Axios Error:', err?.message);
        toast.error(defaultMessage);
    }
}


export function generateId() {
    const company = useGlobalStore.getState().userSessionState.data.user.company.name;
    const prefix = company ? company.substring(0, 3).toLowerCase() : "hex";
    const randomHex = Math.floor(Math.random() * Math.pow(16, 12)).toString(16).padStart(12, '0');
    return `${prefix}-${randomHex}`;
}


// Function to convert money to a shorter format
export const formatAmount = (amount: number): string => {
    if (amount >= 1e9) {
        return (amount / 1e9).toFixed(2) + "B";
    } else if (amount >= 1e6) {
        return (amount / 1e6).toFixed(2) + "M";
    } else {
        return amount?.toString();
    }
};

// Function to format numbers with commas and two decimal places
export const formatLongNumber = (number: number) => {
    return number.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

// Function to format currency based on company's currency
export const formatCurrency = (amount: string, currency: string): string => {
    let symbol = "";
    switch (currency) {
        case "USD":
            symbol = "$";
            break;
        case "NGN":
            symbol = "₦";
            break;
        default:
            symbol = "";
    }
    return `${symbol}${Number(amount).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })
        }`;
};

interface DecodedToken {
    exp: number;
}
export const decodeTokenExpiry = (token: string) => {
    try {
        const { exp }: DecodedToken = jwtDecode(token);
        return exp * 1000;
    } catch {
        return 0;
    }
};


/////////////////PERCNTAGE INCREASE/DECREASE PER MONTH////////////////
export const groupByMonth = (data: any) => {
    const grouped: any = {};

    data.forEach((department: any) => {
        const date = new Date(department.created_at);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

        if (!grouped[key]) {
            grouped[key] = 0;
        }
        grouped[key]++;
    });

    return grouped;
};

export const getLatestPercentageChange = (groupedData: any) => {
    const keys = Object.keys(groupedData).sort();
    const length = keys.length;

    if (length < 2) {
        const current = groupedData[keys[length - 1]];
        return {
            currentMonth: keys[length - 1],
            percentageChange: current > 0 ? "100" : "0", // 100% increase if there's data
        };
    }
    const previous = groupedData[keys[length - 2]]; // Second-to-last month
    const current = groupedData[keys[length - 1]]; // Last month

    let percentageChange;

    if (previous === 0) {
        // Special case: no users in the previous month
        percentageChange = current > 0 ? 100 : 0;
    } else {
        percentageChange = ((current - previous) / previous) * 100;
    }
    return {
        currentMonth: keys[length - 1],
        percentageChange: percentageChange.toFixed(0),
    };
};


export function generatePagination(currentPage: number, totalPages: number) {
    const pages: (number | string)[] = [];

    // Always show the first page
    pages.push(1);

    // Add ellipsis if needed before currentPage
    if (currentPage > 4) {
        pages.push('...');
    }

    // Add pages around the currentPage
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        pages.push(i);
    }

    // Add ellipsis if needed after currentPage
    if (currentPage < totalPages - 3) {
        pages.push('...');
    }

    // Always show the last page
    if (totalPages > 1) {
        pages.push(totalPages);
    }

    return pages;
}

