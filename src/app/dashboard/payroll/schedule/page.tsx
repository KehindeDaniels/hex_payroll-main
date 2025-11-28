"use client";
import BasicCard from "@/components/cards/BasicCard";
import SchedulePayrollTable from "@/components/pageSection/SchedulePayrollTable";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutationRequest } from "@/hooks/useMutateData";
import { formPayrollData } from "@/schema/payroll.schema";
import { useGetAllEmployees } from "@/services/queries";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formatAmount, formatCurrency } from "@/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import { useQueryClient } from "@tanstack/react-query";
import { format, formatISO, setHours, setMinutes, startOfToday } from "date-fns";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { BsPeople } from "react-icons/bs";
import { CiMoneyBill } from "react-icons/ci";
import { FaArrowLeftLong } from "react-icons/fa6";
import { toast } from "sonner";
import { z } from "zod";

type Props = {};
const Page = (props: Props) => {
  const [open, setOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const queryClient = useQueryClient()
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const { data, isFetching } = useGetAllEmployees({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
  });


  const employees = data?.data.results || []


  const form = useForm<z.infer<typeof formPayrollData>>({
    resolver: zodResolver(formPayrollData),
    defaultValues: {
      name: "",
      date: undefined,
      time: undefined,
    },
  });

  const scheduleMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.SCHEDULE_PAYROLL}`,
    onSuccess: async (response) => {
      setOpen(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.PAYMENTS], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL_EMPLOYEES], refetchType: "all" }),
      ]);
      toast.success("Payroll scheduled successfully", {
        description: "Redirecting to payroll page...",
      })
      router.push(`${AppRoutes.PAYROLLS}`)
    },
  });


  function onSubmit(values: z.infer<typeof formPayrollData>) {
    const date = values.date
    const time = values.time
    if (!time || !time.includes(":")) {
      console.error("Invalid time format");
      return;
    }
    const [hours, minutes] = time.split(":").map(Number);
    const updatedDate = setMinutes(setHours(date, hours), minutes);
    console.log(
      values.name,
      updatedDate,
      selectedIds,

      'formdata'
    )
    scheduleMutation.mutate({
      title: values.name,
      scheduled_at: formatISO(updatedDate),
      excludedEmployeeIds: selectedIds,
    })
  }

  return (
    <div className="pb-12 flex flex-col gap-2 justify-center items-center">
      <div className="w-full flex justify-between items-center">
        <div className="w-full flex justify-start items-center gap-8 text-3xl mt-5">
          <FaArrowLeftLong className="cursor-pointer" onClick={() => router.back()} />
        </div>
      </div>
      <div className="flex flex-col justify-center items-start w-full mt-6">
        <div className="flex gap-4 justify-start items-center w-full max-w-[50rem]">
          <BasicCard
            title={"Wallet Balance"}
            value={formatCurrency(formatAmount(data?.data.walletBalance ?? 0), "NGN")}
            icon={<CiMoneyBill />}
          />
          <BasicCard
            title={"Payroll Amount"}
            value={formatCurrency(formatAmount(data?.data.totalEmployeeSalary ?? 0), "NGN")}
            icon={<CiMoneyBill />}
          />
          <BasicCard
            title={"Total Employee"}
            value={data?.data.totalResults ?? 0}
            icon={<BsPeople />}
          />
        </div>
      </div>
      <div className="py-8 gap-6 flex flex-col justify-center items-center w-full">
        <div className="w-full justify-start items-center">
          <h4 className="text-3xl font-semibold">Basic Details</h4>
        </div>
        <Form {...form}>
          <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="px-5 py-3 md:px-0 md:py-0 flex flex-col gap-12 w-full">
            {isFetching ?
              <div className="grid md:grid-cols-2 gap-[30px] h-fit w-full">
                {[1, 2, 3].map((item, i) => <Skeleton key={i} className='w-full h-[50px]' />)}
              </div>
              :
              <div className="grid md:grid-cols-2 gap-[30px] h-fit w-full">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="w-full h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          className="h-[50px] w-full"
                          placeholder="Enter payroll name"
                          {...field}
                          value={field.value}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="w-full h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Date to be processed
                      </FormLabel>
                      <FormControl>
                        <DatePicker
                          orientation="landscape"
                          className="px-4 py-6 h-[50px] w-full font-supreme"
                          value={field.value ? new Date(field.value) : null}
                          minDate={startOfToday()} // Prevents selecting past dates
                          sx={{
                            "& .MuiInputBase-root": {
                              height: 50,
                              fontFamily: "Supreme",
                              border: "1px solid #E5E5E5",
                              "&:focus": {
                                // borderColor: edit_state ? "purple" : "#E5E5E5",
                              },
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "transparent",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: 14,
                              color: "#1B1C1E",
                            },
                          }}
                          slotProps={{
                            layout: {
                              sx: {
                                color: "#1B1C1E",
                                borderRadius: "8px",
                                fontFamily: "Supreme",
                              },
                            },
                          }}
                          onChange={(date) => field.onChange(date)}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem className="w-full h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Time{" "}
                      </FormLabel>
                      <FormControl>
                        <TimePicker
                          className="px-4 py-6 h-[50px] w-full"
                          value={
                            field.value
                              ? new Date(`1970-01-01T${field.value}:00`)
                              : null
                          }
                          onChange={(date) =>
                            field.onChange(
                              date
                                ? format(date, "HH:mm")
                                : ""
                            )
                          }
                          sx={{
                            "& .MuiInputBase-root": {
                              height: 50,
                              fontFamily: "Supreme",
                              border: "1px solid #E5E5E5",
                              "&:focus": {
                                // borderColor: edit_state ? "purple" : "#E5E5E5",
                              },
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "transparent",
                            },
                            "& .MuiInputBase-input": {
                              fontSize: 14,
                              color: "#1B1C1E",
                            },
                          }}
                          slotProps={{
                            layout: {
                              sx: {
                                color: "#1B1C1E",
                                borderRadius: "8px",
                                fontFamily: "Supreme",
                              },
                            },
                          }}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500 " />
                    </FormItem>
                  )}
                />
              </div>
            }

            <div className="mt-4 w-full">
              <SchedulePayrollTable
                paginate={paginate}
                setPaginate={setPaginate}
                data={employees}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                onSubmit={onSubmit}
              />

            </div>
          </form>
        </Form>
      </div>

    </div>
  );
};

export default Page;
