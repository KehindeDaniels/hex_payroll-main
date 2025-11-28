import { EmployeeResponse } from "@/app/types";
import { useEffect, useState } from "react";
import EmployeeCard from "../cards/EmployeeCard";
import { Pagination } from "../table/Pagination";
import EmployeeCardLoading from "../cards/EmployeeCardLoading";

const EmployeeGridSection = ({
  employees,
  count,
  isPending,
}: {
  count: number;
  employees: EmployeeResponse[];
  isPending: boolean;
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(2);

  // Update itemsPerPage based on screen size
  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width >= 1024) {
        setItemsPerPage(8);
      } else if (width >= 768) {
        setItemsPerPage(6);
      } else {
        setItemsPerPage(4);
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);

    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = employees.slice(startIndex, startIndex + itemsPerPage);

  // Calculate total pages
  const totalPages = Math.ceil(count / itemsPerPage);

  // Handler for page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="">
        {isPending ? (
          [1, 2, 3, 4].map((value) => (
            <div className="grid grid-cols-4 justify-start gap-4 pt-6">
              <EmployeeCardLoading />
            </div>
          ))
        ) : currentItems.length > 0 ? (
          <div className="grid grid-cols-4 justify-start gap-4 pt-6">
            {currentItems.map((employee: EmployeeResponse) => (
              <EmployeeCard key={employee.id} employee={employee} />
            ))}
          </div>
        ) : (
          <div className="h-[280px] p-[8px] bg-grey-100 w-full flex items-center justify-center ">
            <p className="text-[14px] font-supreme">No data available.</p>
          </div>
        )}
      </div>

      <div className="flex w-full justify-center items-center mt-11">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          count={count}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default EmployeeGridSection;
