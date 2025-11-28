import { GradientButton } from "@/components/_atoms/GradientButton"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { formSchemaAddEmployeeThree } from "@/schema/add-employee.schema"
import { useGlobalStore } from "@/stores/global-store"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

type Props = {
    tab: number,
    setTab: (tab: number) => void;
}

const DocumentsForm = ({ tab, setTab }: Props) => {
    const { updateState, addEmployeeState } = useGlobalStore((state) => state);
    const { offer_letter, contract_agreement, curriculum_vitae, cover_letter } = addEmployeeState
    const form = useForm<z.infer<typeof formSchemaAddEmployeeThree>>({
        resolver: zodResolver(formSchemaAddEmployeeThree),
        defaultValues: {
            offer_letter,
            contract_agreement,
            curriculum_vitae,
            cover_letter
        },
    })

    type InputFieldNames = "offer_letter" | "contract_agreement" | "curriculum_vitae" | "cover_letter";

    const inputs: { name: InputFieldNames; label: string, value: any }[] = [
        {
            name: "offer_letter",
            label: "Offer letter",
            value: offer_letter
        },
        {
            name: "contract_agreement",
            label: "Contract Agreement",
            value: contract_agreement
        },
        {
            name: "curriculum_vitae",
            label: "Curriculum Vitae",
            value: curriculum_vitae
        },
        {
            name: "cover_letter",
            label: "Cover Letter",
            value: cover_letter
        },
    ];

    function onSubmit(values: z.infer<typeof formSchemaAddEmployeeThree>) {
        updateState("addEmployeeState", {
            cover_letter: values.cover_letter,
            offer_letter: values.offer_letter,
            contract_agreement: values.contract_agreement,
            curriculum_vitae: values.curriculum_vitae
        })
        setTab(tab + 1)
    }
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col gap-12 xl:w-[836px]'>
                <div className='flex flex-col gap-[35px] h-fit xl:w-[836px]'>
                    {inputs.map((input, i) => (
                        <FormField
                            key={i}
                            control={form.control}
                            name={input.name}
                            render={({ field }) => (
                                <FormItem className='w-full h-fit'>
                                    <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>{input.label}</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="file"
                                            accept=".pdf,application/pdf,image/jpeg,image/png"
                                            className="bg-[#F6F6F6] h-[50px] w-full"
                                            onChange={(e) => {
                                                if (e.target.files) {
                                                    field.onChange(e.target.files);
                                                }
                                            }}
                                            name={field.name}
                                            ref={field.ref}
                                        />
                                    </FormControl>
                                    {(input?.value?.name || field?.value?.[0]?.name) && (
                                        <p className="text-xs text-gray-500 mt-1">
                                            Selected file: {input?.value?.name || field?.value?.[0]?.name}
                                        </p>
                                    )}

                                    <FormMessage className='text-red-500' />
                                </FormItem>
                            )}
                        />
                    ))}

                    <div className="mt-[34px] mb-[39px] flex sm:flex-row justify-between">
                        <button onClick={() => setTab(tab - 1)} type="submit" className="border w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center rounded-[5px] text-sm">
                            <ArrowLeftIcon className="size-4" />
                            Previous
                        </button>
                        <GradientButton type="submit" className="w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center">
                            Next
                            <ArrowRightIcon className="size-4" />
                        </GradientButton>
                    </div>
                </div>
            </form>
        </Form>
    )
}
export default DocumentsForm
