"use client";
import { EmployeeResponse } from "@/app/types";
import TableColumnSVG from "@/components/svg/TableColumn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import {
  ArrowUpDown,
  Dot
} from "lucide-react";
import Link from "next/link";

export const employeeColumns: ColumnDef<EmployeeResponse>[] = [
  // {
  //     id: "select",
  //     header: ({ table }) => (
  //         <Checkbox
  //             className="shadow-none"
  //             checked={
  //                 table.getIsAllPageRowsSelected() ||
  //                 (table.getIsSomePageRowsSelected() && "indeterminate")
  //             }
  //             onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
  //             aria-label="Select all"
  //         />
  //     ),
  //     cell: ({ row }) => (
  //         <Checkbox
  //             className="shadow-none"
  //             checked={row.getIsSelected()}
  //             onCheckedChange={(value) => row.toggleSelected(!!value)}
  //             aria-label="Select row"
  //         />
  //     ),
  //     size: 40,
  //     enableSorting: false,
  //     enableHiding: false,
  // },
  {
    accessorKey: "employee",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Employee
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    cell: ({ row }) => {
      const { first_name, last_name, employee_photo, id } = row.original;

      // const randomImage = imageUrls[Math.floor(Math.random() * imageUrls.length)];
      return (
        <div className="flex items-center gap-2">
          <Avatar className="size-6">
            <AvatarImage
              src={employee_photo}
              fetchPriority="high"
              alt={`${first_name} ${last_name}`}
            />
            <AvatarFallback className="border">
              {first_name?.charAt(0).toUpperCase()}
              {last_name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>{" "}
          <p className="w-full h-full line-clamp-2 text-wrap capitalize">{`${first_name} ${last_name}`}</p>
          {/* <Link
            className="w-full h-full hover:underline cursor-pointer line-clamp-2 text-wrap capitalize"
            href={`${AppRoutes.EMPLOYEES}/${id}`}
          >{`${first_name} ${last_name}`}</Link> */}
        </div>
      );
    },
    size: 165,
  },
  {
    accessorKey: "designation",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1] capitalize items-center "
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Designation
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    cell: ({ row }) => {
      const role = row.original;
      return (
        <div className="capitalize  text-nowrap text-ellipsis whitespace-nowrap overflow-hidden">
          {role.designation}
        </div>
      );
    },
    size: 128,
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    cell: ({ row }) => {
      const status = row.getValue<string>("status");

      const statusStyles: Record<
        string,
        { bgColor: string; textColor: string; dotColor: string }
      > = {
        INACTIVE: {
          bgColor: "#FEF3C7",
          textColor: "#F59E0B",
          dotColor: "#F59E0B",
        },
        ACTIVE: {
          bgColor: "#D1FAE5",
          textColor: "#10B981",
          dotColor: "#10B981",
        },
        INCOMPLETE_PROFILE: { bgColor: "#f38f71", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
      };

      const style = statusStyles[status];

      if (!style) return null;

      return (
        <div
          className={`capitalize flex items-center rounded-full w-fit px-2 py-[2px]`}
          style={{ backgroundColor: style.bgColor, color: style.textColor }}
        >
          <Dot
            className="size-[6px] mr-[7px] rounded-full"
            style={{ backgroundColor: style.dotColor }}
          />
          {status === "INCOMPLETE_PROFILE" ? "Incomplete" : status.toLowerCase()}
        </div>
      );
    },
    size: 151,
  },
  {
    accessorKey: "date_joined",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Starting Date
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    cell: ({ row }) => {
      const date = row.original;
      return date?.date_joined ? format(date.date_joined, "PPP") : "";
    },
    size: 151,
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    size: 192,
  },
  {
    accessorKey: "department",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1]"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Department
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    cell: ({ row }) => {
      const dept = row.original;
      return (
        <div className="capitalize text-nowrap text-ellipsis whitespace-nowrap overflow-hidden">
          {dept?.department?.name}
        </div>
      );
    },
    size: 146,
  },
  {
    accessorKey: "phone_number",
    header: ({ column }) => {
      return (
        <button
          className="text-sm text-[#131313] flex gap-2 tracking-[0.1] items-center "
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Mobile Number
          <ArrowUpDown className="size-3" />
        </button>
      );
    },
    size: 158,
  },

  {
    id: "actions",
    header: ({ column }) => {
      return (
        <div className="flex justify-center items-center">
          <TableColumnSVG />
        </div>
      );
    },
    cell: ({ row }) => {
      const { id } = row.original;
      const { status } = row.original;

      return (
        // <DropdownMenu>
        //   <DropdownMenuTrigger asChild>
        //     <Button variant="ghost" className="h-8 w-full p-0 ">
        //       <MoreVertical className="h-4 w-4" />
        //     </Button>
        //   </DropdownMenuTrigger>
        //   <DropdownMenuContent
        //     align="end"
        //     className="bg-white flex flex-col gap-2"
        //   >
        //     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
        //       <Link
        //         className="w-full h-full"
        //         href={`${AppRoutes.EMPLOYEES}/${employee.id}`}
        //       >
        //         View
        //       </Link>
        //     </DropdownMenuItem>
        //     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
        //       <Link
        //         className="w-full h-full"
        //         href={`${AppRoutes.EMPLOYEES}/${employee.id}`}
        //       >
        //         Edit
        //       </Link>
        //     </DropdownMenuItem>
        //   </DropdownMenuContent>
        // </DropdownMenu>
        <div className="flex items-center justify-center">
          {/* <Link className="" href={status === "INCOMPLETE_PROFILE" ? `${AppRoutes.INCOMPLETE_PROFILES}` : `${AppRoutes.EMPLOYEES}/${id}`}> */}
          <Link className="" href={`${AppRoutes.EMPLOYEES}/${id}`}>
            <div className="bg-[#e8e8e8] rounded-[4px] flex items-center justify-center cursor-pointer h-[24px] w-[57px] p-[5px] text-[10px] font-[500] font-supreme">
              View
            </div>
          </Link>
        </div>
      );
    },
    size: 100,
  },
];