"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  OnChangeFn,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Skeleton } from "../ui/skeleton";
import { Pagination } from "./Pagination";

interface DataTableProps<TData> {
  columns: ColumnDef<TData, unknown>[]; // Defines the table columns
  data: TData[]; // Array of data items
  pagination: {
    pageIndex: number; // Current page index (zero-based)
    pageSize: number; // Number of rows per page
  };
  setPagination: (updater: any) => void; // Pagination setter
  rowSelection: Record<string, boolean>; // Tracks selected rows by ID
  setRowSelection: OnChangeFn<Record<string, boolean>>; // Setter for row selection state
  columnFilters?: ColumnFiltersState; // Array of active column filters
  setColumnFilters?: OnChangeFn<ColumnFiltersState>; // Setter for column filters
  count: number; // Total number of rows
  isPending?: boolean; // Indicates if the table is loading
}

export function SchedulePayrollDataTable<TData>({
  columns,
  data,
  count,
  isPending,
  pagination,
  setPagination,
  rowSelection,
  setRowSelection,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: setPagination,
    manualPagination: true,
    pageCount: Math.ceil(count / pagination.pageSize),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      pagination,
      sorting,
      rowSelection,
    },
  });

  const handlePageChange = (page: number) => {
    setPagination((prev: any) => ({
      ...prev,
      pageIndex: page - 1,
    }));
  };

  return (
    <>
      <div className="rounded-md border overflow-auto relative flex-1 min-h-0">
        <Table className="w-full">
          <TableHeader className="bg-[#F3E7FF] h-[60px] px-2 text-[#131313] text-[14px]">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      style={{
                        minWidth: header.column.columnDef.size,
                        maxWidth: header.column.columnDef.size,
                      }}
                      key={header.id}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell
                    colSpan={columns.length}
                    className="h-8 text-center"
                  >
                    <Skeleton className="h-8 bg-gray-200" />
                  </TableCell>
                </TableRow>
              ))
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row, i) => {
                const isEven = i % 2 === 0;
                return (
                  <TableRow
                    key={row.id}
                    className={`h-[40px] text-ellipsis font-supreme text-[12px] tracking-[0.4px] ${!isEven ? "bg-[#F8FAFC]" : ""
                      }`}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        style={{
                          minWidth: cell.column.columnDef.size,
                          maxWidth: cell.column.columnDef.size,
                        }}
                        className="text-nowrap overflow-hidden text-ellipsis"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center">
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <Pagination
          count={count}
          currentPage={pagination.pageIndex + 1}
          totalPages={Math.ceil(count / pagination.pageSize)}
          onPageChange={handlePageChange}
        />

        <div className="flex items-center gap-2 font-supreme text-[12px] text-[#131313]">
          Show
          <Select
            onValueChange={(value) =>
              setPagination((prev: any) => ({
                ...prev,
                pageSize: parseInt(value, 10),
                pageIndex: 0,
              }))
            }
            value={String(pagination.pageSize)}
          >
            <SelectTrigger className="w-[50px] h-6 text-[12px] p-2">
              <SelectValue placeholder="Select rows" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {[5, 10, 20, 50].map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          row(s)
        </div>
      </div>
    </>
  );
}