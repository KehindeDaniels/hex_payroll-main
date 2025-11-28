"use client";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useGlobalStore } from "@/stores/global-store";
import { formSchemaAddEmployeeFive } from "@/schema/add-employee.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { PencilLine } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { z } from "zod";
import Heading from "../../_atoms/Heading";
import { Button } from "../../ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { appendField } from "@/utils/helpers";
import ConfirmationModal from "@/components/modals/ConfirmationModal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const NextOfKinForm = ({ employee }: { employee: any }) => {
  const [isEditable, setIsEditable] = useState(false);
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null);


  const { id, next_of_kin_name, next_of_kin_phone, next_of_kin_address, next_of_kin_relationship } = employee

  const form = useForm<z.infer<typeof formSchemaAddEmployeeFive>>({
    resolver: zodResolver(formSchemaAddEmployeeFive),
    defaultValues: {
      next_of_kin_name,
      next_of_kin_phone,
      next_of_kin_address,
      next_of_kin_relationship
    },
  })
  const buttonValidation = isEditable && form.formState.isDirty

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

  function onSubmit(data: z.infer<typeof formSchemaAddEmployeeFive>) {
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
          Next of Kin
        </Heading>
        <Button
          variant="outline"
          onClick={handleEditClick}
          className={`flex gap-2 ${buttonValidation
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
      <Form {...form}>
        <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col gap-12 xl:w-[836px]'>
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
                          disabled={!isEditable}
                          className={`bg-[#F6F6F6] h-[50px] w-full xl:w-[400px] ${input.name === "next_of_kin_phone" ? "pl-16" : ""}`}
                          placeholder={input.placeholder}
                          {...field}
                          value={
                            input.name === "next_of_kin_phone"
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
                      <SelectTrigger disabled={!isEditable}
                        className='w-[400px] h-[50px]'>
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

export default NextOfKinForm;
