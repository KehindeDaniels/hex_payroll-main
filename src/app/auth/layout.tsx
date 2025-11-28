"use client";

import AuthCards from "@/components/cards/AuthCards";
import Image from "next/image";
import { ReactNode, useEffect, useState } from "react";
export interface IAuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: IAuthLayoutProps) => {
  return (
    <div className="flex font-nunito h-screen w-screen tracking-wider overflow-hidden">
      <div className="w-screen lg:w-1/2 ">{children}</div>
      <section className="background-frame relative z-[1] hidden h-full lg:flex justify-center w-1/2  bg-primary-600 overflow-hidden px-5 xl:px-0 ">
        {/* <Image
          className="absolute z-[1] h-full lg:top-36 left-20 scale-[3] xl:scale-[2]"
          alt=""
          src="/frame.svg"
          width={2000}
          height={2000}
        /> */}
        <div className="lg:flex flex-col items-center justify-center relative">
          <AuthCards />

          <div className="flex flex-col justify-center items-center">
            <p className="text-xl my-14 font-semibold text-[#F3E7FF]">
              Manage your employees without hassle
            </p>
            <Image
              className="w-[69px] h-[5px] z-10"
              alt=""
              src="/authPagination.svg"
              width={2000}
              height={2000}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AuthLayout;
