import { GradientButton } from "@/components/_atoms/GradientButton";
import Loader from "@/components/_atoms/Loader";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useGlobalStore } from "@/stores/global-store";
import { formSchemaAddEmployeeFour } from "@/schema/add-employee.schema";
import { useGetBanks, useResolveBankName } from "@/services/queries";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon, ArrowRightIcon, Check, ChevronsUpDown, } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

type Props = {
  tab: number;
  setTab: (tab: number) => void;
};
const PaymentsForm = ({ tab, setTab }: Props) => {
  const updateState = useGlobalStore((state) => state.updateState);
  const addEmployeeState = useGlobalStore((state) => state.addEmployeeState);
  const { bank_account_number, bank_name, bank_code } = addEmployeeState
  const [debouncedAccountNumber, setDebouncedAccountNumber] = useState(bank_account_number);

  const form = useForm<z.infer<typeof formSchemaAddEmployeeFour>>({
    resolver: zodResolver(formSchemaAddEmployeeFour),
    defaultValues: {
      bank_name,
      bank_account_number,
      bank_code
    },
  });
  const { data } = useGetBanks()
  const banks = data?.data

  const account_number = useWatch({ control: form.control, name: "bank_account_number" });
  const { data: account_name, isSuccess, isFetching, isError, error } = useResolveBankName(
    debouncedAccountNumber,
    bank_code
  );

  useEffect(() => {
    const delay = setTimeout(() => {
      setDebouncedAccountNumber(account_number);
    }, 1500);

    return () => clearTimeout(delay);
  }, [account_number]);

  function onSubmit(values: z.infer<typeof formSchemaAddEmployeeFour>) {
    console.log("payment info", values)
    updateState("addEmployeeState", values);
    setTab(tab + 1);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="md:px-0 md:py-0 flex flex-col gap-12 xl:w-[836px]"
      >
        <div className="flex flex-col lg:w-fit lg:grid lg:grid-cols-2 gap-[35px] h-fit w-full">
          <FormField
            control={form.control}
            name="bank_account_number"
            render={({ field }) => (
              <FormItem className='w-full lg:w-[400px] h-fit'>
                <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Account Number</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
                    placeholder="0123456789"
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
            name="bank_name"
            render={({ field }) => (
              <FormItem className='w-full lg:w-[400px] h-fit'>
                <FormLabel>Bank Name</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "justify-between focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? banks?.find(
                            (bank: any) => bank.name === field.value
                          )?.name
                          : "Select bank"}
                        <ChevronsUpDown className="opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="focus:border-purple-600 w-[400px]">
                    <Command>
                      <CommandInput
                        placeholder="Search framework..."
                        className="h-9"
                      />
                      <CommandList>
                        <CommandEmpty>No banks found.</CommandEmpty>
                        <CommandGroup>
                          {isFetching ? <Loader /> : banks?.map((bank: any) => (
                            <CommandItem
                              value={bank.name}
                              key={bank.slug}
                              onSelect={() => {
                                form.setValue("bank_name", bank.name)
                                form.setValue("bank_code", bank.code)
                                updateState("addEmployeeState", { bank_code: bank.code });
                              }}
                            >
                              {bank.name}
                              <Check
                                className={cn(
                                  "ml-auto",
                                  bank.name === field.value
                                    ? "opacity-100"
                                    : "opacity-0"
                                )}
                              />
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                <FormMessage className='text-red-500' />
              </FormItem>
            )}
          />

          {isFetching ?
            (<div className="flex justify-center items-center w-full xl:w-[400px] h-12 px-4 py-2 bg-[#F3E7FF] text-[#890BFF] text-base rounded-[8px] font-supreme tracking-[0.25px]">
              <Loader />
            </div>) :
            (isSuccess && data) ? (<div className="flex items-center w-full xl:w-[400px] h-12 px-4 py-2 bg-[#F3E7FF] text-[#890BFF] text-base rounded-[8px] font-supreme tracking-[0.25px]">
              {account_name?.data.account_name}
            </div>) :
              (isError) ? (
                <div className="flex items-center w-full xl:w-[400px] h-12 px-4 py-2 bg-[#dd2020] text-destructive-foreground text-base rounded-[8px] font-supreme tracking-[0.25px]">
                  {error.message}
                </div>
              ) : null
          }
        </div>

        <div className="w-full mt-[34px] mb-[39px] flex sm:flex-row justify-between">
          <button
            onClick={() => setTab(tab - 1)}
            type="button"
            className="border w-[90px] sm:w-[181px] gap-1 py-3 flex justify-center items-center rounded-[5px] text-sm"
          >
            <ArrowLeftIcon className="size-4" />
            Previous
          </button>
          <GradientButton
            type="submit"
            className="w-[90px] disabled:bg-opacity-60 sm:w-[181px] gap-1 py-3 flex justify-center items-center"
          >
            Next
            <ArrowRightIcon className="size-4" />
          </GradientButton>
        </div>
      </form>
    </Form>
  );
};

export default PaymentsForm;
