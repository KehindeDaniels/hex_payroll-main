import { axiosPrivate } from "@/utils/axios";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { AxiosError, InternalAxiosRequestConfig } from "axios";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

const useAxiosPrivate = () => {
    const router = useRouter();
    const pathname = usePathname()

    useEffect(() => {
        // Request Interceptor
        const requestInterceptor = axiosPrivate.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                if (config.url?.startsWith("/auth")) return config;

                config.withCredentials = true;
                config.headers = config.headers || {};

                return config;
            },
            (error: AxiosError) => {
                console.error("Request Error:", error);
                return Promise.reject(error);
            }
        );

        // Response Interceptor
        const responseInterceptor = axiosPrivate.interceptors.response.use(
            (response) => response,
            (error: AxiosError<{ status?: number; message?: string }>) => {
                if (!error.response) {
                    toast.dismiss("network-error");
                    toast.error("Network error", {
                        id: "network-error",
                        description: "Please check your internet connection.",
                    });
                    return Promise.reject(error);
                }

                const { status } = error.response;
                const message = error.response.data?.message;

                switch (status) {
                    case 401:
                        toast.dismiss("unauthorized-error");
                        toast.error("Unauthorized", {
                            id: "unauthorized-error",
                            description: "Session expired. Please sign in again.",
                        });
                        if (!pathname.startsWith("/auth")) {
                            router.replace(AppRoutes.LOGIN);
                        }
                        break;

                    case 403:
                        toast.dismiss("forbidden-error");
                        toast.error("Access Denied", {
                            id: "forbidden-error",
                            description: message || "You are not allowed to access this resource.",
                        });
                        router.replace(AppRoutes.VERIFY_EMAIL);
                        break;

                    case 400:
                        toast.dismiss("bad-request-error");
                        toast.error("Error", {
                            id: "bad-request-error",
                            description: message || "Bad request. Please check your input.",
                        });
                        break;

                    default:
                        if (status >= 500) {
                            toast.dismiss("server-error");
                            toast.error("Server error", {
                                id: "server-error",
                                description: "The server encountered an issue. Please try again later.",
                            });
                        } else {
                            toast.dismiss("generic-error");
                            toast.error("Error", {
                                id: "generic-error",
                                description: message || "An error occurred. Please try again.",
                            });
                        }
                        break;
                }

                return Promise.reject(error);
            }
        );

        return () => {
            // Eject interceptors on cleanup
            axiosPrivate.interceptors.request.eject(requestInterceptor);
            axiosPrivate.interceptors.response.eject(responseInterceptor);
        };
    }, [router, toast, pathname]);

    return axiosPrivate;
};

export default useAxiosPrivate;