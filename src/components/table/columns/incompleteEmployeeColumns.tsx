import { EmployeeResponse } from "@/app/types";
import CopySvg from "@/components/svg/CopySvg";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import CopyToClipboard from "react-copy-to-clipboard";
import { toast } from "sonner";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const incompleteEmployeeColumns: ColumnDef<EmployeeResponse>[] = [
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
        size: 142,
    },
    {
        accessorKey: "link",
        header: ({ column }) => {
            return (
                <button className="text-sm text-[#131313] flex gap-2 tracking-[0.1]">
                    Link
                </button>
            );
        },
        cell: ({ row }) => {
            const { link } = row.original;
            return (
                <div className="flex items-center gp-2">
                    <div className="text-nowrap text-ellipsis whitespace-nowrap overflow-hidden ">
                        {link?.link}
                    </div>
                    <CopyToClipboard
                        text={link?.link ?? ""}
                        onCopy={() => toast.success("Linked copied!")}
                    >
                        <div className="cursor-pointer rounded-full bg-[#BABDC1] h-[30px] min-w-[30px] max-w-[30px] flex items-center justify-center ">
                            <CopySvg />
                        </div>
                    </CopyToClipboard>
                </div>
            );
        },
        size: 286,
    },
    // {
    //     id: "actions",
    //     header: ({ column }) => {
    //         return (
    //             <div className="flex justify-center items-center">
    //                 <TableColumnSVG />
    //             </div>
    //         );
    //     },
    //     cell: ({ row }) => {
    //         const { id } = row.original;

    //         return (
    //             // <DropdownMenu>
    //             //   <DropdownMenuTrigger asChild>
    //             //     <Button variant="ghost" className="h-8 w-full p-0 ">
    //             //       <MoreVertical className="h-4 w-4" />
    //             //     </Button>
    //             //   </DropdownMenuTrigger>
    //             //   <DropdownMenuContent
    //             //     align="end"
    //             //     className="bg-white flex flex-col gap-2"
    //             //   >
    //             //     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
    //             //       <Link
    //             //         className="w-full h-full"
    //             //         href={`${AppRoutes.EMPLOYEES}/${employee.id}`}
    //             //       >
    //             //         View
    //             //       </Link>
    //             //     </DropdownMenuItem>
    //             //     <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
    //             //       <Link
    //             //         className="w-full h-full"
    //             //         href={`${AppRoutes.EMPLOYEES}/${employee.id}`}
    //             //       >
    //             //         Edit
    //             //       </Link>
    //             //     </DropdownMenuItem>
    //             //   </DropdownMenuContent>
    //             // </DropdownMenu>
    //             <div className="flex items-center justify-center">
    //                 <Link className="" href={`${AppRoutes.EMPLOYEES}/${id}`}>
    //                     <div className="bg-[#e8e8e8] rounded-[4px] flex items-center justify-center cursor-pointer h-[24px] w-[57px] p-[5px] text-[10px] font-[500] font-supreme">
    //                         View
    //                     </div>
    //                 </Link>
    //             </div>
    //         );
    //     },
    //     size: 100,
    // },
];
