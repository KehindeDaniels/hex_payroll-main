"use client";
import ContactInfo from "@/components/_molecules/ContactInfo";
import { format } from "date-fns";
import Image from "next/image";
import React from "react";
import Users from "../../../public/users.svg";

interface DepartmentData {
    name: string;
    lead_by: string;
    no_of_members: string;
    created_at: string;
}

const DepartmentOverview: React.FC<{ departmentData: DepartmentData }> = ({
    departmentData,
}) => {
    const {
        name,
        lead_by,
        no_of_members,
        created_at,
    } = departmentData;

    function getInitials(str: string): string {
        return str.slice(0, 2).toUpperCase();
    }


    return (
        <div className="flex flex-col items-center gap-3 shadow-md h-full min-w-[242px]">
            <div className="relative text-[32px] bg-[#334155] text-white flex justify-center items-center border-[1px] border-grey-50 w-[242px] lg:w-full h-[189px]">
                {getInitials(name)}
            </div>
            <div className="flex flex-col items-center gap-1">
                <p className="text-base font-semibold text-grey-500">{name}</p>
                <div className={`flex font-supreme items-center py-[2px] pl-[6px] pr-2 ${lead_by ? 'bg-green-50 text-green-800' : 'bg-destructive text-destructive-foreground'} leading-[21px] justify-between rounded-full w-fit`}>
                    <div className="flex size-4 justify-center items-center">
                        <div
                            className={`size-[6px] rounded-full ${lead_by ? 'bg-green-800' : 'bg-destructive-foreground'}`}
                        />
                    </div>
                    <p
                        className="flex items-center leading-[20px] text-sm font-normal capitalize"
                    >
                        {lead_by ? lead_by : 'Unassigned'}
                    </p>
                </div>
            </div>
            <div className="flex flex-col font-supreme w-full gap-2 px-2 py-5">
                <ContactInfo
                    icon={<Image src={Users} alt="Mail icon" width={16} height={16} />}
                    info={no_of_members + " Staff"}
                    className="gap-2 bg-grey-120 py-3 px-[15px] rounded-[5px]"
                />
                <ContactInfo
                    info={`DATE CREATED: ${format((created_at), "MMMM dd, yyyy")}`}
                    className="gap-2 bg-primary-50 py-3 px-[15px] rounded-[5px]"
                />
            </div>

        </div>
    );
};

export default DepartmentOverview;
