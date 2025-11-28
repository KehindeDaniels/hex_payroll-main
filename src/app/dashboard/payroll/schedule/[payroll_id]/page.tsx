"use client";
import BasicCard from "@/components/cards/BasicCard";
import ScheduleModal from "@/components/modals/ScheduleModal";
import SchedulePayrollSection from "@/components/pageSection/SchedulePayrollSection";
import { Button } from "@/components/ui/button";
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
import { toast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { formPayrollData } from "@/schema/payroll.schema";
import { useGetPayrollEmployees } from "@/services/queries";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formatCurrency } from "@/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import { useQueryClient } from "@tanstack/react-query";
import { format, formatISO, setHours, setMinutes, startOfToday } from "date-fns";
import { useParams, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { BsPeople } from "react-icons/bs";
import { CiMoneyBill } from "react-icons/ci";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { z } from "zod";
import { formatAmount } from "../../../../../utils/helpers";

type Props = {};
const Page = (props: Props) => {
  const [open, setOpen] = useState(false)
  const [paginate, setPaginate] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const queryClient = useQueryClient()
  const router = useRouter();
  const { payroll_id } = useParams();
  const formRef = useRef<HTMLFormElement>(null);

  const { data, isFetching } = useGetPayrollEmployees({
    page: paginate.pageIndex + 1,
    limit: paginate.pageSize,
    payroll_id: payroll_id as string,
  });

  const payroll = data?.data
  // const scheduled_at = payroll?.paymentInformation.scheduled_at

  const employees = data?.data.results || []
  console.log("data", payroll,);


  const form = useForm<z.infer<typeof formPayrollData>>({
    resolver: zodResolver(formPayrollData),
    defaultValues: {
      name: payroll?.title,
      date: payroll?.date,
      time: payroll?.time,
    },
  });

  const editFields = payroll?.status !== "COMPLETED" && payroll?.status !== "PROCESSING"

  const scheduleMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.PAYROLLS}/${payroll_id}/schedule`,
    method: "put",
    onSuccess: async (response) => {
      setOpen(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.PAYMENTS], refetchType: "all" }),
        queryClient.invalidateQueries({ queryKey: [QueryKeys.GET_PAYROLL_EMPLOYEES], refetchType: "all" }),
      ]);
      toast({
        variant: "success",
        title: "Payroll updated!",
      })
      router.push(`${AppRoutes.PAYROLLS}`)
    },
  });


  function onSubmit(values: z.infer<typeof formPayrollData>) {
    const date = values.date
    const time = values.time
    const [hours, minutes] = time.split(":").map(Number);
    // Set the hours and minutes of the date
    const updatedDate = setMinutes(setHours(date, hours), minutes);

    // if (wallet_balance < payroll_amount) {
    //   return toast({
    //     variant: "destructive",
    //     title: "Error",
    //     description: "Insufficient funds in company's wallet"
    //   })
    // }
    scheduleMutation.mutate({
      title: values.name,
      scheduled_at: formatISO(updatedDate)
    })
  }

  return (
    <div className="pb-12 flex flex-col gap-2 justify-center items-center">
      <div className="w-full flex justify-between items-center">
        <div className="w-full flex justify-start items-center gap-8 text-3xl mt-5">
          <FaArrowLeftLong className="cursor-pointer" onClick={() => router.back()} />
          <p className="capitalize">{payroll?.title}</p>
        </div>
      </div>
      <div className="flex flex-col justify-center items-start w-full mt-6">
        <div className="flex gap-4 justify-start items-center w-full max-w-[50rem]">
          <BasicCard
            title={"Wallet Balance"}
            value={formatCurrency(formatAmount(payroll?.walletBalance ?? 0), "NGN")}
            icon={<CiMoneyBill />}
          />
          <BasicCard
            title={"Payroll Amount"}
            value={formatCurrency(formatAmount(payroll?.payrollAmount ?? 0), "NGN")}
            icon={<CiMoneyBill />}
          />
          <BasicCard
            title={"Employee"}
            value={payroll?.totalEmployeePayrolls ?? 0}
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
                          readOnly={!editFields}
                          type="text"
                          className="h-[50px] w-full"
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
                          readOnly={!editFields}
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
                          // disabled={!edit_state}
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
                          readOnly={!editFields}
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
              <SchedulePayrollSection
                payrollId={payroll_id as string}
                paginate={paginate}
                setPaginate={setPaginate}
                data={employees}
              />
              {payroll && payroll.status !== "COMPLETED" && payroll.status !== "PROCESSING" ? (
                <div className="mt-14 flex justify-center w-full">
                  <Button
                    onClick={() => setOpen(true)}
                    type="button"
                    className="flex gap-4 items-center justify-center w-[280px] h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition duration-300"
                  >
                    <IoIosCheckmarkCircleOutline fontSize={24} />
                    <span>{payroll.status === "FAILED" ? "Schedule & Retry" : "Schedule & Approve"}</span>
                  </Button>
                  <ScheduleModal
                    isPending={scheduleMutation.isPending}
                    open={open}
                    setOpen={setOpen}
                    formRef={formRef}
                  />
                </div>
              ) : null}

            </div>
          </form>
        </Form>
      </div>

    </div>
  );
};

export default Page;
