import { EmployeeResponse } from "@/app/types";
import { Mail, Smartphone } from "lucide-react";
import ContactInfo from "../_molecules/ContactInfo";
import EmployeeDetails from "../_molecules/EmployeeDetails";

const EmployeeCardLoading = () => {
  return (
    <div className="w-full h-fit group/empcard">
      <div className="relative w-full max-w-80 gap-[16px] flex flex-col z-[3] border border-[#B5B5B5]/50 p-[14px] rounded-[16px] shadow-sm overflow-hidden  transition duration-300 ease-in-out">
        <div className="grid gap-[8px] justify-items-center">
          <div className="flex flex-col items-center justify-center gap-2">
            {/* {profile pic} */}
            <div className="flex size-[82px] sk_bg rounded-full mt-[16px] "></div>

            {/* name */}
            <div className="flex flex-col items-center gap-[4px] ">
              <p className="font-[600] w-[105px] h-[22px] sk_bg text-[16px] text-grey-500 capitalize tracking-[0.15px] leading-[24px] "></p>
              <p className="font-supreme  w-[85px] h-[18px] sk_bg text-[14px] text-grey-200 tracking-[0.25px] leading-[20px]"></p>
            </div>
          </div>

          {/* status */}
          <div
            className={`flex items-center gap-[2px] w-[69px] h-[28px] sk_bg mt-[8px] py-[4px] px-[6px] rounded-full`}
          ></div>
        </div>
        <div className="flex flex-col gap-[8px] rounded-[4px] p-[8px] bg-grey-100 w-full overflow-hidden">
          <ContactInfo
            icon={<Mail className="size-[16px]" />}
            info={""}
            isLoading={true}
          />
          <ContactInfo
            icon={<Smartphone className="size-[16px] " />}
            info={""}
            isLoading={true}
          />
        </div>
        <EmployeeDetails isLoading={true} />
      </div>
    </div>
  );
};

export default EmployeeCardLoading;
