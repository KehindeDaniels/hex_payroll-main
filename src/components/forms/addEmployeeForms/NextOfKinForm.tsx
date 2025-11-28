import { GradientButton } from '@/components/_atoms/GradientButton'
import Loader from '@/components/_atoms/Loader'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useGlobalStore } from '@/stores/global-store'
import { formSchemaAddEmployeeFive } from '@/schema/add-employee.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeftIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type Props = {
    tab: number,
    setTab: (tab: number) => void,
    onSubmit: (data: z.infer<typeof formSchemaAddEmployeeFive>) => void,
    isPending: boolean
}
const NextOfKinForm = ({ tab, setTab, onSubmit, isPending }: Props) => {
    const addEmployeeState = useGlobalStore((state) => state.addEmployeeState);

    const { next_of_kin_address, next_of_kin_name, next_of_kin_phone, next_of_kin_relationship } = addEmployeeState;

    const inputFields = [
        {
            name: "next_of_kin_name",
            label: "Full Name",
            placeholder: "Jane Doe"
        },
        {
            name: "next_of_kin_address",
            label: "Address",
            placeholder: "13, Golla Street, Ikeja, Lagos"
        },
        {
            name: "next_of_kin_phone",
            label: "Phone Number",
            placeholder: "0812345678"
        },
    ] as const;


    const form = useForm<z.infer<typeof formSchemaAddEmployeeFive>>({
        resolver: zodResolver(formSchemaAddEmployeeFive),
        defaultValues: {
            next_of_kin_name,
            next_of_kin_address,
            next_of_kin_phone,
            next_of_kin_relationship,
        },
    });


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col gap-12 xl:w-[836px]'>
                <div className='flex flex-col xl:w-fit xl:flex-row xl:flex-wrap gap-[35px] h-fit w-full'>
                    {inputFields.map((input, i) => (
                        <FormField
                            key={i}
                            control={form.control}
                            name={input.name}
                            render={({ field }) => (
                                <FormItem className='w-full xl:w-[400px] h-fit'>
                                    <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>{input.label}</FormLabel>
                                    <FormControl>
                                        <div className="relative w-full">
                                            {input.name === "next_of_kin_phone" && (
                                                <span className="absolute left-3 top-[26px] -translate-y-1/2 z-10 text-sm">
                                                    (+234)
                                                </span>
                                            )}
                                            <Input
                                                type="text"
                                                className={`bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] ${input.name === "next_of_kin_phone" ? "pl-16" : ""}`}
                                                placeholder={input.placeholder}
                                                {...field}
                                                value={typeof field.value === 'string' ? field.value : ""}
                                                onChange={(e) => {
                                                    let value = e.target.value;
                                                    if (value.startsWith('0')) {
                                                        value = value.slice(1);
                                                    }
                                                    if (value.startsWith('234')) value = value.slice(3);
                                                    field.onChange(value);
                                                }}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage className='text-red-500' />
                                </FormItem>
                            )}
                        />
                    ))}

                    <FormField
                        control={form.control}
                        name="next_of_kin_relationship"
                        render={({ field }) => (
                            <FormItem className='w-[400px]'>
                                <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Relationship</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger className='w-[400px] h-[50px]'>
                                            <SelectValue placeholder="Select relationship" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className='bg-white'>
                                        <SelectItem value="Father">Father</SelectItem>
                                        <SelectItem value="Mother">Mother</SelectItem>
                                        <SelectItem value="Brother">Brother</SelectItem>
                                        <SelectItem value="Sister">Sister</SelectItem>
                                        <SelectItem value="none">None</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage className='text-xs text-red-500' />
                            </FormItem>
                        )}
                    />

                </div>
                <div className="mt-[34px] mb-[39px] flex sm:flex-row justify-between">
                    <button
                        type="button"
                        onClick={() => setTab(tab - 1)}
                        className="border w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center rounded-[5px] text-sm"
                    >
                        <ArrowLeftIcon className="size-4" />
                        Previous
                    </button>
                    <GradientButton
                        type="submit"
                        className="w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center"
                    >
                        {isPending ? <Loader /> : 'Finish'}
                    </GradientButton>
                </div>
            </form>
        </Form>
    )

}

export default NextOfKinForm