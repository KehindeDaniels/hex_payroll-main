"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGlobalStore } from "@/stores/global-store";
import { formSchemaSignupTwo } from "@/schema/signup.schema";
import { AppRoutes } from "@/utils/enums/routes-enums";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { GradientButton } from "../../_atoms/GradientButton";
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

type TabTwoProps = {
  setTab: (tab: number) => void;
  tab: number;
};

const TabTwo = ({ setTab, tab }: TabTwoProps) => {
  const { updateState, signupState } = useGlobalStore((state) => state);
  const { company_name, industry, website } = signupState;
  const form = useForm<z.infer<typeof formSchemaSignupTwo>>({
    resolver: zodResolver(formSchemaSignupTwo),
    defaultValues: {
      company_name,
      industry,
      website,
    },
  });

  function onSubmit(values: z.infer<typeof formSchemaSignupTwo>) {
    updateState("signupState", {
      company_name: values.company_name,
      industry: values.industry,
      website: values.website,
    });

    setTab(tab + 1);
  }

  return (
    <section className="pt-28 px-[159px] h-full flex justify-center">
      <div className="w-fit h-fit">
        <p className="text-[22px] w-[400px] mb-10 font-semibold">
          A little about your Company? &#129300;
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
            className="mt-6 h-[456px] w-[401px]"
          >
            <div className="flex flex-col gap-6 h-fit w-[400px]">
              <FormField
                control={form.control}
                name="company_name"
                render={({ field }) => (
                  <FormItem className="h-fit">
                    <FormLabel className="font-semibold h-6">
                      Company Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="h-[50px] w-[400px]"
                        placeholder="Enter your company name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem className="w-[400px]">
                    <FormLabel>Industry</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-[400px] h-[50px]">
                          <SelectValue placeholder="Select an industry" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-white">
                        <SelectItem value="ENGINEERING">Engineering</SelectItem>
                        <SelectItem value="TECHNOLOGY">Technology</SelectItem>
                        <SelectItem value="MEDICINE">Medicine</SelectItem>
                        <SelectItem value="CONSTRUCTION">
                          Construction
                        </SelectItem>
                        <SelectItem value="OTHERS">Others</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-xs text-red-500" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem className="h-[82px]">
                    <FormLabel className="font-semibold h-6">Website</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        className="px-4 py-6 h-[50px] w-[400px]"
                        placeholder="https://example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 " />
                  </FormItem>
                )}
              />
            </div>

            <div className={`mt-11 flex flex-col w-[400px] items-center`}>
              <GradientButton
                type="submit"
                className="font-supreme h-[50px] w-[400px]"
              >
                Next
              </GradientButton>
            </div>

            <div className="mt-11 text-[#1B1C1E] text-base font-semibold text-center w-[400px]">
              Already have have an account?
              <Link
                href={AppRoutes.LOGIN}
                className="underline ml-1 bg-gradient-to-r from-[#890BFF] via-[#AB26FB] to-[#E761F6] bg-clip-text text-transparent"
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

export default TabTwo;
