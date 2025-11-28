"use client";
import {
  GoogleButton,
  GradientButton,
} from "@/components/_atoms/GradientButton";
import Loader from "@/components/_atoms/Loader";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useMutationRequest } from "@/hooks/useMutateData";
import { formSchemaLogin } from "@/schema/login.schema";
import { useGlobalStore } from "@/stores/global-store";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeClosedIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import { Label } from "@radix-ui/react-label";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type FormTypeLogin = z.infer<typeof formSchemaLogin>;

const Login = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const updateState = useGlobalStore((state) => state.updateState);
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  const handleGoogleSignIn = () => {
    const url = process.env.NEXT_PUBLIC_GOOGLE_CALLBACK_URL_SIGN_IN!;
    window.location.href = url;
  };

  const form = useForm<FormTypeLogin>({
    resolver: zodResolver(formSchemaLogin),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutationRequest<FormTypeLogin>({
    endpoint: ApiEndpoints.LOGIN,
    onSuccess: (response) => {
      updateState("userSessionState", response);
      toast.success("Signed In", {
        description: "Welcome to Hex",
      });
      router.push(AppRoutes.DASHBOARD);
    },
  });

  function onSubmit(values: FormTypeLogin) {
    loginMutation.mutate(values);
  }

  return (
    <section className="pt-28 px-4 md:px-[159px] h-full flex justify-center">
      <div className="w-fit h-fit">
        <div className="text-[22px] w-fit mb-8 font-semibold flex gap-2 items-center">
          Welcome Back <div className="wave">&#128075;</div>
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="h-fit w-[401px]"
          >
            <div className="flex flex-col gap-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#1B1C1E] text-base tracking-[0.15px]">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        // className="h-[50px] w-[400px] bg-grey-120 shadow-none focus:border-secondary-500"
                        className="h-[50px] w-[400px] bg-grey-120 shadow-none focus:border-secondary-600"
                        placeholder="Enter your email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#1B1C1E] text-base tracking-[0.15px] ">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          // className="px-4 py-6 h-[50px] w-[400px] bg-grey-120 shadow-none focus:border-secondary-500"
                          className="px-4 py-6 h-[50px] w-[400px] bg-grey-120 shadow-none focus:border-secondary-600"
                          placeholder="Enter your password"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={togglePasswordVisibility}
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

            <div className="flex mt-2 justify-between items-center">
              <div className="flex items-center gap-[10px] cursor-pointer">
                <Checkbox
                  onChange={() => setRememberMe(!rememberMe)}
                  id="remember"
                  className="border border-black rounded-sm"
                />
                <Label
                  htmlFor="remember"
                  className="font-supreme text-[14px] text-dark-600 leading-none cursor-pointer peer-disabled:opacity-70"
                >
                  Remember me
                </Label>
              </div>
              <div className="text-sm">
                <Link
                  className="font-supreme text-[14px] text-dark-600 tracking-[0.5px]"
                  href={AppRoutes.FORGOT_PASSWORD}
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <div className="mt-9 flex flex-col w-[400px] h-[154px] gap-4 items-center">
              <GradientButton
                disabled={loginMutation.isPending}
                type="submit"
                className="font-supreme text-center flex items-center justify-center py-4 h-[50px] w-[400px]"
              >
                {loginMutation.isPending ? <Loader /> : "Sign In"}
              </GradientButton>
              <p className="font-supreme text-center h-[22px] w-[400px]">Or</p>
              <GoogleButton
                className="flex items-center"
                type="button"
                onClick={handleGoogleSignIn}
              >
                <Image
                  alt=""
                  src="/google.svg"
                  width={24}
                  height={24}
                  priority
                />
                <p className="font-supreme text-[#151646] text-sm tracking-[0.1px]">
                  Sign in with Google
                </p>
              </GoogleButton>
            </div>

            <div className="mt-14 text-[#1B1C1E] text-base font-semibold text-center w-[400px]">
              Don&apos;t have an account?
              <Link
                href={AppRoutes.SIGNUP}
                // className="ml-1 bg-gradient-to-r from-[#890BFF] via-[#AB26FB] to-[#E761F6] bg-clip-text text-transparent"
                className="underline ml-1 bg-gradient-to-r from-[#004953] via-[#00777e] to-[#00bfc5] bg-clip-text text-transparent"
              >
                Sign up
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
};

export default Login;
