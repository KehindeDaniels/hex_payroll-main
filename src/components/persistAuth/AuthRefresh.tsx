"use client";

import { useGlobalStore } from "@/stores/global-store";
import { useGetUser } from "@/services/queries";
import { useEffect, useState } from "react";
import Loader from "../_atoms/Loader";

export default function AuthRefresh({ children }: { children: React.ReactNode }) {
    const userSession = useGlobalStore((state) => state.userSessionState);
    const updateState = useGlobalStore((state) => state.updateState);
    const [isChecking, setIsChecking] = useState(!userSession.status); //default is false
    const { data, isFetching } = useGetUser(isChecking)

    useEffect(() => {
        if (isChecking && data) {
            updateState('userSessionState', data);
            setIsChecking(false);
        }
    }, [data, updateState, isChecking]);

    if (userSession.status) {
        return <>{children}</>;
    }
    return ((isChecking || isFetching)) ? (
        <div className="h-screen w-screen flex justify-center items-center">
            <Loader />
        </div>
    ) : (
        <>{children}</>
    );
}