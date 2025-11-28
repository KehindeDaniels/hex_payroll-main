"use client";
import ConfirmationModal from "@/components/modals/ConfirmationModal";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { countries } from "@/data/countries";
import { useMutationRequest } from "@/hooks/useMutateData";
import { cn } from "@/lib/utils";
import { formSchemaAddEmployeeOne } from "@/schema/add-employee.schema";
import { useValidateEmail } from "@/services/queries";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { appendField } from "@/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "@mui/x-date-pickers";
import { CaretSortIcon } from "@radix-ui/react-icons";
import { useQueryClient } from "@tanstack/react-query";
import { Check, PencilLine } from "lucide-react";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { toast } from "sonner";
import { z } from "zod";
import Heading from "../../_atoms/Heading";
import { Button } from "../../ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../ui/form";
import { Input } from "../../ui/input";


const PersonalDataForm = ({ employee, }: { employee: any }) => {
  const [open, setOpen] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const queryClient = useQueryClient()
  const { id, first_name, last_name, email, phone_number, date_of_birth, address, gender, country, state } = employee

  const form = useForm<z.infer<typeof formSchemaAddEmployeeOne>>({
    resolver: zodResolver(formSchemaAddEmployeeOne),
    defaultValues: {
      first_name,
      last_name,
      email,
      phone_number,
      date_of_birth,
      address,
      gender,
      country: "Nigeria",
      state,
    },
  })
  const selectedCountryName = useWatch({
    control: form.control,
    name: "country",
    defaultValue: "",
  });

  const { data: isValid } = useValidateEmail(email)

  const buttonValidation = isEditable && form.formState.isDirty

  type InputFieldNames = "first_name" | "last_name" | "phone_number" | "email" | "date_of_birth" | "address" | "gender" | "country" | "state"

  const inputs: { name: InputFieldNames; label: string, placeholder: string, type?: string, values?: any[] }[] = [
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
      placeholder: "jane@Doe.com"
    },
    {
      name: "phone_number",
      label: "Phone Number",
      placeholder: "+23412345678"
    },

    {
      name: "date_of_birth",
      label: "Date of Birth",
      type: "date",
      placeholder: "Pick a date"
    },
    {
      name: "address",
      label: "Address",
      placeholder: "13, Golla street, Ikeja, Lagos"
    },
    {
      name: "gender",
      label: "Gender",
      placeholder: "Select Gender",
      type: "select",
      values: ["MALE", "FEMALE"],
    },
    // {
    //   name: "country",
    //   label: "Country",
    //   placeholder: "Nigeria"
    // },
    // {
    //   name: "state",
    //   label: "State",
    //   placeholder: "Lagos"

    // },
  ];

  const editMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.EMPLOYEES}/${id}`,
    method: "put",
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.EMPLOYEE],
        refetchType: "all",
      })
      toast("employee updated!")
      setOpen(false)
    },
  });



  function onSubmit(data: z.infer<typeof formSchemaAddEmployeeOne>) {
    if (isValid) {
      toast.error("An employee with this email exists")
      return
    }

    setIsEditable(false)
    const { dirtyFields } = form.formState;
    const formData = new FormData();

    appendField(formData, "id", id);

    // Iterate over dirty fields
    Object.keys(dirtyFields).forEach((field) => {
      const value = data[field as keyof typeof data];
      appendField(formData, field, value);
    });

    editMutation.mutate(formData);
    form.reset(data);
  }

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
      <div className="flex items-center justify-between max-w-[836px]">
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-lg font-semibold"
        >
          Personal Data
        </Heading>
        <Button
          variant="outline"
          onClick={handleEditClick}
          className={`flex gap-2 ${buttonValidation
            ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
            : "bg-white  text-black"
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

      <Form {...form}>
        <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col gap-12 w-full xl:w-fit '>
          <div className='grid grid-cols-1 xl:w-fit xl:grid-cols-2 gap-[35px] h-fit w-full'>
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
                        <div className="relative w-full">
                          {input.name === "phone_number" && (
                            <span className="absolute left-3 top-[26px] -translate-y-1/2 z-10 text-sm">
                              (+234)
                            </span>
                          )}
                          <Input
                            type="text"
                            disabled={!isEditable}
                            className={`bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] ${input.name === "phone_number" ? "pl-16" : ""}`}
                            placeholder={input.placeholder}
                            {...field}
                            value={
                              input.name === "phone_number"
                                ? (() => {
                                  let val = typeof field.value === 'string' ? field.value : "";
                                  if (val.startsWith('0')) val = val.slice(1);
                                  if (val.startsWith('234')) val = val.slice(3);
                                  return val;
                                })()
                                : typeof field.value === 'string'
                                  ? field.value
                                  : ""
                            }
                            onChange={(e) => {
                              let value = e.target.value;
                              if (value.startsWith('0')) {
                                value = value.slice(1);
                              }
                              if (value.startsWith('234')) value = value.slice(3);
                              if (value.startsWith('+234')) value = value.slice(4);
                              field.onChange(value);
                            }}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className='text-red-500' />
                      {(email && isValid === false && input.name === "email") && <span className='text-red-500 text-xs'>An employee with this email exists</span>}
                    </FormItem>
                  )}
                />) :

                input.type === "select" ? (
                  <FormField
                    key={i}
                    control={form.control}
                    name={input.name}
                    render={({ field }) => (
                      <FormItem className='xl:w-[400px] w-full h-fit'>
                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>{input.label}</FormLabel>
                        <Select
                          value={typeof field.value == 'string' ? field.value : ''}
                          onValueChange={(value) => {
                            field.onChange(value);
                          }}
                        >
                          <FormControl>
                            <SelectTrigger
                              disabled={!isEditable}
                              className='bg-[#F6F6F6]  py-[15px] px-5 focus:border-purple-600 w-full xl:w-[400px] h-[50px]'>
                              <SelectValue
                                placeholder={input.placeholder} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className='bg-white'>
                            {input.values?.map((value, i) => (
                              <SelectItem
                                className='uppercase'
                                key={i} value={value}>
                                {value}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className='text-xs text-red-500' />
                      </FormItem>
                    )}
                  />

                ) : (
                  <FormField
                    key={i}
                    control={form.control}
                    name={input.name}
                    render={({ field }) => (
                      <FormItem className='xl:w-[400px] w-full h-fit'>
                        <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Date of birth</FormLabel>
                        <DatePicker
                          orientation="landscape"
                          className="py-[15px] w-full xl:w-[400px]"
                          disabled={!isEditable}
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
                              '&:focus': {
                                borderColor: '#9333EA',
                              },
                              ...(isEditable
                                ? {
                                  border: '1px solid #E5E5E5',
                                }
                                : {
                                  border: 'none',
                                }),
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

                )
            ))}
            <FormField
              control={form.control}
              name='country'
              render={({ field }) => (
                <FormItem className="xl:w-[400px] w-full h-fit">
                  <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>Country</FormLabel>
                  <Input
                    type="text"
                    readOnly
                    className={`bg-[#F6F6F6] h-[50px] w-full xl:w-[400px]`}
                    {...field}
                    value={field.value}

                  />
                  {/* <Popover>
                    <PopoverTrigger asChild className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full xl:w-[400px] h-[50px]">
                      <Button
                        disabled={!isEditable}

                        variant="outline"
                        role="combobox"
                        className={cn(
                          "justify-between",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value || "Select Country..."}
                        <CaretSortIcon className="size-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full lg:w-[400px] p-0">
                      <Command>
                        <CommandInput placeholder="Search Country..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No country found.</CommandEmpty>
                          <CommandGroup>
                            {countries.map(country => (
                              <CommandItem
                                key={country.code2}
                                value={country.name}
                                onSelect={() => {
                                  form.setValue("country", country.name, { shouldDirty: true });
                                  form.setValue("state", "");
                                }}
                              >
                                {country.name}
                                <Check
                                  className={cn(
                                    "ml-auto",
                                    field.value === country.name ? "opacity-100" : "opacity-0"
                                  )}
                                />
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover> */}
                  <FormMessage className="text-xs text-red-500" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="state"
              render={({ field }) => {
                const selectedCountry = countries.find(country => country.name === "Nigeria");
                // selectedCountryName
                return (
                  <FormItem className="xl:w-[400px] w-full h-fit">
                    <FormLabel className='font-semibold text-sm text-[#1B1C1E]'>State</FormLabel>
                    <Popover>
                      <PopoverTrigger
                        asChild className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full xl:w-[400px] h-[50px]">
                        <Button
                          disabled={!isEditable}
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "justify-between",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value || "Select State..."}
                          <CaretSortIcon className="size-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full lg:w-[400px] p-0">
                        <Command>
                          <CommandInput placeholder="Search State..." className="h-9" />
                          <CommandList>
                            <CommandEmpty>No state found.</CommandEmpty>
                            <CommandGroup>
                              {selectedCountry?.states?.map(state => (
                                <CommandItem
                                  key={state.name}
                                  value={state.name}
                                  onSelect={() => {
                                    form.setValue("state", state.name, { shouldDirty: true });
                                  }}
                                >
                                  {state.name}
                                  <Check
                                    className={cn(
                                      "ml-auto",
                                      field.value === state.name ? "opacity-100" : "opacity-0"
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
                )
              }}
            />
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
    </div >



  );
};

export default PersonalDataForm;




