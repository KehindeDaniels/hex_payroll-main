import { EmployeeResponse } from "@/app/types";
import { format } from "date-fns";
import DetailRow from "./DetailRow";

const EmployeeDetails = ({
  employee,
  isLoading,
}: {
  employee?: EmployeeResponse;
  isLoading?: boolean;
}) => (
  <div className="flex flex-col gap-[8px] rounded-[4px] px-[8px] py-[10px] bg-grey-110 w-full">
    <DetailRow
      label="Department"
      value={employee?.department.name as string}
      isLoading={isLoading}
    />
    <DetailRow
      label="Date of Joining"
      value={employee?.date_joined && format(employee?.date_joined, "PPP")}
      isLoading={isLoading}
    />
  </div>
);

export default EmployeeDetails;
