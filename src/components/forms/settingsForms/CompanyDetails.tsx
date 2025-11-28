"use client"
import Heading from '@/components/_atoms/Heading'
import Loader from '@/components/_atoms/Loader'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { useMutationRequest } from '@/hooks/useMutateData'
import { CompanyDetailsSchema } from '@/schema/settings.schema'
import { useGlobalStore } from '@/stores/global-store'
import { ApiEndpoints } from '@/utils/enums/endpoints-enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { Building, Trash2, TriangleAlert, X } from 'lucide-react'
import Image from "next/image"
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

const CompanyDetails = ({ company }: { company: any }) => {
    const { name, bio, email, company_logo, website } = company
    const { updateState } = useGlobalStore((s) => s)

    const [photo, setPhoto] = useState("")
    const [open, setOpen] = useState(false)
    const form = useForm<z.infer<typeof CompanyDetailsSchema>>({
        resolver: zodResolver(CompanyDetailsSchema),
        defaultValues: {
            company_logo: undefined,
            company_name: name,
            company_email: email,
            company_website: website,
            company_description: bio
        },
    })
    type InputFieldNames = "company_name" | "company_email"

    const inputs: { name: InputFieldNames; label: string }[] = [
        {
            name: "company_name",
            label: "Company Name",
        },
        {
            name: "company_email",
            label: "Company Email",
        },
    ]

    useEffect(() => {
        return () => {
            if (photo) {
                URL.revokeObjectURL(photo);
            }
        };
    }, [photo]);

    const editMutation = useMutationRequest({
        endpoint: `${ApiEndpoints.COMPANY_SETTINGS}`,
        method: "put",
        onSuccess: (data) => {
            updateState("userSessionState", data)
            toast.success("settings updated!",)
        },
    });
    function onSubmit(data: z.infer<typeof CompanyDetailsSchema>) {
        const formData = new FormData();

        if (data.company_logo && data.company_logo.length > 0) {
            formData.append("company_logo", data.company_logo[0]);
        }

        formData.append("name", data?.company_name ?? "");
        formData.append("email", data?.company_email ?? "");
        formData.append("website", data?.company_website ?? "");
        formData.append("bio", data?.company_description ?? "");
        editMutation.mutate(formData);
    }

    return (
        <section className='mt-8 pb-28 lg:w-[835px] h-fit'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}>
                    <div className='flex justify-between items-start lg:items-center'>
                        <div className='lg:flex gap-2'>
                            <div className='relative size-[70px] border'>
                                {company_logo || photo ? (
                                    <Image
                                        priority
                                        fill
                                        src={photo || company_logo}
                                        alt="Company Logo"
                                        className="size-[100px] rounded-full object-cover"
                                    />
                                ) : (
                                    <Building className="size-[70px] text-gray-500 cursor-pointer" />
                                )}
                            </div>
                            <div className='lg:pl-[16px] py-[11px] flex flex-col gap-1 items-start justify-center'>
                                <div className='text-sm lg:text-base tracking-[0.15px] font-semibold'>Company Logo</div>
                                <div className='text-xs lg:text-[14px] tracking-[0.25px]'>PNG, JPEG under 5MB</div>
                            </div>
                        </div>

                        <div className='flex gap-2'>
                            <div className="flex gap-2 justify-center items-center cursor-pointer">
                                <Button
                                    type='button'
                                    variant='outline'
                                    className='relative cursor-pointer border-[#B5B5B5] text-[#6B6B6B] active:scale-[0.9] transition-all scale-100'
                                >

                                    <FormField
                                        control={form.control}
                                        name="company_logo"
                                        render={({ field }) => (
                                            <FormItem className="bg-none absolute">
                                                <FormControl>
                                                    <Input
                                                        hidden
                                                        type="file"
                                                        accept="image/*"
                                                        className="h-5 opacity-0 rounded-full cursor-pointer "
                                                        onChange={(e) => {
                                                            const files = e.target.files;
                                                            if (files && files.length > 0) {
                                                                const fileArray = Array.from(files);
                                                                field.onChange(fileArray);
                                                                setPhoto(URL.createObjectURL(fileArray[0]));
                                                            }
                                                        }}
                                                        name={field.name}
                                                        ref={field.ref}
                                                    />
                                                </FormControl>
                                                <FormMessage className="text-red-500 w-[250px]" />
                                            </FormItem>
                                        )}
                                    />
                                    {company_logo ? "Upload Photo" : "Edit Photo"}
                                </Button>
                            </div>
                            <Button
                                type='button'
                                variant='destructive'
                                className='cursor-pointer active:scale-[0.9] transition-all scale-100'
                                onClick={() => {
                                    form.setValue("company_logo", undefined, { shouldDirty: true })
                                }}
                            >
                                Delete Photo
                            </Button>
                        </div>
                    </div>


                    <Separator className='mt-6 mb-5' />

                    <div className="lg:flex justify-between">
                        <div>
                            <Heading className='w-fit text-base font-semibold tracking-[0.15px]'>Company Details</Heading>
                        </div>

                        <div className="mt-4 lg:mt-0 flex flex-col gap-4">
                            {inputs.map((input, i) => (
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
                                                    className={`bg-[#F6F6F6] h-[50px] w-full lg:w-[400px] ${input.name === "company_email" ? "" : "capitalize"}  focus:border-purple-600`}
                                                    {...field}
                                                    readOnly={input.name === "company_name" ? true : false}
                                                    value={field.value}
                                                />
                                            </FormControl>
                                            <FormMessage className='text-red-500' />
                                        </FormItem>
                                    )}
                                />
                            ))}
                            <FormField
                                control={form.control}
                                name="company_website"
                                render={({ field }) => (
                                    <FormItem className='w-full xl:w-[400px] h-fit'>
                                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Company Website</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                className='bg-[#F6F6F6] h-[50px] w-full lg:w-[400px]focus:border-purple-600'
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
                                name="company_description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Description</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                className="bg-[#F6F6F6] w-full xl:w-[400px] h-[200px]  focus:border-purple-600 "
                                                {...field}
                                                value={field.value}
                                            />
                                        </FormControl>
                                        <FormMessage className='text-red-500' />
                                    </FormItem>
                                )}
                            />
                        </div>

                    </div>


                    <Separator className='mt-6 mb-5' />

                    <div>
                        <div className="flex justify-between items-center h-fit">
                            <p className='font-semibold text-base tracking-[0.15px]'>Logged In Devices</p>
                            <Trash2 className='size-4' />
                        </div>

                        {/* <DataTable
                    pagination={paginate}
                    setPagination={(updater: any) =>
                        setPaginate((prev: any) =>
                            typeof updater === "function" ? updater(prev) : updater
                        )}
                    columns={employeeColumns}
                    data={employees}
                    count={data?.data.totalResults}
                    isPending={isPending}
                /> */}
                    </div>

                    <Separator className='mt-6 mb-5' />
                    <div className="flex justify-between">
                        <Button
                            variant='outline'
                            type='button'
                            onClick={() => setOpen(true)}
                            className='w-[235px] h-[40px] border-[#E23A45] bg-destructive text-destructive-foreground hover:bg-none hover:text-destructive'>Delete Account</Button>
                        <Button
                            variant='outline'
                            type="submit"
                            disabled={!form.formState.isDirty}
                            className='w-[235px] h-[40px] border-[#B5B5B5] bg-custom-gradient text-white'>{editMutation.isPending ? <Loader /> : "Save Changes"}</Button>
                    </div>

                    <AlertDialog open={open} onOpenChange={setOpen} >
                        <AlertDialogContent
                            className='bg-white gap-0 flex flex-col items-center rounded-[8px]'>
                            <div className="flex justify-end w-full items-center">
                                <AlertDialogCancel
                                    onClick={() => setOpen(false)}
                                >
                                    <X />
                                </AlertDialogCancel>
                            </div>
                            <AlertDialogHeader className='w-full flex items-center'>
                                <AlertDialogTitle className="text-destructive">Delete your account?</AlertDialogTitle>
                                <TriangleAlert className='size-[60px] text-destructive' />
                            </AlertDialogHeader>
                            <AlertDialogDescription
                                className='mt-[22px] mb-[42px] text-base tracking-[0.15px] font-semibold text-destructive'
                            >
                                This action cannot be undone. Your data will be erased from our database and cannot be retrieved
                            </AlertDialogDescription>
                            <AlertDialogFooter className='flex justify-center items-center gap-[39px]'>
                                <Button
                                    onClick={() => { }}
                                    className='bg-destructive text-destructive-foreground font-supreme text-center flex items-center justify-center py-3 px-6 w-[181px]'
                                >
                                    Delete
                                    {/* {deleteMutation.isPending ? <Loader /> : "Save Changes"} */}
                                </Button>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </form>
            </Form>
        </section >
    )
}

export default CompanyDetails