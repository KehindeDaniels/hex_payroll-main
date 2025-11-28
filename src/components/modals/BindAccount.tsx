"use client";
import { bankAccountData } from "@/schema/payroll.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "../ui/form";
import { Input } from "../ui/input";
import Modal from "../ui/Modal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface SchedulePayrollTypes {
  isOpen: boolean;
  onClick: () => void;
  data?: string;
}
const BindAccount = ({ isOpen, onClick, data }: SchedulePayrollTypes) => {
  const [rememberMe, setRememberMe] = useState(false);
  const form = useForm<z.infer<typeof bankAccountData>>({
    resolver: zodResolver(bankAccountData),
    defaultValues: {
      bank: "",
      account: "",
    },
  });

  const onSubmit = () => { };
  // const generateId = () => { }

  return (
    <Modal isOpen={isOpen} onClose={onClick} title={"Bind a New Bank Account"}>
      <div className="px-8 pb-8 pt-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="px-5 py-3 md:px-0 md:py-0 flex flex-col gap-12"
          >
            <div className="grid md:grid-cols-2 gap-[30px] h-fit w-full">
              <FormField
                control={form.control}
                name="bank"
                render={({ field }) => (
                  <FormItem className="w-full h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      Select Bank
                    </FormLabel>

                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full h-[50px]">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-white">
                        <SelectItem value="OTHERS">Others</SelectItem>
                      </SelectContent>
                    </Select>

                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="account"
                render={({ field }) => (
                  <FormItem className="w-full h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      Enter Bank Account
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="h-[50px] w-full"
                        placeholder="0123456789"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full flex justify-center items-center">
              <button className="flex gap-4 items-center justify-center w-[318px] h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition duration-300">
                <span>Next</span>
              </button>
            </div>
          </form>
        </Form>
      </div>
    </Modal>
  );
};

export default BindAccount;
