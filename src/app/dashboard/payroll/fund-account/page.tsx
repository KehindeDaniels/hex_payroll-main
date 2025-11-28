"use client";
import Loader from "@/components/_atoms/Loader";
import BankCardModal from "@/components/modals/BankCardModal";
import BindAccount from "@/components/modals/BindAccount";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { useMutationRequest } from "@/hooks/useMutateData";
import { fundAccountData } from "@/schema/payroll.schema";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaArrowLeftLong, FaChevronRight } from "react-icons/fa6";
import { z } from "zod";


type Props = {};

const Page = (props: Props) => {
  const [isBankCard, setIsBankCard] = useState(false);
  const [isBankAccount, setIsBankAccount] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<any>(null);
  const form = useForm<z.infer<typeof fundAccountData>>({
    resolver: zodResolver(fundAccountData),
    defaultValues: {
      amount: undefined,
    },
  });
  const router = useRouter();
  const paystackMutation = useMutationRequest({
    endpoint: ApiEndpoints.PAYSTACK,
    onSuccess: (response) => {
      toast({
        variant: "success",
        title: "Payment Initiated",
        description: "You will be redirected to the payment page.",
      });
      router.push(response.data.authorization_url);
    },
  });

  const paymentMethods = [
    // {
    //   id: 1,
    //   bankName: "Guarantee Trust Bank",
    //   lastDigits: "5199 **** 9898",
    //   label: "Card",
    //   iconUrl: "/GTBank_logo.svg", // Replace with actual logo path
    // },
    // {
    //   id: 2,
    //   bankName: "Polaris Bank",
    //   lastDigits: "20****26",
    //   label: "Bank Account",
    //   iconUrl: "/polaris.svg", // Replace with actual logo path
    // },
    // {
    //   id: 3,
    //   bankName: "Paypal",
    //   label: "",
    //   iconUrl: "/paypal.svg", // Replace with actual logo path
    // },
    // {
    //   id: 4,
    //   bankName: "Stripe",
    //   label: "",
    //   iconUrl: "/stripe.svg", // Replace with actual logo path
    // },
    {
      id: 5,
      bankName: "Paystack",
      label: "",
      iconUrl: "/paystack.svg", // Replace with actual logo path
    },
  ];

  const onSubmit = () => {
    if (selectedMethod?.id === 5) {
      paystackMutation.mutate({
        amount: Number(form.getValues().amount),
      });
    }
  };

  return (
    <div className="flex flex-col p-8 justify-center items-center">
      <div className="w-full flex justify-start items-center gap-8 text-3xl cursor-pointer">
        <FaArrowLeftLong onClick={() => router.back()} />
        <p>Fund Account</p>
      </div>
      <div className="p-4 flex justify-center items-center w-full mt-6">
        <div className="p-12 bg-white rounded-lg shadow-lg w-full max-w-[50rem]">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="px-5 py-3 md:px-0 md:py-0 flex flex-col gap-12"
            >
              <div className="flex justify-start items-center w-full">
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem className="w-full h-fit">
                      <FormLabel className="font-semibold text-sm text-[#1B1C1E]">
                        Enter Amount
                      </FormLabel>
                      <FormControl>
                        <div className="relative w-full">
                          <span className="absolute left-3 top-[26px] -translate-y-1/2 z-10 text-sm">
                            ₦
                          </span>
                          <Input
                            type="text"
                            className="px-4 py-6 h-[50px] w-full pl-6"
                            // placeholder="N300,000"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage className="text-red-500 " />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-2 justify-start items-start w-full">
                <h2 className="font-semibold text-gray-700">Select Method</h2>
                <div className="space-y-4 w-full">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method)}
                      className="flex w-full items-center h-[84px] justify-between bg-white p-4 rounded-lg border hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center  space-x-4">
                        <Image
                          height={50}
                          width={50}
                          src={method.iconUrl}
                          alt={`${method.bankName} logo`}
                          className="w-[50px] h-[50px] border rounded-full"
                        />
                        <div>
                          <h3 className="text-sm font-medium text-gray-800">
                            {method.bankName}
                          </h3>
                          {/* {method.lastDigits && (
                            <p className="text-sm text-gray-600">
                              {method.lastDigits}
                            </p>
                          )} */}
                        </div>
                        {method.label && (
                          <span className="ml-2 px-2 py-1 text-xs text-[#1B1C1E] bg-[#DAB3FF] rounded-md">
                            {method.label}
                          </span>
                        )}
                      </div>
                      {paystackMutation.isPending ? <div><Loader /></div> : <FaChevronRight className="text-gray-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* <div className="flex justify-start items-center gap-8">
                <button
                  type="button"
                  onClick={() => setIsBankCard(true)}
                  className="border rounded-md text-sm px-8 h-[50px] font-medium p-4 flex justify-center items-center"
                >
                  Add New Card
                </button>
                <button
                  type="button"
                  onClick={() => setIsBankAccount(true)}
                  className="border rounded-md text-sm px-8 h-[50px] font-medium p-4 flex justify-center items-center"
                >
                  Bind a New Account
                </button>
              </div> */}
            </form>
          </Form>
        </div>
      </div>
      <BankCardModal isOpen={isBankCard} onClick={() => setIsBankCard(false)} />
      <BindAccount
        isOpen={isBankAccount}
        onClick={() => setIsBankAccount(false)}
      />
    </div>
  );
};

export default Page;
