import { useMutationRequest } from '@/hooks/useMutateData'
import { formSchemaCreateDepartment } from '@/schema/create-department.schema'
import { useDepartment, useEmployees } from '@/services/queries'
import { ApiEndpoints } from '@/utils/enums/endpoints-enums'
import { QueryKeys } from '@/utils/enums/query-keys-enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, X } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { GradientButton } from '../_atoms/GradientButton'
import Loader from '../_atoms/Loader'
import { DialogClose, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form'
import { Input } from '../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

type Props = {
    option: "CREATE" | "EDIT";
    id?: string;
    setOpen: (open: boolean) => void;
    setDialogOpen: (open: boolean) => void;
}

const DepartmentModal = ({ option, id, setOpen, setDialogOpen }: Props) => {
    const queryClient = useQueryClient();
    // Initialize the form with empty default values
    const form = useForm<z.infer<typeof formSchemaCreateDepartment>>({
        resolver: zodResolver(formSchemaCreateDepartment),
        defaultValues: {
            department_name: "",
            department_lead: undefined,
        },
    });

    const { data: dept, isSuccess } = useDepartment(id as string);
    useEffect(() => {
        if (option === "EDIT" && isSuccess && dept?.data) {
            form.setValue("department_name", dept.data.name || "");
            form.setValue("department_lead", dept.data.lead_by || "");
        }
    }, [option, isSuccess, dept, form]);

    // Query for all employees in the organization
    const { data } = useEmployees();
    const employees = data?.data.results;

    // Create department mutation
    const createDepartmentMutation = useMutationRequest({
        endpoint: ApiEndpoints.DEPARTMENTS,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [QueryKeys.DEPARTMENTS],
                refetchType: "all",
            });
            form.reset({
                department_lead: undefined,
                department_name: undefined,
            });
            setDialogOpen(false);
            setOpen(true);
        },
    });

    // Edit department mutation
    const editDepartmentMutation = useMutationRequest({
        endpoint: `${ApiEndpoints.DEPARTMENTS}/${id}`,
        method: "put",
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QueryKeys.DEPARTMENT],
                type: "all",
            });
            form.reset({
                department_lead: undefined,
                department_name: undefined,
            });
            setDialogOpen(false);
            setOpen(true);
        },
    });

    const onSubmit = (values: z.infer<typeof formSchemaCreateDepartment>) => {
        if (option === "CREATE") {
            createDepartmentMutation.mutate({
                name: values.department_name,
                lead_by: values.department_lead,
            });
        } else if (option === "EDIT") {
            editDepartmentMutation.mutate({
                name: values.department_name,
                lead_by: values.department_lead,
            });
        }
    };


    return (

        <DialogContent className='bg-white px-10 pt-[53px] pb-[46px] w-fit h-fit '>
            <DialogHeader className='flex flex-row justify-between items-center'>
                <div />
                <DialogTitle className='w-fit flex items-center'>
                    {option === "CREATE" ? "Create Department" : "Edit Department"}
                </DialogTitle>
                <DialogClose
                    // onClick={() => {
                    //     form.reset({
                    //         department_lead: "",
                    //         department_name: ""
                    //     })
                    // }}
                    className='justify-end focus:outline-none'>
                    <X className='size-6' />
                </DialogClose>
            </DialogHeader>

            <section className='mt-[26px]'>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col w-fit '>
                        <div className='flex flex-col w-full lg:flex-row gap-[40px] h-fit lg:w-fit'>
                            <FormField
                                control={form.control}
                                name='department_name'
                                render={({ field }) => (
                                    <FormItem className='w-full lg:w-[400px] h-fit'>
                                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Enter Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
                                                placeholder="Department Name"
                                                {...field}
                                                value={field.value}
                                            />
                                        </FormControl>
                                        <FormMessage className='text-red-500' />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name='department_lead'
                                render={({ field }) => (
                                    <FormItem className='w-full lg:w-[400px] h-fit'>
                                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Lead (optional)</FormLabel>
                                        <Select
                                            onValueChange={(value) => {
                                                field.onChange(value)
                                            }}
                                            value={field.value}
                                        >
                                            <FormControl>
                                                <SelectTrigger className='bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]'>
                                                    <SelectValue
                                                        placeholder={'Please select'}
                                                    />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent
                                                className='bg-white capitalize overflow-y-auto'>
                                                {employees?.map((user: any) => (
                                                    <SelectItem key={user.id}
                                                        value={user.id}>
                                                        {user.first_name + " " + user.last_name}
                                                    </SelectItem>
                                                ))}
                                                {employees?.length === 0 &&
                                                    <div className='w-full flex flex-col justify-center items-center text-sm py-4 text-gray-500'>
                                                        <span>No employees found</span>
                                                        <span className="text-xs text-gray-400 mt-1">Please add employees first</span>
                                                    </div>
                                                }
                                            </SelectContent>
                                        </Select>
                                        <FormMessage className='text-xs text-red-500' />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className='mt-[77px] flex justify-center w-full items-center'>
                            <GradientButton
                                type="submit"
                                className="font-supreme text-center flex items-center justify-center py-4 h-[50px] w-[318px]"
                            >
                                {createDepartmentMutation.isPending || editDepartmentMutation.isPending ? (
                                    <Loader />
                                ) : (
                                    <div className="flex gap-1 items-center justify-center">
                                        <div className="flex gap-1 justify-center items-center">
                                            <CheckCircle2 className="size-4" />
                                            {option === "CREATE" ? "Create" : "Edit"}
                                        </div>
                                    </div>
                                )}
                            </GradientButton>
                        </div>
                    </form>
                </Form>
            </section>
        </DialogContent>
    )
}

export default DepartmentModal