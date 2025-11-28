"use client";
import { useMutationRequest } from "@/hooks/useMutateData";
import { useGlobalStore } from "@/stores/global-store";
import {
  baseFormSchemaRegister,
  formSchemaSignupThree,
} from "@/schema/signup.schema";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeClosedIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { GradientButton } from "../../_atoms/GradientButton";
import Loader from "../../_atoms/Loader";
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

type FormTypeRegister = z.infer<typeof baseFormSchemaRegister>;

type TabThreeProps = {
  setTab: (tab: number) => void;
  tab: number;
};

const TabThree = ({ setTab, tab }: TabThreeProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { updateState, signupState } = useGlobalStore((state) => state);
  const { password, confirm_password } = useGlobalStore(
    (state) => state.signupState
  );
  const { name, email, website, company_name, industry } = signupState;

  const form = useForm<z.infer<typeof formSchemaSignupThree>>({
    resolver: zodResolver(formSchemaSignupThree),
    defaultValues: {
      password,
      confirm_password,
    },
  });

  const signupMutation = useMutationRequest<FormTypeRegister>({
    endpoint: ApiEndpoints.SIGNUP,
    onSuccess: (response) => {
      updateState("verifyEmailState", { email });
      router.push(AppRoutes.VERIFY_EMAIL);
      toast.info("Verify your email to continue", {
        description: `Otp sent to ${response.data.user.email}`,
      });
    },
  });

  function onSubmit(values: z.infer<typeof formSchemaSignupThree>) {
    updateState("signupState", {
      password: values.password,
      confirm_password: values.confirm_password,
    });

    const signupData = {
      name,
      email,
      website,
      company_name,
      industry,
      password: values.password,
    };
    signupMutation.mutate(signupData);
  }

  return (
    <section className="pt-28 px-[159px] h-full flex justify-center">
      <div className="w-fit h-fit">
        <p className="text-[22px] w-fit mb-10 font-semibold">
          There you go, Welcome Onboard &#128522;
        </p>
        <TabDivider tab={tab} />
        <div
          className="w-[400px] mt-6 :hover cursor-pointer"
          onClick={() => setTab(tab - 1)}
        >
          <Image alt="" src="/backButton.svg" width={40} height={40} priority />
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-6 h-fit w-[401px]"
          >
            <div className="flex flex-col gap-6 h-fit w-[400px]">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="h-fit">
                    <FormLabel className="font-semibold">Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          className="px-4 py-6 h-[50px] w-[400px]"
                          placeholder="Enter your password"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-5 top-[50%] transform -translate-y-1/2"
                        >
                          {showPassword ? (
                            <EyeClosedIcon className="h-5 w-5 text-gray-500" />
                          ) : (
                            <EyeOpenIcon className="h-5 w-5 text-gray-500" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 " />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirm_password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">
                      Confirm Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          className="px-4 py-6 h-[50px] w-[400px]"
                          placeholder="Re-enter your password"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-5 top-[50%] transform -translate-y-1/2"
                        >
                          {showPassword ? (
                            <EyeClosedIcon className="h-5 w-5 text-gray-500" />
                          ) : (
                            <EyeOpenIcon className="h-5 w-5 text-gray-500" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 " />
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-11 flex flex-col w-[400px] items-center">
              <GradientButton
                type="submit"
                className="font-supreme h-[50px] w-[400px]"
              >
                {signupMutation.isPending ? <Loader /> : "Finish"}
              </GradientButton>
            </div>

            <div className="mt-11 text-[#1B1C1E] text-base font-semibold text-center w-[400px]">
              Already have an account?
              <Link
                href={AppRoutes.LOGIN}
                className=" underline ml-1 bg-gradient-to-r from-[#890BFF] via-[#AB26FB] to-[#E761F6] bg-clip-text text-transparent"
              // className="underline ml-1 bg-gradient-to-r from-[#004953] via-[#00777e] to-[#00bfc5] bg-clip-text text-transparent"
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

export default TabThree;
