import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useMutationRequest } from '@/hooks/useMutateData';
import { useGlobalStore } from '@/stores/global-store';
import { formSchemaAddEmployeeViaLink } from '@/schema/add-employee.schema';
import { useDepartments, useValidateId } from '@/services/queries';
import { ApiEndpoints } from '@/utils/enums/endpoints-enums';
import { generateId } from '@/utils/helpers';
import { zodResolver } from '@hookform/resolvers/zod';
import { DatePicker } from '@mui/x-date-pickers';
import { DialogDescription } from '@radix-ui/react-dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { AlertCircle, CalendarIcon, Copy, MenuSquareIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import Loader from '../_atoms/Loader';
import { Checkbox } from '../ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { AppRoutes } from '@/utils/enums/routes-enums';
import { useRouter } from 'next/navigation';
import NoEMployees from './NoEmployeesModal';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Switch } from '../ui/switch';
import { Calendar } from '../ui/calendar';

const AddEmployeeModal = () => {
    const [open, setOpen] = useState(false)
    const { resetState, addEmployeeState } = useGlobalStore((state) => state)
    const { date_joined, first_name, last_name, email, employee_id, manager, work_mode, designation, department, office_name, payroll_active,
        probation_status,
        payment_amount,
        payment_type,
        probation_length,
        probation_salary, } = addEmployeeState
    const [generate, setGenerate] = useState(false)
    const [link, setLink] = useState<string | null>(null)
    const [openModal, setOpenModal] = useState(false)
    const [isCopied, setIsCopied] = useState(false)
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchemaAddEmployeeViaLink>>({
        resolver: zodResolver(formSchemaAddEmployeeViaLink),
        defaultValues: {
            date_joined,
            first_name,
            last_name,
            email,
            employee_id,
            department,
            manager,
            work_mode,
            designation,
            office_name,
            payroll_active,
            probation_status,
            payment_amount,
            payment_type,
            probation_length,
            probation_salary,
        },
    })

    const { control } = form
    const workMode = useWatch({ control, name: "work_mode" });
    const employeeId = useWatch({ control, name: "employee_id" });
    const probationValue = useWatch({ control, name: "probation_status", });
    const salary = useWatch({ control, name: "payment_amount", });

    const { data: isValid, isPending } = useValidateId(employeeId)

    const { data } = useDepartments()

    //get all departments in the organization
    const departments = data?.data?.results ?? [];
    const departmentCount = data?.data?.totalDepartments ?? 0;

    // Map over departments to get the names of the departments
    const departmentOptions = departments.map((dept: any) => (dept.name));

    const currentDepartment = useWatch({ control: form.control, name: "department" });
    const currEmail = useWatch({ control: form.control, name: "email" });
    //get the manager of a particular department
    const selectedManager = departments.find(
        (dept: any) => dept.name === currentDepartment
    )?.leader;

    const managerName = selectedManager
        ? `${selectedManager.first_name} ${selectedManager.last_name}`
        : null;


    type InputFieldNames = "date_joined" | "first_name" | "last_name" | "email" | "department" | "manager" | "work_mode" | "designation" | "office_name"

    const inputs: { name: InputFieldNames; label: string, placeholder: string, type?: string, values?: any[] }[] = [
        {
            name: "date_joined",
            label: "Starting Date",
            placeholder: "Pick a date",
            type: "date"
        },
        {
            name: "first_name",
            label: "First Name",
            placeholder: "Jane"
        },
        {
            name: "last_name",
            label: "Last Name",
            placeholder: "Doe"

        },
        {
            name: "email",
            label: "Email",
            placeholder: "Jane@Doe.com",
        },
        {
            name: "department",
            label: "Department",
            placeholder: "Choose department",
            type: 'select',
            values: departmentOptions ? departmentOptions : ["Department"],
        },
        {
            name: "manager",
            label: "Manager",
            placeholder: "Choose Manager",
            type: 'select',
            values: [selectedManager && managerName]
        },
        {
            name: "designation",
            label: "Role",
            placeholder: "Product Manager"
        },
        {
            name: "work_mode",
            label: "Work Mode",
            placeholder: "Choose Work Mode",
            type: 'select',
            values: ["REMOTE", "HYBRID", "ONSITE"],
        },
        // ...(workMode === "ONSITE"
        //     ? [
        //         {
        //             name: "office_name",
        //             label: "Office Name",
        //             placeholder: "Lekki office"
        //         }
        //     ]
        //     : [])

    ];

    const handleCheckboxChange = (isChecked: boolean) => {
        setGenerate(isChecked);
    };

    const handleCopyLink = () => {
        if (link) {
            navigator.clipboard.writeText(link);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
            toast.success("Link copied to clipboard")
        }
    };

    const employeeLinkMutation = useMutationRequest({
        endpoint: ApiEndpoints.EMPLOYEE_LINK,
        onSuccess: (res) => {
            setLink(res.data.link)
            toast.success("Link generated", { description: `an email has been sent to ${currEmail}` })
        },
    });

    const handleOpen = (e: React.MouseEvent) => {
        if (departmentCount === 0) {
            e.preventDefault();
            toast.info('Create a department', { description: "A department must be created first before adding employees", })
            router.push(AppRoutes.DEPARTMENT);
            return
        }
        setOpen(true)
    }

    const handleClose = () => {
        setOpen(false)
        resetState("addEmployeeState")
    }

    // Debounced employee ID validation
    const [debouncedEmployeeId, setDebouncedEmployeeId] = useState(employeeId);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedEmployeeId(employeeId), 500);
        return () => clearTimeout(handler);
    }, [employeeId]);
    const { data: isExists } = useValidateId(debouncedEmployeeId);

    // Debounced email validation
    const formEmail = useWatch({ control: form.control, name: "email" });
    const { data: isEmailExists, refetch: refetchEmail } = useValidateId(formEmail);

    useEffect(() => {
        if (!email) return;
        const handler = setTimeout(() => refetchEmail(), 500);
        return () => clearTimeout(handler);
    }, [email]);

    function onSubmit(values: z.infer<typeof formSchemaAddEmployeeViaLink>) {

        if (isExists.data) {
            toast.error("An employee with this ID exists");
            return;
        }

        if (isEmailExists.data) {
            toast.error("An employee with this email");
            return;
        }
        const dept_id = departments.find((dept: any) => dept.name === values.department)?.id;
        employeeLinkMutation.mutate({
            department_id: dept_id,
            salary_amount: values.payment_amount,
            ...((values.probation_status === "ACTIVE" && values.probation_length)
                ? {
                    probation_starts_at: values.probation_length.from,
                    probation_ends_at: values.probation_length.to
                }
                : {}),
            ...values
        });
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <button
                type='button'
                onClick={handleOpen}
                className="gap-[3px] items-center flex font-normal text-[14px] tracking-[0.5px] px-2 py-1.5"
            >
                <span className="bg-[#E7E7E7] flex justify-center items-center size-[30px] rounded-full">
                    <MenuSquareIcon className="size-[18px]" />
                </span>
                Generate Link
            </button>
            <DialogContent
                className="z-50 overflow-auto p-2 md:px-[62px] md:py-[53px] bg-white w-full max-w-[965px] max-h-[90vh]">
                <section className="w-full h-full">
                    <DialogHeader className="flex flex-row justify-between">
                        <DialogTitle className="w-fit flex items-center">Work data</DialogTitle>
                        <VisuallyHidden>
                            <DialogDescription>employee data</DialogDescription>
                        </VisuallyHidden>
                        <button onClick={handleClose}
                            className='justify-end'>
                            <X className='size-6' />
                        </button>
                    </DialogHeader>

                    <section className="mt-6">
                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(onSubmit)}
                                className="md:px-0 md:py-0 flex flex-col w-full xl:w-fit"
                            >
                                <div className="flex flex-col lg:w-fit lg:grid lg:grid-cols-2 gap-[35px] h-fit w-full">
                                    {/* Employee ID Field */}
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
                                                {employeeId && isValid === false && <span className='text-red-500 text-xs'>this employee id already exists, add or generate a unique id</span>}
                                            </FormItem>
                                        )}
                                    />

                                    {/* Dynamic Inputs */}
                                    {inputs.map((input, i) => (
                                        !input.type ? (
                                            <FormField
                                                key={i}
                                                control={form.control}
                                                name={input.name}
                                                render={({ field }) => (
                                                    <FormItem className='w-full xl:w-[400px] h-fit'>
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
                                            />
                                        ) : input.type == "date" ? (
                                            <FormField
                                                key={i}
                                                control={form.control}
                                                name="date_joined"
                                                render={({ field }) => (
                                                    <FormItem className='xl:w-[400px] w-full h-fit'>
                                                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Starting Date</FormLabel>
                                                        <DatePicker
                                                            orientation="landscape"
                                                            className="py-[15px] w-full xl:w-[400px]"
                                                            value={field.value ? new Date(field.value) : null}
                                                            onChange={(date) => field.onChange(date)}
                                                            slotProps={{
                                                                popper: {
                                                                    disablePortal: true, // Fix focus trapping issue
                                                                },
                                                                textField: {
                                                                    InputProps: {
                                                                        sx: {
                                                                            color: '#1B1C1E',
                                                                            borderRadius: '8px',
                                                                            height: 50,
                                                                            fontFamily: 'Supreme',
                                                                            backgroundColor: '#F6F6F6',
                                                                            border: '1px solid gray',
                                                                            '&:focus': {
                                                                                borderColor: '#9333EA',
                                                                            },
                                                                        },
                                                                    },
                                                                },
                                                            }}
                                                            sx={{
                                                                '& .MuiOutlinedInput-notchedOutline': {
                                                                    borderColor: 'transparent',
                                                                },
                                                                '& .MuiInputBase-input': {
                                                                    fontSize: 14,
                                                                    color: '#1B1C1E',
                                                                },
                                                                '& .MuiPaper-root': {
                                                                    zIndex: 1300,
                                                                },
                                                            }}
                                                        />
                                                        <FormMessage className="text-red-500" />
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
                                                        >
                                                            <FormControl>
                                                                <SelectTrigger className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px] capitalize">
                                                                    <SelectValue placeholder={input.placeholder} />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent className="bg-white">
                                                                {input.values && input.values.length > 0 ? (
                                                                    input.values.map((value, i) => (
                                                                        <SelectItem className="uppercase" key={i} value={value}>
                                                                            {value}
                                                                        </SelectItem>
                                                                    ))
                                                                ) : null}
                                                                {input.name === "manager" && !selectedManager && (
                                                                    <div className="w-full px-4 py-2 text-sm text-center text-gray-500">
                                                                        No options found
                                                                    </div>
                                                                )}
                                                            </SelectContent>

                                                        </Select>
                                                        <FormMessage className="text-xs text-red-500" />
                                                    </FormItem>
                                                )}
                                            />
                                        ) : null
                                    ))}
                                </div>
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
                                        <div className=' flex flex-col lg:flex-row gap-[35px] h-fit w-full '>
                                            <FormField
                                                control={form.control}
                                                name="probation_length"
                                                render={({ field }) => (
                                                    <FormItem className="w-full h-fit">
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
                                                                            "h-[50px] justify-start text-left font-normal",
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
                                                    <FormItem className="w-full h-fit">
                                                        <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                                                            Salary During Probation
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="text"
                                                                className="focus:border-purple-600 h-[50px] w-full"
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


                                {/* Buttons Section */}
                                <div className="mt-12 w-full flex justify-center">
                                    {link ? (
                                        <div className="flex space-x-2">
                                            <div
                                                style={{
                                                    background:
                                                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #890BFF, #9B1AFD, #AB26FB, #B932FA, #C63EF8, #D24AF7, #DD55F7, #E761F6) border-box',
                                                    border: '2px solid transparent',
                                                }}
                                                className="border w-[286px] flex justify-center items-center rounded-[8px]"
                                            >
                                                <div
                                                    className="text-base font-supreme px-6 py-3 text-ellipsis text-[#111111] overflow-hidden whitespace-nowrap w-full"
                                                    title={link}
                                                >
                                                    {link}
                                                </div>
                                            </div>
                                            <button
                                                type="button"
                                                className="border font-supreme text-base w-[133px] p-3 flex justify-center items-center rounded-[8px]"
                                                onClick={handleCopyLink}
                                            >
                                                <Copy className="mr-2 size-[10px]" />
                                                {isCopied ? "Copied!" : "Copy Link"}
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            type="submit"
                                            disabled={employeeLinkMutation.isPending}
                                            className="border w-[424px] gap-1 py-3 flex active:scale-[0.9] transition-all scale-100 justify-center items-center rounded-[5px] text-sm"
                                        >
                                            {employeeLinkMutation.isPending ? <Loader /> : "Generate Link"}
                                        </button>
                                    )}

                                    <NoEMployees
                                        title="No departments"
                                        description="You have to create a department before creating an employee"
                                        open={openModal}
                                        setOpen={setOpenModal}
                                    />
                                </div>

                            </form>
                        </Form>
                    </section>
                </section>
            </DialogContent>
        </Dialog>

    )
}

export default AddEmployeeModal