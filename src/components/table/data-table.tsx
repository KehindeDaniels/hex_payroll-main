// components/table/DataTable.tsx
"use client";

import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
  flexRender,
} from "@tanstack/react-table";
import { useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pagination } from "./Pagination";
import { Skeleton } from "@/components/ui/skeleton";

export interface EmptyStateProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface DataTableProps<TData> {
  columns: ColumnDef<TData, unknown>[];
  data: TData[];
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: (updater: any) => void;
  count: number;
  isPending?: boolean;
  emptyState?: EmptyStateProps;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  count,
  isPending = false,
  pagination,
  setPagination,
  emptyState,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: setPagination,
    manualPagination: true,
    manualFiltering: true,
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
      <div className="overflow-auto relative">
        <Table className="w-full">
          <TableHeader className="bg-grey-110 h-[40px] px-2 text-grey-500 text-[14px] !hover:bg-grey-200">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{
                      minWidth: header.column.columnDef.size,
                      maxWidth: header.column.columnDef.size,
                    }}
                    className="font-[500] text-[16px]"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {isPending ? (
              Array.from({ length: 4 }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((cell, colIdx) => (
                    <TableCell
                      key={cell.id ?? colIdx}
                      className="text-nowrap h-[40px] overflow-hidden text-ellipsis"
                    >
                      <div className="w-full sk_bg h-full rounded-[4px]" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <TableRow
                    key={row.id}
                    className={`h-[40px] font-supreme text-[12px] tracking-[0.4px] ${!isEven ? "bg-[#F8FAFC]" : ""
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
                        className="overflow-hidden text-ellipsis"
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
                <TableCell
                  colSpan={columns.length}
                  className="text-center h-[240px]"
                >
                  <p className="text-[#131313] text-[14px] font-supreme mb-[16px]">
                    {emptyState?.message ?? "No data available."}
                  </p>
                  {emptyState?.actionLabel && emptyState?.onAction && (
                    <>
                      <button
                        className=" text-white text-[16px] font-supreme bg-gray-800 w-[235px] rounded-[8px] hover:opacity-80 h-[48px] px-[24px] py-[12px] active:scale-[0.9] transition-all scale-100"
                        onClick={emptyState.onAction}
                      >
                        {emptyState.actionLabel}
                      </button>
                    </>
                  )}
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
              <SelectValue placeholder="Rows" />
            </SelectTrigger>
            <SelectContent>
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
