import { EmployeeResponse } from "@/app/types";
import { useEmployees } from "@/services/queries";
import { WorkingFormatChart } from "../charts/WorkingFormatChart";
import EmployeeMetrics from "./EmployeeMetrics";

const SalaryInsightsSection = () => {
  const { data, isFetching } = useEmployees()
  const employees: EmployeeResponse[] = data?.data.results || []

  return (
    <div className="w-full grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3 overflow-hidden">
      <EmployeeMetrics />
      <WorkingFormatChart employees={employees} isFetching={isFetching} />
      {/* <EmployeesCharts /> */}
    </div>
  );
};

export default SalaryInsightsSection;
