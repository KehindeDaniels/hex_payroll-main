"use client";
import React from "react";
import { BsCopy } from "react-icons/bs";
import ContactInfo from "@/components/_molecules/ContactInfo";
import Image from "next/image";
import profileImg from "../../../public/pre.png";
import Mail from "../../../public/mobile.svg";
import Envelope from "../../../public/envelope.svg";
import { User, UserCircle2 } from "lucide-react";
import { AspectRatio } from "../ui/aspect-ratio";
import { OverViewLoader } from "../skeletonLoaders/EmployeeFormLoader";

interface EmployeeData {
  image: string;
  name: string;
  role: string;
  status: string;
  payroll: boolean;
  email: string;
  phone: string;
  staffId: string;
  department: string;
  dateJoined: string | Date;
  additionalInfo?: string;
}

const EmployeeOverview: React.FC<{ employeeData: EmployeeData }> = ({
  employeeData,
}) => {
  const {
    image,
    name,
    role,
    status,
    payroll,
    email,
    phone,
    staffId,
    department,
    dateJoined,
    additionalInfo,
  } = employeeData;

  if (!employeeData) {
    return (
      <OverViewLoader />
    )
  }

  return (
    <div className="flex flex-col items-center gap-3 shadow-md h-fit w-full md:w-[242px]">
      <div className="aspect-auto relative flex justify-center items-center border-[1px] border-grey-50 w-[242px] lg:w-full h-[189px]">
        {image ? <Image className="object-cover" priority src={image} alt="profileImg" fill /> : <UserCircle2 className="size-[100px]" />}
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-base font-semibold text-grey-500 capitalize">{name}</p>
        <p className="text-sm font-supreme font-normal text-grey-200 capitalize">{role}</p>
        <div className="flex font-supreme items-center py-[2px] pl-[6px] pr-2 bg-green-50 leading-[21px] justify-between rounded-full w-fit">
          <div className="flex size-4 justify-center items-center">
            <div
              className={`flex size-[6px] rounded-full ${status === "ACTIVE"
                ? " bg-green-800"
                : status === "INACTIVE"
                  ? "bg-yellow-100"
                  : ""
                }`}
            ></div>
          </div>
          <p
            className={`flex items-center leading-[20px] text-sm font-normal ${status === "ACTIVE"
              ? "bg-green-50 text-green-800"
              : status === "INACTIVE"
                ? "bg-yellow-50 text-yellow-100"
                : ""
              }`}
          >
            {status === "ACTIVE" ? "Active" : "Inactive"}
          </p>
        </div>
      </div>
      <div className="flex flex-col font-supreme w-full gap-1 px-2 py-5">
        <ContactInfo
          icon={<Image src={Envelope} alt="Mail icon" width={16} height={16} />}
          info={email}
          className="gap-2 bg-grey-120 py-3 px-[15px] rounded-[5px]"
        />
        <ContactInfo
          icon={
            <Image src={Mail} alt="Envelope icon" width={16} height={16} />
          }
          info={phone}
          className="gap-2 bg-grey-120 py-3 px-[15px] rounded-[5px]"
        />

        <div className="flex items-center justify-between gap-2 bg-primary-50 py-3 px-[15px] rounded-[5px]">
          <p className="truncate font-supreme text-xs">PAYROLL</p>
          <div className="flex items-center justify-center">
            <div className="flex font-supreme items-center py-[2px] pl-[6px] pr-2 bg-green-50 leading-[21px] justify-between rounded-full w-fit">
              <div className="flex size-4 justify-center items-center">
                <div
                  className={`flex size-[6px] rounded-full ${payroll === true
                    ? " bg-green-800 text-green-800"
                    : payroll === false
                      ? "bg-yellow-100"
                      : ""
                    }`}
                ></div>
              </div>
              <p
                className={`flex items-center leading-[20px] text-sm font-normal ${payroll === true
                  ? "bg-green-50 text-green-800"
                  : payroll === false
                    ? "bg-yellow-50 text-yellow-100"
                    : ""
                  }`}
              >
                {payroll === true ? "Active" : "Inactive"}
              </p>
            </div>
          </div>

        </div>
        <ContactInfo
          info={`STAFF ID: ${staffId}`}
          className="gap-2 bg-primary-50 py-3 px-[15px] rounded-[5px]"
        />
        <ContactInfo
          info={`DEPARTMENT: ${department}`}
          className="gap-2 bg-primary-50 py-3 px-[15px] rounded-[5px]"
        />
        <ContactInfo
          info={`DATE JOINED: ${dateJoined}`}
          className="gap-2 bg-primary-50 py-3 px-[15px] rounded-[5px]"
        />
        {additionalInfo && (
          <div className="flex items-center justify-between gap-2 bg-primary-50 py-3 px-[15px] rounded-[5px]">
            <p className="truncate font-supreme text-xs">{additionalInfo}</p>
            <div className="flex items-center justify-center bg-primary-100 size-[30px] rounded-full">
              <BsCopy className="size-[16px] text-grey-400" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeOverview;
