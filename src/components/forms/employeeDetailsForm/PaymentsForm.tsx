"use client";
import ConfirmationModal from "@/components/modals/ConfirmationModal";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { appendField } from "@/utils/helpers";
import { formSchemaAddEmployeeFour } from "@/schema/add-employee.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Check, ChevronsUpDown, PencilLine } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { z } from "zod";
import Heading from "../../_atoms/Heading";
import { Button } from "../../ui/button";
import PaymentCard from "@/components/cards/PaymentCard";
import { useGetBanks, useResolveBankName } from "@/services/queries";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import Loader from "@/components/_atoms/Loader";


const PaymentsForm = ({ employee }: { employee: any }) => {
  const { id, payrollStats, paymentInfo: { bank_name, bank_account_number, bank_code } } = employee
  const [debouncedAccountNumber, setDebouncedAccountNumber] = useState(bank_account_number);
  const [open, setOpen] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const { data } = useGetBanks()
  const banks = data?.data

  const form = useForm<z.infer<typeof formSchemaAddEmployeeFour>>({
    resolver: zodResolver(formSchemaAddEmployeeFour),
    defaultValues: {
      bank_name,
      bank_account_number,
    },
  })
  const buttonValidation = isEditable && form.formState.isDirty
  const currentBankName = useWatch({ control: form.control, name: "bank_name" });
  const selectedBank = banks?.find((bank: any) => bank.name === currentBankName)?.name;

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


  type InputFieldNames = "bank_account_number" | "bank_name";

  const inputs: {
    name: InputFieldNames; label: string, placeholder: string, values?: any[];
  }[] = [
      {
        name: "bank_account_number",
        label: "Account Number",
        placeholder: "0123456789"
      },
      {
        name: "bank_name",
        label: "Bank Name",
        placeholder: "Hex Bank",
        values: isEditable ? [selectedBank] : [currentBankName],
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

  function onSubmit(data: z.infer<typeof formSchemaAddEmployeeFour>) {
    console.log("Form init:", data);

    setIsEditable(false);
    const { dirtyFields } = form.formState;
    const formData = new FormData();

    appendField(formData, "id", id);

    // // Iterate over dirty fields
    // Object.keys(dirtyFields).forEach((field) => {
    //   // if (dirtyFields[field as keyof typeof dirtyFields]) {
    //   const value = data[field as keyof typeof data];
    //   if (value !== undefined) {
    //     appendField(formData, field, value);
    //   }
    //   // }
    // });

    if (data.bank_code) appendField(formData, "bank_code", data.bank_code);
    if (data.bank_account_number) appendField(formData, "bank_account_number", data.bank_account_number);
    if (data.bank_name) appendField(formData, "bank_name", data.bank_name);


    console.log("Form submitted:", Array.from(formData.entries()));
    editMutation.mutate(formData);
    form.reset(data);
  }

  // Toggle editable state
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
    form.reset(employee);
    setIsEditable(false);
    setOpen(false)
  }

  return (
    <div className="flex flex-col w-full gap-6 shadow-md px-6 pt-[30px] pb-[71px] h-full">
      <div className="flex items-center justify-between">
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-lg font-semibold"
        >
          Payments
        </Heading>
      </div>
      <div className="flex gap-2 w-fit">
        <PaymentCard description="Total Amount Paid Out" amount={payrollStats?.totalAmountPaid} />
        {/* <PaymentCard description="Total Amount Paid In" amount={"3000000"} /> */}
      </div>


      <div className="flex items-center justify-end max-w-[836px]">
        <Button
          variant="outline"
          onClick={handleEditClick}
          className={`flex gap-2 font-supreme ${buttonValidation
            ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
            : "bg-white text-black"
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
      <Form {...form} >
        <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col gap-12 max-w-[836px]'>
          <div className='flex flex-col xl:w-fit xl:grid xl:grid-cols-2 gap-[35px] h-fit w-full max-w-[836px]'>
            {/* {inputs.map((input, i) => ( */}
            <FormField
              control={form.control}
              name="bank_account_number"
              render={({ field }) => (
                <FormItem className='w-full lg:w-[400px] h-fit'>
                  <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Account Number</FormLabel>
                  <FormControl>
                    <Input
                      disabled={!isEditable}
                      type="text"
                      className="focus:border-purple-600 bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]"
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
                          disabled={!isEditable}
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
                            {banks?.map((bank: any) => (
                              <CommandItem
                                value={bank.name}
                                key={bank.slug}
                                onSelect={() => {
                                  form.setValue("bank_name", bank.name)
                                  form.setValue("bank_code", bank.code)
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
            {/* ))} */}

            {isFetching ? (
              <div className="flex justify-center items-center w-full xl:w-[400px] h-12 px-4 py-2 bg-[#F3E7FF] text-[#890BFF] text-base rounded-[8px] font-supreme tracking-[0.25px]">
                <Loader />
              </div>
            ) : isSuccess && account_name ? (
              <div className="flex items-center w-full xl:w-[400px] h-12 px-4 py-2 bg-[#F3E7FF] text-[#890BFF] text-base rounded-[8px] font-supreme tracking-[0.25px]">
                {account_name?.data?.account_name ?? "No Account Name Found"}
              </div>
            ) : isError ? (
              <div className="flex items-center w-full xl:w-[400px] h-12 px-4 py-2 bg-[#dd2020] text-destructive-foreground text-base rounded-[8px] font-supreme tracking-[0.25px]">
                {error?.message ?? "Something went wrong"}
              </div>
            ) : null}
          </div>

          <ConfirmationModal
            open={open}
            setOpen={setOpen}
            formRef={formRef}
            handleReset={handleReset}
            isPending={editMutation.isPending}
          />
        </form>
      </Form>
    </div>
  );
};

export default PaymentsForm;
