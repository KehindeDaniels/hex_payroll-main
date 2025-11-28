import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from '@/components/ui/checkbox';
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { formSchemaWorkData } from "@/schema/add-employee.schema";
import { useDepartments, useValidateId } from '@/services/queries';
import { useGlobalStore } from "@/stores/global-store";
import { generateId } from "@/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "@mui/x-date-pickers";
import { CalendarIcon } from "@radix-ui/react-icons";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@radix-ui/react-popover";
import { format } from "date-fns";
import { AlertCircle, ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { GradientButton } from '../../_atoms/GradientButton';
import { toast } from "sonner";
import { useEffect } from "react";
type TabTwoProps = {
    setTab: (tab: number) => void;
    tab: number;
};

const WorkDataForm = ({ setTab, tab }: TabTwoProps) => {
    const [generate, setGenerate] = useState(false)

    const updateState = useGlobalStore((state) => state.updateState);
    const addEmployeeState = useGlobalStore((state) => state.addEmployeeState);
    const {
        employee_id, designation, payroll_active, work_mode, department, payment_amount, payment_type, probation_status, probation_length, probation_salary, date_joined, manager
    } = addEmployeeState

    const form = useForm<z.infer<typeof formSchemaWorkData>, any>({
        resolver: zodResolver(formSchemaWorkData),
        defaultValues: {
            employee_id,
            date_joined,
            department,
            manager,
            work_mode,
            designation,
            payroll_active,
            probation_status,
            payment_amount,
            payment_type,
            probation_length,
            probation_salary,
        },
    });

    const { data } = useDepartments()
    // 
    //get all departments in the organization
    const departments = data?.data?.results ?? [];

    // Map over departments to get the names of the departments
    const departmentOptions = departments.map((dept: any) => dept.name);

    const currentDepartment = useWatch({ control: form.control, name: "department" });

    //get the manager of a particular department
    const selectedManager = departments?.find(
        (dept: any) => dept.name === currentDepartment
    )?.leader;

    const managerName = selectedManager
        ? `${selectedManager.first_name} ${selectedManager.last_name}`
        : undefined;


    const probationValue = useWatch({
        control: form.control,
        name: "probation_status",
    });

    const salary = useWatch({
        control: form.control,
        name: "payment_amount",
    });
    const employeeId = useWatch({
        control: form.control,
        name: "employee_id",
    });

    const [debouncedEmployeeId, setDebouncedEmployeeId] = useState(employeeId);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedEmployeeId(employeeId);
        }, 1000);

        return () => {
            clearTimeout(handler);
        };
    }, [employeeId]);

    const { data: isExists } = useValidateId(debouncedEmployeeId);

    type InputFieldNames = "employee_id" | "date_joined" | "department" | "manager" | "work_mode" | "designation"

    const inputs: { name: InputFieldNames; label: string, placeholder: string, type?: string, values?: any[] }[] = [
        // {
        //     name: "employee_id",
        //     label: "Employee ID",
        //     placeholder: "********"
        // },
        {
            name: "date_joined",
            label: "Starting Date",
            type: "date",
            placeholder: "Pick a date"

        },
        {
            name: "department",
            label: "Department",
            placeholder: "Choose Department",
            type: 'select',
            values: departmentOptions && departmentOptions,
        },
        {
            name: "manager",
            label: "Manager",
            placeholder: "Choose Manager",
            type: 'select',
            values: [managerName && managerName]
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
            placeholder: "Product Manager"
        },

    ];

    const handleCheckboxChange = (isChecked: boolean) => {
        setGenerate(isChecked);
    };


    function onSubmit(values: z.infer<typeof formSchemaWorkData>) {
        if (isExists.data) {
            toast.error("An employee with this employee id already exists, generate a new id")
            return
        }
        updateState("addEmployeeState", {
            employee_id: values.employee_id,
            date_joined: values.date_joined,
            department: values.department,
            department_id: departments.find(
                (dept: any) => dept.name === values.department
            )?.id,
            manager: values.manager,
            work_mode: values.work_mode,
            designation: values.designation,
            payroll_active,
            probation_status: probationValue,
            payment_amount: values.payment_amount,
            payment_type: values.payment_type,
            probation_length: values.probation_length,
            probation_salary: values.probation_salary,
        });
        setTab(tab + 1);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col w-full xl:w-fit '>
                <div className='flex flex-col lg:w-fit lg:grid lg:grid-cols-2 gap-[35px] h-fit w-full'>
                    <FormField
                        control={form.control}
                        name="employee_id"
                        render={({ field }) => (
                            <FormItem className="w-full lg:w-[400px] h-fit">
                                <FormLabel className="font-semibold text-sm text-[#1B1C1E]">Employee ID</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
                                        placeholder="********"
                                        {...field}
                                        value={field.value}
                                        onChange={(e) => {
                                            field.onChange(e);
                                            if (generate) {
                                                setGenerate(false);
                                            }
                                        }}
                                    />
                                </FormControl>
                                <div className='flex items-center gap-2'>
                                    <Checkbox
                                        checked={generate}
                                        onCheckedChange={(checked) => {
                                            handleCheckboxChange(!!checked);
                                            if (!checked) {
                                                form.setValue('employee_id', '');
                                            } else {
                                                const code = generateId();
                                                form.setValue('employee_id', code, { shouldValidate: true });
                                            }
                                        }}
                                        id="auto-generate"
                                        className="border border-black rounded-sm"
                                    />
                                    <label
                                        htmlFor="auto-generate"
                                        className="text-sm hover:underline leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                    >
                                        Auto generate
                                    </label>
                                </div>

                                <FormMessage className="text-red-500" />
                                {employeeId && isExists === false && <span className='text-red-500 text-xs'>this employee id already exists, add or generate a unique id</span>}
                            </FormItem>
                        )}
                    />

                    {inputs.map((input, i) => (
                        !input.type ? (
                            <FormField
                                key={i}
                                control={form.control}
                                name={input.name}
                                render={({ field }) => (
                                    <FormItem className='w-full lg:w-[400px] h-fit'>
                                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>{input.label}</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
                                                placeholder={input.placeholder}
                                                {...field}
                                                value={typeof field.value === 'string' ? field.value : ""}
                                            />
                                        </FormControl>
                                        <FormMessage className='text-red-500' />
                                    </FormItem>
                                )}
                            />) : input.type == "date" ? (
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
                                                            borderColor: 'purple',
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
                                    name={input.name}
                                    render={({ field }) => (
                                        <FormItem className="lg:w-[400px] w-full h-fit">
                                            <FormLabel>{input.label}</FormLabel>
                                            <Select
                                                onValueChange={(value) => {
                                                    field.onChange(value);
                                                }}
                                                defaultValue={typeof field.value === 'string' ? field.value : ""}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]">
                                                        <SelectValue
                                                            defaultValue={typeof field.value === 'string' ? field.value : ""}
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
                                                    {(input.name === "manager" && !selectedManager) &&
                                                        <div className='w-full flex justify-center items-center text-sm'>No managers assigned to this department</div>
                                                    }
                                                </SelectContent>
                                            </Select>
                                            <FormMessage className="text-xs text-red-500" />
                                        </FormItem>
                                    )}
                                />
                            ) : null
                    )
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


                    <div className='flex flex-col lg:w-fit lg:grid lg:grid-cols-2 gap-[35px] h-fit w-full'>
                        <FormField
                            control={form.control}
                            name='payment_type'
                            render={({ field }) => (
                                <FormItem className="lg:w-[400px] w-full h-fit">
                                    <FormLabel>Payment Type</FormLabel>
                                    <Select
                                        onValueChange={(value) => {
                                            field.onChange(value)
                                        }}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]">
                                                <SelectValue
                                                    placeholder={"Please select payment type"}
                                                />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="bg-white">
                                            <SelectItem className="hover:bg-gray-200" value="MONTHLY">MONTHLY</SelectItem>
                                            {/* <SelectItem value="HOURLY">HOURLY</SelectItem> */}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage className="text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='payment_amount'
                            render={({ field }) => (
                                <FormItem className='w-full lg:w-[400px] h-fit'>
                                    <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Amount</FormLabel>
                                    <FormControl>
                                        <div className="relative w-full">
                                            <span className="absolute left-3 top-[26px] -translate-y-1/2 z-10 text-sm">
                                                ₦
                                            </span>
                                            <Input
                                                type="text"
                                                className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] pl-6"
                                                {...field}
                                                value={field.value}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage className='text-red-500' />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='probation_status'
                            render={({ field }) => (
                                <FormItem className='w-full lg:w-[400px] h-fit'>
                                    <FormLabel>Is Employee on Probabtion</FormLabel>
                                    <Select
                                        onValueChange={(value) => {
                                            field.onChange(value)
                                            if (value === "INACTIVE") {
                                                form.setValue("probation_length", undefined);
                                                form.setValue("probation_salary", undefined)
                                            }
                                        }}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger className='bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]'>
                                                <SelectValue
                                                    placeholder={'Please select'}
                                                />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent
                                            className='bg-white '>
                                            <SelectItem className="hover:bg-gray-200" value="ACTIVE">YES</SelectItem>
                                            <SelectItem className="hover:bg-gray-200" value="INACTIVE">NO</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage className='text-xs text-red-500' />
                                </FormItem>
                            )}
                        />
                    </div>
                </section>


                {/* OPTIONAL PROBABTION FIELDS*/}

                {probationValue === "ACTIVE" ? (

                    <section className='mt-4 p-6 bg-[#F6F6F6] rounded-[10px]'>
                        <div className=' flex flex-col xl:w-fit lg:flex-row lg:flex-wrap gap-[35px] h-fit w-full '>
                            <FormField
                                control={form.control}
                                name="probation_length"
                                render={({ field }) => (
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
                                        {/* <FormMessage className="text-red-500" /> */}
                                    </FormItem>
                                )}
                            />


                            <FormField
                                control={form.control}
                                name="probation_salary"
                                render={({ field }) => (
                                    <FormItem className="w-full lg:w-[388px] h-fit">
                                        <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                                            Salary During Probation
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                className="focus:border-purple-600 h-[50px] w-full xl:w-[400px]"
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

                <div className="mt-[34px] mb-[39px] flex sm:flex-row justify-between w-full">
                    <button
                        onClick={() => setTab(tab - 1)}
                        type="submit"
                        className="border w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center rounded-[5px] text-sm"
                    >
                        <ArrowLeftIcon className="size-4" />
                        Previous
                    </button>
                    <GradientButton
                        type="submit"
                        className="w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center"
                    >
                        Next
                        <ArrowRightIcon className="size-4" />
                    </GradientButton>
                </div>
            </form>
        </Form>
    );
};

export default WorkDataForm;
