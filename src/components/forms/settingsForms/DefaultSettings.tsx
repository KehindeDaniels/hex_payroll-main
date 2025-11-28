"use client"
import Heading from '@/components/_atoms/Heading'
import Loader from '@/components/_atoms/Loader'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { currencies, languages, timezones } from '@/data/settingsData'
import { useMutationRequest } from '@/hooks/useMutateData'
import { cn } from '@/lib/utils'
import { DefaultSettingsSchema } from '@/schema/settings.schema'
import { useGlobalStore } from '@/stores/global-store'
import { ApiEndpoints } from '@/utils/enums/endpoints-enums'
import { zodResolver } from '@hookform/resolvers/zod'
import { CaretSortIcon } from '@radix-ui/react-icons'
import { Check } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'



const DefaultSettings = ({ company }: { company: any }) => {
    const { company_currency, payment_currency, time_zone, language } = company
    const { updateState } = useGlobalStore((s) => s)
    const form = useForm<z.infer<typeof DefaultSettingsSchema>>({
        resolver: zodResolver(DefaultSettingsSchema),
        defaultValues: {
            company_currency,
            employee_currency: payment_currency,
            timezone: time_zone,
            language
        },
    })

    const editMutation = useMutationRequest({
        endpoint: `${ApiEndpoints.COMPANY_SETTINGS}`,
        method: "put",
        onSuccess: (data) => {
            updateState("userSessionState", data)
            toast.success("settings updated!",)
        },
    });

    function onSubmit(data: z.infer<typeof DefaultSettingsSchema>) {
        console.log("formdata", data)

        editMutation.mutate({
            company_currency: data.company_currency,
            payment_currency: data.employee_currency,
            time_zone: data.timezone,
            language: data.language
        });
    }

    return (
        <section className='mt-8 pb-28 lg:w-[835px]'>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}>
                    <div className="lg:flex justify-between">
                        <div>
                            <Heading className='w-fit text-base font-semibold tracking-[0.15px]'>Currency</Heading>
                            <p className='lg:w-[212px] text-[12px] tracking-[0.4px] font-supreme'>Choose the company&lsquo;s official currency and currency that your staff will be paid in</p>
                        </div>

                        <div className="flex flex-col gap-4 mt-2">
                            <FormField
                                control={form.control}
                                name="company_currency"
                                render={({ field }) => (
                                    <FormItem className="lg:w-[400px] w-full h-fit">
                                        <FormLabel>Company Currency</FormLabel>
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
                                                        placeholder="Select Currency"
                                                    />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="bg-white">
                                                {currencies.map((value, i) => (
                                                    <SelectItem
                                                        className="uppercase hover:bg-gray-200"
                                                        key={i}
                                                        value={value.value}
                                                    >
                                                        {value.label}
                                                    </SelectItem>

                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage className="text-xs text-red-500" />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="employee_currency"
                                render={({ field }) => (
                                    <FormItem className="lg:w-[400px] w-full h-fit">
                                        <FormLabel>Employee Payment Currency</FormLabel>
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
                                                        placeholder="Select Currency"
                                                    />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="bg-white">
                                                {currencies.map((value, i) => (
                                                    <SelectItem
                                                        className="uppercase hover:bg-gray-200"
                                                        key={i}
                                                        value={value.value}
                                                    >
                                                        {value.label}
                                                    </SelectItem>

                                                ))}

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
                            <Heading className='w-fit text-base font-semibold tracking-[0.15px]'>Time Zone & Language</Heading>
                            <p className='lg:w-[212px] text-[12px] tracking-[0.4px] font-supreme'>Select the default timezone and language</p>
                        </div>

                        <div className="lg:flex flex-col gap-4 mt-2">
                            <FormField
                                control={form.control}
                                name="timezone"
                                render={({ field }) => (
                                    <FormItem className="lg:w-[400px] w-full h-fit flex flex-col">
                                        <FormLabel>Time Zone</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]">
                                                <Button
                                                    variant="outline"
                                                    role="combobox"
                                                    className={cn(
                                                        "justify-between",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value
                                                        ? timezones.find((timezone) => timezone.value === field.value)?.label
                                                        : "Select Timezone..."}
                                                    <CaretSortIcon className="h-4 w-4 opacity-50" />
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-[400px] p-0">
                                                <Command>
                                                    <CommandInput placeholder="Search Timezone..." className="h-9" />
                                                    <CommandList>
                                                        <CommandEmpty>No timezone found.</CommandEmpty>
                                                        <CommandGroup>
                                                            {timezones.map((timezone) => (
                                                                <CommandItem
                                                                    key={timezone.value}
                                                                    value={timezone.value}
                                                                    onSelect={() => {
                                                                        form.setValue("timezone", timezone.value, { shouldDirty: true })
                                                                    }}
                                                                >
                                                                    {timezone.label}
                                                                    <Check
                                                                        className={cn(
                                                                            "ml-auto",
                                                                            field.value === timezone.value ? "opacity-100" : "opacity-0"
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
                                name="language"
                                render={({ field }) => (
                                    <FormItem className="lg:w-[400px] w-full h-fit flex flex-col lg:block">
                                        <FormLabel>Language</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full lg:w-[400px] h-[50px]">
                                                <Button
                                                    variant="outline"
                                                    role="combobox"
                                                    className={cn(
                                                        "justify-between",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value
                                                        ? languages.find((language) => language.value === field.value)?.label
                                                        : "Select Language..."}
                                                    <CaretSortIcon className="size-4 opacity-50" />
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-[400px] p-0">
                                                <Command>
                                                    <CommandInput placeholder="Search Language..." className="h-9" />
                                                    <CommandList>
                                                        <CommandEmpty>No language found.</CommandEmpty>
                                                        <CommandGroup>
                                                            {languages.map((language) => (
                                                                <CommandItem
                                                                    key={language.value}
                                                                    value={language.value}
                                                                    onSelect={() => {
                                                                        form.setValue("language", language.value, { shouldDirty: true })
                                                                    }}
                                                                >
                                                                    {language.label}
                                                                    <Check
                                                                        className={cn(
                                                                            "ml-auto",
                                                                            field.value === language.value ? "opacity-100" : "opacity-0"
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
                        </div>
                    </div>

                    <Separator className='mt-6 mb-[50px]' />

                    <div className='w-full flex justify-end items-center'>
                        <Button
                            type="submit"
                            disabled={!form.formState.isDirty}
                            className='w-[235px] h-[40px] border-[#B5B5B5] bg-custom-gradient text-white'>{editMutation.isPending ? <Loader /> : "Save Changes"}</Button>
                    </div>
                </form>
            </Form>
        </section>
    )
}

export default DefaultSettings