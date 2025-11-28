"use client";
import {
  GoogleButton,
  GradientButton,
} from "@/components/_atoms/GradientButton";
import { useGlobalStore } from "@/stores/global-store";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { formSchemaSignupOne } from "@/schema/signup.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import TabDivider from "../../_atoms/TabDivider";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import { Input } from "../../ui/input";

type TabOneProps = {
  setTab: (tab: number) => void;
  tab: number;
};

const TabOne = ({ setTab, tab }: TabOneProps) => {
  const { email, name } = useGlobalStore((state) => state.signupState);
  const updateState = useGlobalStore((state) => state.updateState);

  const handleGoogleSignUp = () => {
    const url = process.env.NEXT_PUBLIC_GOOGLE_CALLBACK_URL_SIGN_UP!;
    window.location.href = url;
  };

  const form = useForm<z.infer<typeof formSchemaSignupOne>>({
    resolver: zodResolver(formSchemaSignupOne),
    defaultValues: {
      name,
      email,
    },
  });

  function onSubmit(values: z.infer<typeof formSchemaSignupOne>) {
    updateState("signupState", {
      name: values.name,
      email: values.email,
    });
    setTab(tab + 1);
  }

  return (
    <section className="pt-28 px-[159px] h-full flex justify-center">
      <div className="w-fit h-fit">
        <p className="text-[22px] w-fit mb-10 font-semibold capitalize">
          Hey, Let&apos;s get you started &#128075;
        </p>
        <TabDivider tab={tab} />

        <Form {...form}>
          <form
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-11 h-fit w-[401px]"
          >
            <div className="flex flex-col gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="h-fit">
                    <FormLabel className="font-semibold h-6">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="h-[50px] w-[400px]"
                        placeholder="Enter your full name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="h-[82px]">
                    <FormLabel className="font-semibold h-6">Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        className="px-4 py-6 h-[50px] w-[400px]"
                        placeholder="Enter your email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 " />
                  </FormItem>
                )}
              />
            </div>

            <div className="mt-11 flex flex-col w-[400px] h-[154px] gap-4 items-center">
              <GradientButton
                type="submit"
                className="font-supreme h-[50px] w-[400px]"
              >
                Next
              </GradientButton>
              <p className="font-supreme text-center h-[22px] w-[400px]">Or</p>
              <GoogleButton
                onClick={handleGoogleSignUp}
                className="flex items-center"
              >
                <Image
                  alt=""
                  src="/google.svg"
                  width={25}
                  height={25}
                  priority
                />
                <p className="font-supreme text-[14px] tracking-[0.1px]">
                  Sign up with Google
                </p>
              </GoogleButton>
            </div>

            <div className="mt-11 text-[#1B1C1E] text-base font-semibold text-center w-[400px]">
              Already have have an account?
              <Link
                href={AppRoutes.LOGIN}
                className="ml-1 bg-gradient-to-r from-[#890BFF] via-[#AB26FB] to-[#E761F6] bg-clip-text text-transparent"
                // className="ml-1 bg-gradient-to-r from-[#004953] via-[#00777e] to-[#00bfc5] bg-clip-text text-transparent"
              >
                Sign in
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
};

export default TabOne;
