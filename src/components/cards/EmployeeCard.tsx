import { EmployeeResponse } from "@/app/types";
import { Mail, Smartphone } from "lucide-react";
import ContactInfo from "../_molecules/ContactInfo";
import EmployeeDetails from "../_molecules/EmployeeDetails";

const EmployeeCard = ({ employee }: { employee: EmployeeResponse }) => {
  return (
    <div className="perspective perspective-origin-center w-full h-fit group/empcard">
      <div className="relative transform  [transform:rotateY(0deg)] group-hover/empcard:[transform:rotateY(90deg)] group-hover/empcard:invisible w-full max-w-80 gap-[16px] flex flex-col z-[3] border border-[#B5B5B5]/50 p-[14px] rounded-[16px] shadow-sm overflow-hidden  transition duration-300 ease-in-out">
        {/* {!employee.profile_complete && (
          <div className="text-red-300 absolute top-2 text-[14px] font-supreme ">
            profile incomplete
          </div>
        )} */}
        <div className="grid gap-[8px] justify-items-center">
          <div className="flex flex-col items-center justify-center gap-2">
            {/* {profile pic} */}
            <div className="flex size-[80px] border-[4px] bg-gray-700  border-[#E2E8F0] rounded-full mt-[16px] ">
              <p className="w-full h-full flex items-center justify-center text-[40px] text-white font-[600] ">
                {employee.first_name.slice(0, 1) +
                  employee.last_name.slice(0, 1)}
              </p>
            </div>

            {/* name */}
            <div className="flex flex-col items-center gap-[4px] ">
              <p className="font-[600] text-[16px] text-grey-500 capitalize tracking-[0.15px] leading-[24px] ">
                {employee.first_name + " " + employee.last_name}
              </p>
              <p className="font-supreme text-[14px] text-grey-200 tracking-[0.25px] leading-[20px]">
                {employee.designation}
              </p>
            </div>
          </div>

          {/* status */}
          <div
            className={`flex items-center gap-[2px] w-fit mt-[8px] py-[4px] px-[6px] rounded-full ${
              employee.status.toLowerCase() === "active"
                ? "bg-green-50 text-green-100"
                : employee.status.toLowerCase() === "inactive"
                ? "bg-yellow-50 text-yellow-100"
                : ""
            }`}
          >
            <div
              className={`flex size-[6px] m-[5px] rounded-full ${
                employee.status.toLowerCase() === "active"
                  ? " bg-green-100 "
                  : employee.status.toLowerCase() === "inactive"
                  ? "bg-yellow-100"
                  : ""
              }`}
            ></div>
            <span className="text-[14px] font-supreme font-[400] tracking-[0.25px] leading-[20px] ">
              {employee.status.slice(0, 1)}
              <span className="lowercase">{employee.status.slice(1)}</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-[8px] rounded-[4px] p-[8px] bg-grey-100 w-full overflow-hidden">
          <ContactInfo
            icon={<Mail className="size-[16px]" />}
            info={employee.email}
          />
          <ContactInfo
            icon={<Smartphone className="size-[16px] " />}
            info={employee.phone_number}
          />
        </div>
        <EmployeeDetails employee={employee} />
      </div>
      <div className="absolute top-0 left-0 right-0 bottom-0 transform  [transform:rotateY(-90deg)] group-hover/empcard:[transform:rotateY(0deg)] invisible z-[4] group-hover/empcard:visible bg-white w-full max-w-80 gap-[16px] flex flex-col border border-[#B5B5B5]/50 p-[14px] rounded-[16px] shadow-sm overflow-hidden  transition duration-300 ease-in-out">
        <p>good boy</p>
      </div>
    </div>
  );
};

export default EmployeeCard;
