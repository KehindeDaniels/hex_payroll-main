"use client";
import Loader from "@/components/_atoms/Loader";
import ConfirmationModal from "@/components/modals/ConfirmationModal";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { formSchemaAddEmployeeThree } from "@/schema/add-employee.schema";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { QueryKeys } from "@/utils/enums/query-keys-enums";
import { appendField } from "@/utils/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Dot, Download, Ellipsis, PencilLine, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { z } from "zod";
import Heading from "../../_atoms/Heading";
import { Button } from "../../ui/button";

type InputFieldNames = "offer_letter" | "contract_agreement" | "curriculum_vitae" | "cover_letter";

interface InputField {
  name: InputFieldNames;
  title: string;
}

const DocumentsForm = ({ employee }: { employee: any }) => {
  const [isEditable, setIsEditable] = useState(false);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('')
  const formRef = useRef<HTMLFormElement>(null);
  const { id, documents } = employee;
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const form = useForm<z.infer<typeof formSchemaAddEmployeeThree>>({
    resolver: zodResolver(formSchemaAddEmployeeThree),
    defaultValues: {
      offer_letter: undefined,
      contract_agreement: undefined,
      curriculum_vitae: undefined,
      cover_letter: undefined
    },
  })
  const buttonValidation = isEditable && form.formState.isDirty

  const inputFieldConfig: InputField[] = [
    { name: "offer_letter", title: "Offer Letter", },
    { name: "contract_agreement", title: "Contract Agreement", },
    { name: "curriculum_vitae", title: "Curriculum Vitae", },
    { name: "cover_letter", title: "Cover Letter", },
  ];

  // Map input fields to documents array
  const inputs = inputFieldConfig.map((field) => {
    const matchedDoc = documents.find((doc: any) => doc.title === field.title) || {};

    let doc_type: string;
    switch (matchedDoc.document_type) {
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        doc_type = "Word";
        break;
      case 'application/pdf':
        doc_type = "PDF";
        break;
      default:
        doc_type = "Unknown";
    }

    return {
      name: field.name,
      title: field.title,
      file_name: matchedDoc?.file_name || "",
      path: matchedDoc?.document_path || "",
      created_at: matchedDoc?.created_at,
      document_type: doc_type,
      size: matchedDoc.file_size,
      url: matchedDoc.document_url
    };
  });

  const handleReset = () => {
    form.reset(employee);
    setIsEditable(false);
    setOpen(false)
  }

  //Document Query
  const documentId = documents.find((doc: any) => (doc.title === title))?.id

  //Document Upload
  const deleteMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.EMPLOYEE_DOCUMENTS}/${documentId}`,
    method: "delete",
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.EMPLOYEE],
        refetchType: "all",
      })
      toast({
        variant: "success",
        title: "Document deleted!",
      })
      // setOpen(false)
    },
  });


  const documentMutation = useMutationRequest({
    endpoint: `${ApiEndpoints.EMPLOYEE_DOCUMENTS}/?employee_id=${id}`,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.EMPLOYEE],
        refetchType: "all",
      })
      toast({
        variant: "success",
        title: "Employee details updated!",
      })
      setOpen(false)
    },
  });

  function onSubmit(data: z.infer<typeof formSchemaAddEmployeeThree>) {
    setIsEditable(false)
    const { dirtyFields } = form.formState;
    const formData = new FormData();

    // Iterate over dirty fields
    Object.keys(dirtyFields).forEach((field) => {
      const value = data[field as keyof typeof data];

      const matchingField = inputFieldConfig.find(
        (input) => input.name === field
      );

      appendField(formData, "title", matchingField?.title);
      appendField(formData, "file", value);
    });
    documentMutation.mutate(formData);
    form.reset(data);
  }

  function formatSize(sizeInBytes: number) {
    const kilobytes = sizeInBytes / 1024; // Convert bytes to kilobytes
    if (kilobytes >= 1024) {
      const megabytes = kilobytes / 1024; // Convert kilobytes to megabytes
      return `${megabytes.toFixed(2)} MB`;
    }
    return `${kilobytes.toFixed(2)} KB`;
  }

  const downloadFile = (title: string, url: string) => {
    setTitle(title)

    const link = document.createElement("a");
    link.href = url
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.download = inputs.find((input) => input.title === title)?.file_name
    link.click();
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

  return (
    <div className="flex flex-col w-full gap-6 shadow-md px-6 py-[30px] pb-[71px] h-full">
      <div className="flex items-center justify-between max-w-[836px]">
        <Heading
          size="sm"
          alignment="left"
          as="h3"
          className="text-lg font-semibold"
        >
          Documents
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
        <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className='md:px-0 md:py-0 flex flex-col gap-12 max-w-[836px]'>
          <div className='flex flex-col gap-[35px] h-fit w-full max-w-[836px]'>
            {inputs.map((input, i) => (
              <div key={i} className={`flex px-2 justify-between items-center w-full ${isEditable ? "bg-slate-100" : ""}`}>
                <div className="flex gap-4">
                  <div className="rounded-[8px] shadow-sm flex justify-center items-center font-semibold text-gray-600">
                    {input.document_type}
                  </div>

                  <div className="flex flex-col justify-center">
                    <div className="text-base text-gray-500">{input.title}</div>
                    <div className="text-sm text-gray-500">{input.created_at ? "Added" + " " + format(input.created_at, "PPP") : "No file added"}</div>
                  </div>
                </div>
                <Drawer key={i}>
                  <DrawerTrigger
                    disabled={!isEditable}
                    // bg-[#F6F6F6]
                    className={`${isEditable ? "hover:bg-gray-200" : "bg-gray-50"}  rounded-[8px] h-[50px] flex flex-col justify-center items-start px-4`}
                  >
                    <Ellipsis className="text-gray-500" />
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader className="p-4 flex justify-center">
                      <DrawerTitle className="text-2xl text-[#1B1C1E]">{input.file_name}</DrawerTitle>
                      <DrawerDescription></DrawerDescription>
                    </DrawerHeader>

                    <section className="w-full flex flex-col gap-5 items-center justify-center">
                      <div className=" flex gap-2 items-center">
                        <div className="text-base text-[#1B1C1E]">{input.created_at ? format(input.created_at, "PPP") : "No file Added"}</div>
                        <Dot />
                        <div className="text-base text-[#1B1C1E]">{input.size ? formatSize(input.size) : '0 MB'}</div>
                      </div>

                      <div>

                        <div className="flex gap-10 items-center">

                          <div className="relative flex gap-2 items-center cursor-pointer">
                            <Button
                              type="button"
                              variant="outline"
                              className="relative flex gap-2 justify-center items-center cursor-pointer">
                              <Upload className="size-4 text-gray-500 cursor-pointer" />
                              <p>Edit</p>
                              {/* {(input?.value?.name || field?.value?.[0]?.name)  (
                                <p className="text-xs text-gray-500 mt-1">
                                  Selected file: {form.getValues(input.name)?.value?.[0]?.name}
                                </p>
                              )} */}
                              <FormField
                                key={input.title}
                                control={form.control}
                                name={input.name}
                                render={({ field }) => (
                                  <FormItem className="bg-transparent absolute">
                                    <FormControl>
                                      <Input
                                        hidden
                                        type="file"
                                        className="opacity-0 cursor-pointer h-5"
                                        onChange={(e) => {
                                          if (e.target.files) {
                                            field.onChange(e.target.files);
                                          }
                                        }}
                                        name={field.name}
                                        ref={field.ref}
                                      />
                                    </FormControl>

                                    <FormMessage className='text-red-500' />
                                  </FormItem>
                                )}
                              />
                            </Button>
                          </div>


                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => downloadFile(input.title, input.url)}
                            className="flex gap-2 items-center cursor-pointer">
                            <Download className="size-4 text-gray-500" />
                            <span className="text-sm font-semibold">Download</span>
                          </Button>


                          <Button
                            type="button"
                            variant="destructive"
                            onClick={() => {
                              setTitle(input.title)
                              deleteMutation.mutate({})
                            }}
                            className="w-24 flex gap-2 items-center cursor-pointer">
                            {deleteMutation.isPending ? <Loader /> :
                              <>
                                <Trash2 className="size-4 " />
                                <span className="text-sm font-semibold">Delete</span>
                              </>
                            }

                          </Button>

                        </div>
                      </div>
                    </section>



                    <DrawerFooter>
                      <DrawerClose>
                        <Button variant="outline">Cancel</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>
            ))}
          </div>

          <ConfirmationModal
            open={open}
            setOpen={setOpen}
            formRef={formRef}
            handleReset={handleReset}
            isPending={documentMutation.isPending}
          />

        </form>
      </Form>

    </div>
  );
};

export default DocumentsForm;
