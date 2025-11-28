"use client"
import Heading from '@/components/_atoms/Heading'
import Loader from '@/components/_atoms/Loader'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { countries } from '@/data/countries'
import { useMutationRequest } from '@/hooks/useMutateData'
import { cn } from '@/lib/utils'
import { SetupOfficeSchema } from '@/schema/settings.schema'
import { useGlobalStore } from '@/stores/global-store'
import { ApiEndpoints } from '@/utils/enums/endpoints-enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { CaretSortIcon } from '@radix-ui/react-icons'
import { Check, Plus, Trash } from 'lucide-react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

type Props = {}

const SetupOffice = ({ company }: { company: any }) => {
    const { updateState } = useGlobalStore((s) => s)
    const { work_mode, addresses, } = company
    const form = useForm<z.infer<typeof SetupOfficeSchema>>({
        resolver: zodResolver(SetupOfficeSchema),
        defaultValues: {
            work_mode,
            addresses: addresses?.length
                ? addresses.map((addr: any) => ({
                    address: addr.address,
                    state: addr.state,
                    country: addr.country,
                }))
                : [{ address: undefined, state: undefined, country: undefined }],
        }
    });


    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "addresses",
    });

    const watchedAddresses = useWatch({
        control: form.control,
        name: "addresses",
    });

    const editMutation = useMutationRequest({
        endpoint: `${ApiEndpoints.COMPANY_SETTINGS}`,
        method: "put",
        onSuccess: (data) => {
            updateState("userSessionState", data)
            toast.success("settings updated!")
        },
    });

    function onSubmit(data: z.infer<typeof SetupOfficeSchema>) {
        editMutation.mutate({
            work_mode: data.work_mode,
            addresses: data.addresses,
        });
    }

    return (
        <section className='mt-8 pb-28 lg:w-[835px]'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}>

                    <div className="lg:flex justify-between">
                        <div>
                            <Heading className='w-fit text-base font-semibold tracking-[0.15px]'>Work Mode</Heading>
                            <p className='w-[212px] text-[12px] tracking-[0.4px] font-supreme'>Please select your work mode</p>
                        </div>

                        <div className="lg:flex flex-col gap-4 mt-2">
                            <FormField
                                control={form.control}
                                name="work_mode"
                                render={({ field }) => (
                                    <FormItem className="xl:w-[400px] w-full h-fit">
                                        <FormLabel>Work Mode</FormLabel>
                                        <Select
                                            onValueChange={(value) => {
                                                field.onChange(value);
                                            }}
                                            defaultValue={field.value}
                                        >
                                            <FormControl>
                                                <SelectTrigger className={cn("hover:text-accent-foreground font-semibold bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]",
                                                    !field.value && "text-muted-foreground")}>
                                                    <SelectValue
                                                        defaultValue={field.value}
                                                        placeholder="Select work mode"
                                                    />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="bg-white">
                                                <SelectItem className="uppercase hover:bg-gray-200"
                                                    value="HYBRID"
                                                >
                                                    HYBRID
                                                </SelectItem>
                                                <SelectItem className="uppercase hover:bg-gray-200"
                                                    value="REMOTE"
                                                >
                                                    REMOTE
                                                </SelectItem>
                                                <SelectItem className="uppercase hover:bg-gray-200"
                                                    value="ONSITE"
                                                >
                                                    ON SITE
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage className="text-xs text-red-500" />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <Separator className='mt-6 mb-5' />

                    <div className="lg:flex justify-between">
                        <div>
                            <Heading className='w-fit text-base font-semibold tracking-[0.15px]'>Office Locations</Heading>
                            <p className='w-[212px] text-[12px] tracking-[0.4px] font-supreme'>Please add your company location</p>
                        </div>

                        <div className="lg:flex flex-col gap-4 mt-2">
                            {fields.map((field, index) => {
                                const selectedCountryCode = watchedAddresses?.[index]?.country;
                                const selectedCountry = countries.find(
                                    (country) => country.code3 === selectedCountryCode
                                );

                                return (
                                    <div key={field.id} className='flex flex-col gap-2'>
                                        <FormField
                                            control={form.control}
                                            name={`addresses.${index}.address`}
                                            render={({ field }) => (
                                                <FormItem className="w-full xl:w-[400px] h-fit">
                                                    <FormLabel>Address {index + 1}</FormLabel>
                                                    <FormControl>
                                                        <div className="relative">
                                                            <Input
                                                                type="text"
                                                                className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
                                                                placeholder="Address"
                                                                {...field}
                                                            />
                                                            {index > 0 && (
                                                                <Button
                                                                    variant="ghost"
                                                                    type="button"
                                                                    className="text-red-500 absolute right-2 top-[50%] transform -translate-y-1/2"
                                                                    onClick={() => remove(index)}
                                                                >
                                                                    <Trash className="size-4" />
                                                                </Button>
                                                            )}
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="text-xs text-red-500" />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="flex gap-[34px]">
                                            <FormField
                                                control={form.control}
                                                name={`addresses.${index}.country`}
                                                render={({ field }) => (
                                                    <FormItem className="lg:w-[183px] w-full h-fit">
                                                        <FormLabel>Country</FormLabel>
                                                        <Popover>
                                                            <PopoverTrigger asChild className="font-semibold bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[183px] h-[50px]">
                                                                <Button
                                                                    variant="outline"
                                                                    role="combobox"
                                                                    className={cn(
                                                                        "justify-between",
                                                                        !field.value && "text-muted-foreground"
                                                                    )}
                                                                >
                                                                    {field.value
                                                                        ? countries.find((country) => country.code3 === field.value)?.name
                                                                        : "Select Country..."}
                                                                    <CaretSortIcon className="size-4 opacity-50" />
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent className=" w-full lg:w-[183px] p-0">
                                                                <Command>
                                                                    <CommandInput placeholder="Search Country..." className="h-9" />
                                                                    <CommandList>
                                                                        <CommandEmpty>No country found.</CommandEmpty>
                                                                        <CommandGroup>
                                                                            {countries.map((country) => (
                                                                                <CommandItem
                                                                                    key={country.code2}
                                                                                    value={country.name}
                                                                                    onSelect={() => {
                                                                                        form.setValue(`addresses.${index}.country`, country.code3, { shouldDirty: true })
                                                                                    }}
                                                                                >
                                                                                    {country.name}
                                                                                    <Check
                                                                                        className={cn(
                                                                                            "ml-auto",
                                                                                            field.value === country.code3 ? "opacity-100" : "opacity-0"
                                                                                        )}
                                                                                    />
                                                                                </CommandItem>
                                                                            ))}
                                                                        </CommandGroup>
                                                                    </CommandList>
                                                                </Command>
                                                            </PopoverContent>
                                                        </Popover>
                                                        <FormMessage className="text-xs text-red-500" />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name={`addresses.${index}.state`}
                                                render={({ field }) => (
                                                    <FormItem className="lg:w-[183px] w-full h-fit">
                                                        <FormLabel>State</FormLabel>
                                                        <Popover>
                                                            <PopoverTrigger asChild className="font-semibold bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[183px] h-[50px]">
                                                                <Button
                                                                    variant="outline"
                                                                    role="combobox"
                                                                    className={cn(
                                                                        "justify-between",
                                                                        !field.value && "text-muted-foreground"
                                                                    )}
                                                                >
                                                                    {field.value
                                                                        ? selectedCountry?.states.find(
                                                                            (state) =>
                                                                                state.code === field.value
                                                                        )?.name
                                                                        : "Select State..."}
                                                                    <CaretSortIcon className="size-4 opacity-50" />
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-full lg:w-[183px] p-0">
                                                                <Command>
                                                                    <CommandInput
                                                                        placeholder="Search State..."
                                                                        className="h-9"
                                                                    />
                                                                    <CommandList>
                                                                        <CommandEmpty>No state found.</CommandEmpty>
                                                                        <CommandGroup>
                                                                            {selectedCountry?.states.map(
                                                                                (state) => (
                                                                                    <CommandItem
                                                                                        key={state.code}
                                                                                        value={state.name}
                                                                                        onSelect={() => {
                                                                                            form.setValue(`addresses.${index}.state`, state.code,
                                                                                                { shouldDirty: true }
                                                                                            );
                                                                                            field.onChange(state.code);
                                                                                        }}
                                                                                    >
                                                                                        {state.name}
                                                                                        <Check
                                                                                            className={cn(
                                                                                                "ml-auto",
                                                                                                field.value ===
                                                                                                    state.code ? "opacity-100"
                                                                                                    : "opacity-0"
                                                                                            )}
                                                                                        />
                                                                                    </CommandItem>
                                                                                )
                                                                            )}
                                                                        </CommandGroup>
                                                                    </CommandList>
                                                                </Command>
                                                            </PopoverContent>
                                                        </Popover>
                                                        <FormMessage className="text-xs text-red-500" />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                            <Button
                                type="button"
                                variant='ghost'
                                className="text-black text-sm mt-2 flex gap-2 my-2 w-fit"
                                onClick={() => append({ address: "", state: "", country: "" })}
                            >
                                <Plus className="size-4" /> Add address
                            </Button>
                        </div>
                    </div>

                    <Separator className='mt-6 mb-[50px]' />

                    <div className='w-full flex justify-end items-center'>
                        <Button
                            disabled={!form.formState.isDirty}
                            className='w-[235px] h-[40px] border-[#B5B5B5] bg-custom-gradient text-white'>{editMutation.isPending ? <Loader /> : "Save Changes"}</Button>
                    </div>
                </form>
            </Form>
        </section>
    )
}

export default SetupOffice