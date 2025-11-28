"use client";
import { DataTable } from "@/components/table/data-table";
import {
  Download,
  Filter
} from "lucide-react";
import React from "react";
import Heading from "../_atoms/Heading";
import { payrollColumns } from "../table/columns/payrollColumns";
import { Button } from "../ui/button";
import { Input } from "../ui/input";


interface Props {
  isFetching: boolean;
  count: number;
  data: any[];
  paginate: {
    pageIndex: number;
    pageSize: number;
  };
  setPaginate: React.Dispatch<
    React.SetStateAction<{
      pageIndex: number;
      pageSize: number;
    }>
  >;
}
const PayrollSection: React.FC<Props> = ({
  data,
  paginate,
  setPaginate,
  isFetching,
  count
}) => {
  console.log(data);

  return (
    <div className="grid gap-3 w-full">
      <div className="flex flex-wrap gap-8 gap-y-2 w-full justify-between items-center">
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-xl font-bold"
        >
          Processed Payrolls
        </Heading>
        <div className="flex justify-end items-center gap-2">
          <div className="flex max-w-80 w-full">
            <Input
              placeholder="Search"
              iconLeft
              className="text-grey-200 h-fit w-full py-2 px-3"
            />
          </div>
          <Button className="border rounded-lg flex h-fit text-grey-500 !shadow-none hover:!shadow-sm">
            Filter <Filter className="size-4 ml-2 p-[1px]" />
          </Button>
          <div className="flex flex-wrap items-center gap-2 sm:gap-2 md:gap-4">
            <Button className="border rounded-lg flex h-fit text-grey-500 !shadow-none hover:!shadow-sm">
              Download Report
              <Download className="size-4 ml-2 p-[1px]" />
            </Button>
          </div>
        </div>
      </div>

      <DataTable
        isPending={isFetching}
        pagination={paginate}
        setPagination={(updater: any) =>
          setPaginate((prev: any) =>
            typeof updater === "function" ? updater(prev) : updater
          )
        }
        columns={payrollColumns}
        data={data}
        count={count}
      />
    </div>
  );
};

export default PayrollSection