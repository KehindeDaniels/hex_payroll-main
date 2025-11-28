import { useGlobalStore } from "@/stores/global-store";
import { axiosRequest } from "@/utils/axios";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type UseMutationOptions<T> = {
    endpoint: string;
    onSuccess?: (data: any) => void;
    method?: "post" | "put" | "delete";
};

export function useMutationRequest<T>({
    endpoint,
    onSuccess,
    method = "post",
}: UseMutationOptions<T>) {
    const updateState = useGlobalStore((state) => state.updateState)
    const router = useRouter()
    return useMutation({
        mutationFn: async (data: T) => {
            let response;
            switch (method) {
                case "put":
                    response = await axiosRequest.put(endpoint, data, {
                        withCredentials: true,
                    });
                    break;
                case "delete":
                    response = await axiosRequest.delete(endpoint, {
                        data,
                        withCredentials: true,
                    });
                    break;
                default:
                    response = await axiosRequest.post(endpoint, data, {
                        withCredentials: true,
                    });
            }
            return response?.data;
        },
        onSuccess: (data) => {
            if (onSuccess) {
                onSuccess(data);
            }
        },
        onError: (error: unknown) => {
            console.error("error here", error)
            const axiosError = error as AxiosError<{ message?: string; status?: number; email?: string }>;
            if (!axiosError.response) {
                toast.error("Network error", {
                    description: "Please check your internet connection.",
                });
                return;
            }

            const { status } = axiosError || {};
            const { message } = axiosError.response.data || {};

            switch (status) {
                case 400:
                    toast.error("Error", {
                        description: message || "Please check the form fields.",
                    });
                    break;
                case 401:
                    toast.error("Access Denied", {
                        description: message || "You are not authorized. Please sign in again.",
                    });
                    router.push(AppRoutes.LOGIN)
                    break;
                case 403:
                    updateState("verifyEmailState", { email: axiosError.response.data?.email });
                    toast.error("Access Denied", {
                        description: message || "You are not allowed to perform this action.",
                    });
                    router.push(AppRoutes.VERIFY_EMAIL)
                    break;
                case 404:
                    toast.error("Not Found", {
                        description: message || "The requested resource was not found.",
                    });
                    break;
                case 409:
                    toast.error("Error", {
                        description: message || "There was a conflict. Please provide the required details",
                    });
                    break;
                case 422:
                    toast.error("Unprocessable", {
                        description: message || "Validation failed, invalid details.",
                    });
                    break;
                case 500:
                default:
                    toast.error("Error", {
                        description: message || "Something went wrong. Please try again later.",
                    });
                    break;
            }
        },

    });
}
