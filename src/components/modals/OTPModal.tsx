"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../ui/button";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { useState } from "react";

import { bankCardData } from "@/schema/payroll.schema";
import Modal from "../ui/Modal";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";

interface SchedulePayrollTypes {
  isOpen: boolean;
  onClick: () => void;
  data?: string;
  update?: boolean;
}
const OTPModal = ({ isOpen, onClick, data, update }: SchedulePayrollTypes) => {
  const [rememberMe, setRememberMe] = useState(false);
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
    <Modal isOpen={isOpen} onClose={onClick} title={"OTP"}>
      <div className="px-8 pb-8 py-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="px-5 py-3 md:px-0 md:py-0 flex flex-col gap-12"
          >
            <div className="flex flex-col justify-center items-center gap-[30px] h-fit w-full">
              <p>Enter OTP sent to +23481*****883</p>
              <div className="max-w-[24rem] w-full">
                <FormField
                  control={form.control}
                  name="card_number"
                  render={({ field }) => (
                    <FormItem className="w-full h-fit">
                      <FormControl>
                        <Input
                          type="text"
                          className="h-[50px] w-full"
                          placeholder="2323"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-500" />
                    </FormItem>
                  )}
                />
              </div>
              <button className="flex gap-4 items-center justify-center text-purple-500 font-semibold  transition duration-300">
                <span>Resend</span>
              </button>
            </div>
            <div className="w-full flex justify-center items-center">
              <button className="flex gap-4 items-center justify-center w-[318px] h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition duration-300">
                <IoIosCheckmarkCircleOutline fontSize={24} />
                <span>Confirm</span>
              </button>
            </div>
          </form>
        </Form>
      </div>
    </Modal>
  );
};

export default OTPModal;
