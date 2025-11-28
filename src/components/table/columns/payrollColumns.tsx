"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { useQueryClient } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { addMinutes, format, formatISO } from "date-fns";
import { ArrowUpDown, Dot, MenuSquare, MoreVertical } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";


const PayrollActions = ({ data }: { data: any }) => {
  const status = data.status;
  const router = useRouter();
  const queryClient = useQueryClient();

  const scheduleMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.PAYROLLS}/${data?.id}/schedule`,
    method: "put",
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.PAYROLLS], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL_EMPLOYEES], refetchType: "all" }),
      ]);
      toast({
        variant: "success",
        title: "Payroll Retried!",
        description: "Payroll has been scheduled 5 mins from now.",
      });
      router.push(`${AppRoutes.PAYROLLS}`);
    },
  });

  function handleRetry() {
    const retryTime = addMinutes(new Date(), 1); // Get current time + 5 minutes
    scheduleMutation.mutate({
      title: data?.title,
      scheduled_at: formatISO(retryTime),
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="p-0 w-8 h-8">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-white">
        <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
          <Link className="w-full h-full" href={`${AppRoutes.PAYROLLS}/${data.id}`}>
            View
          </Link>
        </DropdownMenuItem>
        {(status !== "PROCESSING" && status !== "COMPLETED") && (
          <DropdownMenuItem className="w-full py-2 px-4 hover:bg-gray-200">
            {status === "FAILED" ? (
              <button
                disabled={scheduleMutation.isPending}
                onClick={handleRetry} className="w-full h-full text-black text-start">
                Retry
              </button>
            ) : (
              <Link className="w-full h-full" href={`${AppRoutes.SCHEDULE_PAYROLL}/${data.id}`}>
                Edit
              </Link>
            )}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};


export const payrollColumns: ColumnDef<any>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Payroll Title
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <span>{row.original.title}</span>
      </div>
    ),
    size: 178,
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Status
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => {
      const status = row.original.status;

      const statusStyles: Record<string, { bgColor: string; textColor: string; dotColor: string }> = {
        DRAFT: { bgColor: "#FEF3C7", textColor: "#F59E0B", dotColor: "#F59E0B" },
        FAILED: { bgColor: "#e45d5d", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
        SCHEDULED: { bgColor: "#71eef7", textColor: "#299da5", dotColor: "#299da5" },
        PROCESSING: { bgColor: "#707472", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
        COMPLETED: { bgColor: "#D1FAE5", textColor: "#10B981", dotColor: "#10B981" },
        INCOMPLETE: { bgColor: "#f38f71", textColor: "#FFFFFF", dotColor: "#FFFFFF" },
      };

      const style = statusStyles[status];

      if (!style) return null;

      return (
        <div
          className={`capitalize bg-[#e76262] flex items-center rounded-full w-fit px-2 py-[2px]`}
          style={{ backgroundColor: style.bgColor, color: style.textColor }}
        >
          <Dot
            className="size-[6px] mr-[7px] rounded-full"
            style={{ backgroundColor: style.dotColor }}
          />
          {status}
        </div>
      );
    },
    size: 197,
  },
  {
    accessorKey: "payroll_amount",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Payroll Amount
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => <span>₦{row.original.payroll_amount}</span>,
    size: 150,
  },
  {
    accessorKey: "amount_paid",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Amount Paid
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => <span>₦{row.original.total_amount_paid}</span>,
    size: 150,
  },

  {
    accessorKey: "dateInitiated",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date Initiated
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => <span>{format(row.original.created_at, "PPP")}</span>,
    size: 190,
  },
  {
    accessorKey: "dateCompleted",
    header: ({ column }) => (
      <button
        className="text-sm flex items-center gap-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date Completed
        <ArrowUpDown className="w-4 h-4" />
      </button>
    ),
    cell: ({ row }) => {
      const date = row.original.processed_at
      return (
        <span>{date === null ? '--' : format(row.original.processed_at, "PPP")}</span>
      )
    },
    size: 170,
  },
  {
    id: "actions",
    header: () => (
      <div className="flex justify-center">
        <MenuSquare className="w-4 h-4" />
      </div>
    ),
    cell: ({ row }) => <PayrollActions data={row.original} />,
    size: 50,
  },
];
