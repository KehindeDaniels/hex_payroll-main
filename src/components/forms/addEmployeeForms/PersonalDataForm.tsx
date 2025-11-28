import { GradientButton } from "@/components/_atoms/GradientButton";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { countries } from "@/data/countries";
import { cn } from "@/lib/utils";
import { useGlobalStore } from "@/stores/global-store";
import { formSchemaAddEmployeeOne } from "@/schema/add-employee.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "@mui/x-date-pickers";
import { CaretSortIcon } from "@radix-ui/react-icons";
import { ArrowRightIcon, Check, Upload } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import ProfileUpload from "@/components/svg/ProfileUpload";
import { useValidateEmail } from "@/services/queries";
import { toast } from "sonner";
import AddressAutocomplete from "./AddressAutocomplete";

type Props = {
  tab: number;
  setTab: (tab: number) => void;
};

const PersonalDataForm = ({ tab, setTab }: Props) => {
  const updateState = useGlobalStore((state) => state.updateState);
  const addEmployeeState = useGlobalStore((state) => state.addEmployeeState);
  const {
    photo_preview,
    employee_photo,
    first_name,
    last_name,
    date_of_birth,
    email,
    phone_number,
    address,
    gender,
    country,
    state,
  } = addEmployeeState;

  const form = useForm<z.infer<typeof formSchemaAddEmployeeOne>>({
    resolver: zodResolver(formSchemaAddEmployeeOne),
    defaultValues: {
      employee_photo,
      first_name,
      last_name,
      date_of_birth,
      email,
      phone_number,
      address,
      gender,
      country: "Nigeria",
      state,
    },
  });

  const selectedCountryCode = useWatch({
    control: form.control,
    name: "country",
    defaultValue: "",
  });

  type InputFieldNames =
    | "first_name"
    | "last_name"
    | "phone_number"
    | "email"
    | "date_of_birth"
    | "address"
    | "gender"
    | "country"
    | "state";

  const inputs: {
    name: InputFieldNames;
    label: string;
    placeholder: string;
    type?: "select" | "date" | "autocomplete";
    values?: string[];
  }[] = [
      {
        name: "first_name",
        label: "First Name",
        placeholder: "Jane",
      },
      {
        name: "last_name",
        label: "Last Name",
        placeholder: "Doe",
      },
      {
        name: "date_of_birth",
        label: "Date of Birth",
        type: "date",
        placeholder: "Pick a date",
      },
      {
        name: "email",
        label: "Email",
        placeholder: "jane@Doe.com",
      },
      {
        name: "phone_number",
        label: "Phone Number",
        placeholder: "8123456789",
      },
      {
        name: "address",
        label: "Address",
        placeholder: "13, Golla street, Ikeja, Lagos",
      },

      {
        name: "gender",
        label: "Gender",
        placeholder: "Select Gender",
        type: "select",
        values: ["MALE", "FEMALE"],
      },
    ];

  const validEmail = useWatch({
    control: form.control,
    name: "email",
  });

  const { data: isExists, refetch: refetchEmail } = useValidateEmail(validEmail);

  useEffect(() => {
    if (!validEmail) return;
    const handler = setTimeout(() => {
      refetchEmail();
    }, 1000);
    return () => clearTimeout(handler);
  }, [validEmail]);


  useEffect(() => {
    return () => {
      if (photo_preview) {
        URL.revokeObjectURL(photo_preview);
      }
    };
  }, [photo_preview]);

  function onSubmit(values: z.infer<typeof formSchemaAddEmployeeOne>) {
    if (isExists.data) {
      toast.error("An employee with this email exists")
      return
    }
    updateState("addEmployeeState", {
      employee_photo: values.employee_photo,
      first_name: values.first_name,
      last_name: values.last_name,
      email: values.email,
      phone_number: values.phone_number,
      date_of_birth: values.date_of_birth,
      address: values.address,
      gender: values.gender,
      country: values.country,
      state: values.state,
    });
    setTab(tab + 1);
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="md:px-0 md:py-0 flex flex-col gap-12 w-full xl:w-fit "
      >
        <div className="cursor-pointer relative size-[100px] flex justify-center items-center rounded-full bg-[#F6F6F6]">
          {/* Conditional image rendering */}
          {photo_preview ? (
            <Image
              width={100}
              height={100}
              src={photo_preview}
              alt="Profile Preview"
              className="size-[100px] rounded-full object-cover"
            />
          ) : (
            <ProfileUpload />
          )}

          <FormField
            control={form.control}
            name="employee_photo"
            render={({ field }) => (
              <FormItem className="bg-transparent size-[100px] rounded-full absolute">
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    className="size-[100px] opacity-0 rounded-full cursor-pointer"
                    onChange={(e) => {
                      const files = e.target.files; // Get FileList
                      if (files && files.length > 0) {
                        const fileArray = Array.from(files);
                        field.onChange(fileArray);
                        updateState("addEmployeeState", {
                          photo_preview: URL.createObjectURL(fileArray[0]),
                        });
                      }
                    }}
                    name={field.name}
                    ref={field.ref}
                  />
                </FormControl>
                <FormMessage className="text-red-500 w-[250px]" />
                {!photo_preview && (
                  <p className="mt-[8px] text-dark-200 text-[14px] font-[500]">
                    Profile Picture
                  </p>
                )}
              </FormItem>
            )}
          />
        </div>

        <div className="mt-[30px] flex flex-col xl:w-fit xl:grid xl:grid-cols-2 gap-x-[35px] gap-y-[24px] h-fit w-full">
          {inputs.map((input, i) =>
            !input.type ? (
              <FormField
                key={i}
                control={form.control}
                name={input.name}
                render={({ field }) => (
                  <FormItem className="w-full xl:w-[400px] h-fit">
                    <FormLabel className="font-[500] text-[14px] text-dark-200">
                      {input.label}
                    </FormLabel>
                    <FormControl>
                      <div className="relative w-full">
                        {input.name === "phone_number" && (
                          <span className="absolute left-3 top-[25px] -translate-y-1/2 z-10 text-[14px] font-supreme">
                            (+234)
                          </span>
                        )}
                        <Input
                          type="text"
                          className={`bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] text-[14px] font-[300] font-supreme text-dark-200 focus:!outline-none focus:!border-none !border-none focus:!ring-0 ${input.name === "phone_number" ? "pl-16" : ""
                            }`}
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
                    <FormMessage className="text-red-500" />
                    {/* {(email && isExists === false && input.name === "email") && <span className='text-red-500 text-xs'>An employee with this email exists</span>} */}
                  </FormItem>
                )}
              />
            ) : input.type === "select" ? (
              <FormField
                key={i}
                control={form.control}
                name={input.name}
                render={({ field }) => (
                  <FormItem className="xl:w-[400px] w-full h-fit">
                    <FormLabel className="font-[500] text-[14px] text-dark-200">
                      {input.label}
                    </FormLabel>
                    <Select
                      defaultValue={
                        typeof field.value === "string" ? field.value : ""
                      }
                      onValueChange={(value) => {
                        field.onChange(value);
                      }}
                    >
                      <FormControl>
                        <SelectTrigger className="bg-[#F6F6F6] py-[15px] px-5 text-[14px] font-[300] font-supreme text-dark-200 focus:!outline-none focus:!border-none !border-none focus:!ring-0 w-full xl:w-[400px] h-[50px]">
                          <SelectValue placeholder={input.placeholder} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-white">
                        {input.values?.map((value, i) => (
                          <SelectItem className="" key={i} value={value}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />
            ) : input.type === "date" ? (
              <FormField
                key={i}
                control={form.control}
                name={input.name}
                render={({ field }) => (
                  <FormItem className="xl:w-[400px] w-full h-fit">
                    <FormLabel className="text-[14px] font-[500] text-dark-200">
                      Date of birth
                    </FormLabel>
                    <DatePicker
                      orientation="landscape"
                      className="py-[15px] w-full xl:w-[400px] text-[14px] font-[300] font-supreme text-dark-200 focus:!outline-none"
                      value={field.value ? new Date(field.value) : null}
                      sx={{
                        "& .MuiInputBase-root": {
                          color: "#1B1C1E",
                          borderRadius: "8px",
                          height: 50,
                          fontFamily: "Supreme",
                          fontSize: 14,
                          backgroundColor: "#F6F6F6",
                          borderColor: "gray",
                          borderWidth: 0,
                          "&:focus": {
                            // borderColor: "#9333ea",
                            border: "none",
                          },
                        },
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "transparent",
                        },
                        "& .MuiInputBase-input": {
                          fontSize: 14,
                          color: "#1B1C1E",
                          fontWeight: "300",
                          outline: "none",
                          border: "none",
                          "&:focus": {
                            border: "none",
                            outline: "none",
                          },
                          "&:hover": {
                            border: "none",
                            outline: "none",
                          },
                        },
                      }}
                      onChange={(date: any) => field.onChange(date)}
                    />

                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
            ) : input.type === "autocomplete" ? (
              <FormField
                key={i}
                control={form.control}
                name={input.name}
                render={({ field }) => (
                  <FormItem className="w-full xl:w-[400px] h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      {input.label}
                    </FormLabel>
                    <FormControl>
                      <AddressAutocomplete
                        value={
                          typeof field.value === "string" ? field.value : ""
                        }
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
            ) : null
          )}
          {/* Inputs grid */}

          {/* Country (read-only) */}
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="xl:w-[400px] w-full h-fit">
                <FormLabel className="font-[500] text-sm text-dark-200">
                  Country
                </FormLabel>
                <Input
                  type="text"
                  readOnly
                  className="bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] border-none shadow-none focus:!outline-none focus-visible:!border-none focus-visible:!ring-0 "
                  {...field}
                  value={field.value}
                />
                {/* <Popover>
                                    <PopoverTrigger
                                        asChild className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full xl:w-[400px] h-[50px]">
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            className={cn(
                                                "justify-between",
                                                !field.value && "text-muted-foreground"
                                            )}
                                        >
                                            {field.value
                                                ? countries.find((country) => country.name === field.value)?.name
                                                : "Select Country..."}
                                            <CaretSortIcon className="size-4 opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className=" w-full lg:w-[400px] p-0">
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
                                                                form.setValue("country", "Nigeria", { shouldDirty: true })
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
              const selectedCountry = countries.find(
                (country) => country.name === "Nigeria"
              );

              return (
                <FormItem className="xl:w-[400px] w-full h-fit">
                  <FormLabel className="text-[14px] font-[500] text-dark-200 ">
                    State
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger
                      asChild
                      className="bg-[#F6F6F6] py-[15px] px-5 focus:border-purple-600 w-full xl:w-[400px] h-[50px]"
                    >
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "text-[14px] font-[300] font-supreme justify-between border-none shadow-none focus:!outline-none focus-visible:!border-none focus-visible:!ring-0",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? selectedCountry?.states.find(
                            (state) => state.name === field.value
                          )?.name
                          : "Select State..."}
                        <CaretSortIcon className="size-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full lg:w-[400px] p-0">
                      <Command>
                        <CommandInput
                          placeholder="Search State..."
                          className="h-9 text-[14px] font-[300] font-supreme"
                        />
                        <CommandList>
                          <CommandEmpty className="p-4 text-[14px] font-[300] font-supreme">
                            No state found.
                          </CommandEmpty>
                          <CommandGroup>
                            {selectedCountry?.states.map((state) => (
                              <CommandItem
                                key={state.code}
                                value={state.name}
                                onSelect={() => {
                                  field.onChange(state.name);
                                  form.setValue("state", state.name, {
                                    shouldDirty: true,
                                  });
                                }}
                                className="text-[14px] font-[300] font-supreme"
                              >
                                {state.name}
                                <Check
                                  className={cn(
                                    "ml-auto",
                                    field.value === state.name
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
                  <FormMessage className="text-xs text-red-500" />
                </FormItem>
              );
            }}
          />
        </div>
        <div className="xl:w-[835px] mt-[34px] mb-[39px] flex sm:justify-end justify-center w-full">
          <Button
            type="submit"
            className="w-full sm:w-[181px] h-[48px] gap-[8px] hover:gap-[15px] py-[12px] flex justify-center items-center font-supreme font-[300] text-[16px] leading-[24px] tracking-[0.5px] text-white bg-primary-600 transition-all hover:bg-primary-600/80 "
          >
            <ArrowRightIcon className="size-4" />
            Next
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default PersonalDataForm;