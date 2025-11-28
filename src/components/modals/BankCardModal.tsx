"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { bankCardData } from "@/schema/payroll.schema";
import Modal from "../ui/Modal";

interface SchedulePayrollTypes {
  isOpen: boolean;
  onClick: () => void;
  data?: string;
  update?: boolean;
}
const BankCardModal = ({
  isOpen,
  onClick,
  data,
  update,
}: SchedulePayrollTypes) => {
  const form = useForm<z.infer<typeof bankCardData>>({
    resolver: zodResolver(bankCardData),
    defaultValues: {
      card_number: "",
      date: "",
      cvv: "",
      pin: "",
    },
  });

  const onSubmit = () => { };
  // const generateId = () => { }

  return (
    <Modal isOpen={isOpen} onClose={onClick} title={"Add a Bank Card"}>
      <div className="px-8 pb-8">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="px-5 py-3 md:px-0 md:py-0 flex flex-col gap-12"
          >
            <div className="grid md:grid-cols-2 gap-[30px] h-fit w-full">
              <FormField
                control={form.control}
                name="card_number"
                render={({ field }) => (
                  <FormItem className="w-full h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      Card Number
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="h-[50px] w-full"
                        placeholder="0000 0000 0000 0000"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="w-full h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      Expiring Date
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        className="h-[50px] w-full"
                        placeholder="MM/YY"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cvv"
                render={({ field }) => (
                  <FormItem className="w-full h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      CVV
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="px-4 py-6 h-[50px] w-full"
                        placeholder="000"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 " />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pin"
                render={({ field }) => (
                  <FormItem className="w-full h-fit">
                    <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                      Pin
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="px-4 py-6 h-[50px] w-full"
                        placeholder="xxxx"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 " />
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

export default BankCardModal;
