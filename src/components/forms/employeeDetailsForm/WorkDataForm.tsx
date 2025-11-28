"use client";
import ConfirmationModal from "@/components/modals/ConfirmationModal";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { cn } from "@/lib/utils";
import { formSchemaAddEmployeeTwo } from "@/schema/add-employee.schema";
import { useDepartments } from "@/services/queries";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { appendField } from "@/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "@mui/x-date-pickers";
import { CalendarIcon } from "@radix-ui/react-icons";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { AlertCircle, PencilLine } from "lucide-react";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { z } from "zod";
import Heading from "../../_atoms/Heading";
import { Button } from "../../ui/button";



const WorkDataForm = ({ employee }: { employee: any }) => {
  const [open, setOpen] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const queryClient = useQueryClient()
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast()
  const {
    id, employee_id, designation, status, department_id, payroll_active, work_mode, department, paymentInfo: { salary_amount }, payment_schedule, probation_status, probation_starts_at, probation_ends_at, probation_salary, date_joined,
  } = employee

  const manager = department?.leader?.first_name && department?.leader?.last_name ? department?.leader?.first_name + " " + department?.leader?.last_name : undefined

  const form = useForm<z.infer<typeof formSchemaAddEmployeeTwo>>({
    resolver: zodResolver(formSchemaAddEmployeeTwo),
    defaultValues: {
      employee_id,
      date_joined,
      status,
      // leave_salary,
      // leave_ends_at,
      department: department?.name,
      manager: manager,
      work_mode,
      designation,
      payroll_active,
      probation_status,
      payment_amount: salary_amount,
      payment_type: payment_schedule,
      probation_length: {
        from: probation_starts_at,
        to: probation_ends_at,
      },
      probation_salary,
    },
  });
  const buttonValidation = isEditable && form.formState.isDirty

  const { data } = useDepartments()

  //get all departments in the organization
  const departments = data?.data?.results ?? [];
  // Map over departments to get the names of the departments
  const departmentOptions = departments.map((dept: any) => dept.name);

  const staff_status = useWatch({ control: form.control, name: "status" });
  const currentDepartment = useWatch({ control: form.control, name: "department" });
  const currentManager = useWatch({ control: form.control, name: "manager" });
  const probationValue = useWatch({ control: form.control, name: "probation_status" });
  const salary = useWatch({ control: form.control, name: "payment_amount" });

  //get the manager of a particular department
  const selectedManager = departments.find((dept: any) => dept.name === currentDepartment)?.leader;
  const selectedDept_id = departments.find((dept: any) => dept.name === currentDepartment)?.id;
  const selected = departments.find((dept: any) => dept.name === currentDepartment);

  const managerName = selectedManager
    ? `${selectedManager.first_name} ${selectedManager.last_name}`
    : null;


  type InputFieldNames =
    | "employee_id"
    | "date_joined"
    | "department"
    | "manager"
    | "work_mode"
    | "designation";

  const inputs: {
    name: InputFieldNames;
    label: string;
    placeholder: string;
    type?: string;
    values?: any[];
  }[] = [
      {
        name: "employee_id",
        label: "Employee ID",
        placeholder: "********",
      },
      {
        name: "date_joined",
        label: "Starting Date",
        type: "date",
        placeholder: "Pick a date",
      },
      {
        name: "department",
        label: "Department",
        placeholder: "Choose department",
        type: "select",
        values: isEditable ? departmentOptions : [currentDepartment],
      },
      {
        name: "manager",
        label: "Manager",
        placeholder: "Choose Manager",
        type: "select",
        values: isEditable ? [managerName] : [currentManager],
      },
      {
        name: "work_mode",
        label: "Work Mode",
        placeholder: "Choose Work Mode",
        type: 'select',
        values: ["REMOTE", "HYBRID", "ONSITE"],
      },
      {
        name: "designation",
        label: "Role",
        placeholder: "Product Manager",
      },
    ];

  const editMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.EMPLOYEES}/${id}`,
    method: "put",
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.EMPLOYEE],
        refetchType: "all",
      })
      toast({
        variant: "success",
        title: "employee updated!",
      })
      setOpen(false)
    },
  });


  function onSubmit(data: z.infer<typeof formSchemaAddEmployeeTwo>) {
    setIsEditable(false)
    const { dirtyFields } = form.formState;
    const formData = new FormData();

    const fieldMapping: Record<string, string> = {
      // Work Data
      employee_id: "employee_id",
      work_mode: "work_mode",
      date_joined: "date_joined",
      payroll_active: "payroll_active",
      probation_status: "probation_status",
      payment_type: "payment_type",
      manager: "manager",
      department: "department",
      payment_amount: "salary_amount",
      probation_salary: "probation_salary",
      probation_starts_at: "probation_starts_at",
      probation_ends_at: "probation_ends_at",
    };


    appendField(formData, "id", id);

    // Iterate over dirty fields
    Object.keys(dirtyFields).forEach((field) => {
      const fieldName = fieldMapping[field] || field;

      // Assert the type of the field key
      const value = data[field as keyof typeof data];

      if (field === "department" && value) {
        appendField(formData, "department_id", selectedDept_id);
        // appendField(formData, "manager", form.getValues("manager"));
      }

      if (field === "probation_length" && value) {
        const probationValue = value as { from?: Date; to?: Date };
        if (probationValue.from) appendField(formData, "probation_starts_at", probationValue.from);
        if (probationValue.to) appendField(formData, "probation_ends_at", probationValue.to);
      } else if (value !== undefined) {
        appendField(formData, fieldName, value);
      }
    });

    editMutation.mutate(formData);

    form.reset(data);
  }

  const handleEditClick = () => {
    if (isEditable && !form.formState.isDirty) {
      setIsEditable(false);
      return
    }

    if (isEditable && form.formState.isDirty) {
      setOpen(true);
      return
    }

    setIsEditable((prev) => !prev);
  };

  const handleReset = () => {
    form.reset({
      employee_id,
      date_joined,
      department: department?.name,
      manager: manager,
      work_mode,
      designation,
      payroll_active,
      probation_status,
      payment_amount: salary_amount,
      payment_type: payment_schedule,
      probation_length: {
        from: probation_starts_at,
        to: probation_ends_at,
      },
      probation_salary,
    });
    setIsEditable(false);
    setOpen(false)
  }

  return (
    <div className="overflow-auto  flex flex-col w-full gap-6 shadow-md px-6 py-[30px] pb-[71px] h-full">
      <div className="flex items-center justify-between max-w-[836px]">
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-lg font-semibold"
        >
          Work Data
        </Heading>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleEditClick}
            className={`flex gap-2 ${buttonValidation
              ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
              : "bg-white  text-black"
              }`}
          >
            {buttonValidation ? "Save" : "Edit"}
            {buttonValidation ? (
              <IoCheckmarkCircleOutline className="size-4" />
            ) : (
              <PencilLine className="size-4" />
            )}
          </Button>
        </div>

      </div>

      <Form {...form}>
        <form
          ref={formRef}
          onSubmit={form.handleSubmit(onSubmit)}
          className="md:px-0 md:py-0 flex flex-col w-full max-w-[836px] "
        >
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="w-full lg:w-[400px] h-fit">
                <FormLabel>Staff Status</FormLabel>
                <Select
                  onValueChange={(value) => {
                    field.onChange(value);
                    if (value === "ACTIVE") {
                      form.setValue(
                        "leave_ends_at", null,
                      );
                      form.setValue("probation_salary", undefined)
                    }
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger
                      disabled={!isEditable}
                      className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]"
                    >
                      <SelectValue placeholder={"Please select"} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent
                    className='bg-white'>
                    <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                    <SelectItem value="PAID_LEAVE">PAID LEAVE</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage className="text-xs text-red-500" />
              </FormItem>
            )}
          />
          {/* Conditional Section Below */}
          {staff_status === "PAID_LEAVE" && (
            <section className="mt-4 mb-10 p-6 bg-[#F6F6F6] rounded-[10px] w-fit">
              <div className='flex flex-col lg:w-fit lg:grid lg:grid-cols-2 gap-[25px] h-fit w-full'>
                <FormField
                  control={form.control}
                  name="leave_ends_at"
                  render={({ field }) => (
                    <FormItem className="lg:w-[375px] w-full h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Leave Ends
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger
                          disabled={!isEditable}
                          className="focus:border-purple-600 text-[#1B1C1E] font-supreme py-[15px] h-fit w-full xl:w-[375px]"
                          asChild
                        >
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "focus:border-purple-600 bg-[#F6F6F6] h-[50px] py-[15px] px-5 text-left font-normal w-full xl:w-[375px]",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-full bg-white p-0"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            //@ts-expect-error cant set field value as null because of conditional expression
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            autoFocus
                          />
                        </PopoverContent>
                      </Popover>

                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="leave_salary"
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-[375px] h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Salary During Leave
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          disabled={!isEditable}
                          className="focus:border-purple-600 h-[50px] w-full xl:w-[375px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex mt-4 gap-[2px] items-center">
                <AlertCircle className="size-5 text-[#890BFF]" />
                <span className="flex items-center text-[#890BFF] font-semibold text-sm tracking-[0.1px]">
                  Note that the salary will go to {salary} once the probation period
                  ends.
                </span>
              </div>
            </section>
          )}
          <div className='flex flex-col xl:w-fit xl:grid xl:grid-cols-2 gap-[35px] h-fit w-full'>
            {inputs.map((input, i) =>
              !input.type ? (
                <FormField
                  key={i}
                  control={form.control}
                  name={input.name as any}
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-[400px] h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        {input.label}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={!isEditable}
                          readOnly={input.name === "employee_id"}
                          type="text"
                          className="focus:border-purple-600 capitalize bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
                          placeholder={input.placeholder}
                          {...field}
                          value={
                            typeof field.value === "string" ? field.value : ""
                          }
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              ) : input.type == "date" ? (
                <FormField
                  key={i}
                  control={form.control}
                  name={input.name}
                  render={({ field }) => (
                    <FormItem className='xl:w-[400px] w-full h-fit'>
                      <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>{input.label}</FormLabel>
                      <DatePicker
                        orientation="landscape"
                        className="py-[15px] w-full xl:w-[400px]"
                        disabled={!isEditable}
                        value={
                          field.value
                            ? new Date(field.value)
                            : null
                        }
                        sx={{
                          '& .MuiInputBase-root': {
                            color: '#1B1C1E',
                            borderRadius: '8px',
                            height: 50,
                            fontFamily: 'Supreme',
                            backgroundColor: '#F6F6F6',
                            borderColor: 'gray',
                            '&:focus': {
                              borderColor: '#9333ea',
                            },
                          },
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'transparent',
                          },
                          '& .MuiInputBase-input': {
                            fontSize: 14,
                            color: '#1B1C1E',
                          },
                        }}
                        onChange={(date) => field.onChange(date)}
                      />

                      <FormMessage className='text-red-500' />
                    </FormItem>
                  )}
                />

              ) : input.type === "select" ? (
                <FormField
                  key={i}
                  control={form.control}
                  name={input.name as any}
                  render={({ field }) => (
                    <FormItem className="lg:w-[400px] w-full h-fit">
                      <FormLabel>{input.label}</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                        }}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger
                            disabled={!isEditable}
                            className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px] capitalize"
                          >
                            <SelectValue
                              defaultValue={field.value}
                              placeholder={input.placeholder}
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-white">
                          {input.values?.map((value, i) => (
                            <SelectItem
                              className="uppercase hover:bg-gray-200"
                              key={i}
                              value={value}
                            >
                              {value}
                            </SelectItem>
                          ))}

                          {input.name === "department" && departmentOptions.length === 0 &&
                            <div className='w-full flex justify-center items-center text-sm'>No Departments created</div>
                          }

                          {input.name === "manager" && !selectedManager &&
                            <div className='w-full flex justify-center items-center text-sm'>No managers assigned to this department</div>
                          }
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs text-red-500" />
                    </FormItem>
                  )}
                />
              ) : null
            )}
          </div>

          {/* ----------SALARY SECTION------------ */}

          <section className="mt-[42px] w-full">
            <span
              style={{
                color:
                  "background: linear-gradient(2.7deg, #0B0527 -6.69%, #181C1E 106.68%)",
              }}
              className="text-[18px] font-semibold tracking-[0.15px]"
            >
              Salary
            </span>

            {/* ------TOGGLE----- */}
            <div className="flex my-6 gap-2">
              <FormField
                control={form.control}
                name="payroll_active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between">
                    <FormControl>
                      <Switch
                        disabled={!isEditable}
                        className={` shadow-sm bg-custom-gradient ${!field.value ? "bg-white border-gray-400" : ""
                          }`}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <span
                style={{
                  color:
                    "background: linear-gradient(2.7deg, #0B0527 -6.69%, #181C1E 106.68%)",
                }}
                className="text-[18px] font-semibold tracking-[0.15px]"
              >
                Payroll
              </span>
            </div>
            <div className="flex flex-col lg:w-fit xl:grid xl:grid-cols-2 gap-[25px] h-fit w-full">
              <FormField
                control={form.control}
                name="payment_type"
                render={({ field }) => (
                  <FormItem className="w-full lg:w-[400px] h-fit">
                    <FormLabel>Payment Type</FormLabel>
                    <Select
                      disabled={!form.getValues("payroll_active") || !isEditable}
                      onValueChange={(value) => {
                        field.onChange(value);
                      }}
                      defaultValue={
                        typeof field.value === "string" ? field.value : ""
                      }
                    >
                      <FormControl>
                        <SelectTrigger className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]">
                          <SelectValue placeholder={"Please select"} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-white">
                        <SelectItem value="MONTHLY">MONTHLY</SelectItem>
                        {/* <SelectItem value="HOURLY">HOURLY</SelectItem> */}
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="payment_amount"
                render={({ field }) => (
                  <FormItem className="w-full lg:w-[400px] h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      Amount
                    </FormLabel>
                    <FormControl>
                      <div className="relative w-full">
                        <span className="absolute left-3 top-[26px] -translate-y-1/2 z-10 text-sm">
                          ₦
                        </span>
                        <Input
                          type="text"
                          disabled={!form.getValues("payroll_active") || !isEditable}
                          className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] pl-6"
                          {...field}
                          value={field.value}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="probation_status"
                render={({ field }) => (
                  <FormItem className="w-full lg:w-[400px] h-fit">
                    <FormLabel>Is Employee on Probabtion</FormLabel>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        if (value === "INACTIVE") {
                          form.setValue("probation_length", undefined);
                          form.setValue("probation_salary", undefined)
                        }
                      }}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger
                          disabled={!isEditable}
                          className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]"
                        >
                          <SelectValue placeholder={"Please select"} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent
                        className='bg-white'>
                        <SelectItem value="ACTIVE">YES</SelectItem>
                        <SelectItem value="INACTIVE">NO</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />
            </div>
          </section>

          {/* OPTIONAL PROBABTION FIELDS*/}

          {probationValue === "ACTIVE" ? (
            <section className='mt-4 p-6 bg-[#F6F6F6] rounded-[10px] w-fit'>
              <div className='flex flex-col lg:w-fit lg:grid lg:grid-cols-2 gap-[25px] h-fit w-full'>
                <FormField
                  control={form.control}
                  name="probation_length"
                  render={({ field }: any) => (
                    <FormItem className="lg:w-[375px] w-full h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Probation Length
                      </FormLabel>
                      <div className={cn("grid gap-2")}>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              id="date"
                              variant={"outline"}
                              className={cn(
                                "w-[375px] h-[50px] justify-start text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon />
                              {field.value?.from ? (
                                field.value.to ? (
                                  <>
                                    {format(field.value.from, "LLL dd, y")} -{" "}
                                    {format(field.value.to, "LLL dd, y")}
                                  </>
                                ) : (
                                  format(field.value.from, "LLL dd, y")
                                )
                              ) : (
                                <span>Pick a date</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="border rounded-lg bg-white w-auto p-0"
                            align="start"
                          >
                            <Calendar
                              initialFocus
                              mode="range"
                              selected={field.value}
                              onSelect={(range) => {
                                field.onChange(
                                  range?.from && range?.to ? range : { from: range?.from, to: range?.to }
                                );
                              }}
                              numberOfMonths={2}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="probation_salary"
                  render={({ field }) => (
                    <FormItem className="w-full lg:w-[375px] h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Salary During Probation
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          disabled={!isEditable}
                          className="focus:border-purple-600 h-[50px] w-full xl:w-[375px]"
                          {...field}
                        // defaultValue={field.value}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex mt-4 gap-[2px] items-center">
                <AlertCircle className="size-5 text-[#890BFF]" />
                <span className="flex items-center text-[#890BFF] font-semibold text-sm tracking-[0.1px]">
                  Note that the salary will go to {salary} once probation period
                  ends.
                </span>
              </div>
            </section>
          ) : null}

          <ConfirmationModal
            open={open}
            setOpen={setOpen}
            formRef={formRef}
            handleReset={handleReset}
            isPending={editMutation.isPending}
          />
        </form>
      </Form>
      {/* </section> */}
    </div >
  );
}
export default WorkDataForm;
