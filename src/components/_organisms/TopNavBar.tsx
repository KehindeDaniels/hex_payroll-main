"use client";
import { useMutationRequest } from "@/hooks/useMutateData";
import { useGlobalStore } from "@/stores/global-store";
import { ApiEndpoints } from "@/utils/enums/endpoints-enums";
import { format } from "date-fns";
import { useMemo } from 'react';

import {
  BellDot,
  Building,
  ChevronDown,
  LogOutIcon,
  Menu,
  MessageCircleMore,
} from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import Heading from "../_atoms/Heading";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useSidebar } from "../ui/sidebar";
import { toast } from "sonner";
import IconButton from "../_atoms/IconButton";

const TopNavBar = () => {
  const pathname = usePathname();
  const setCookie = useCookies()[1];
  const [now, setNow] = useState(new Date());
  const router = useRouter();
  const { updateState, resetState } = useGlobalStore((state) => state);
  const fullName = useGlobalStore(s => s.userSessionState?.data.user.name) || "";

  const { toggleSidebar } = useSidebar();

  const getPageTitle = (): string => {
    const pathArray = pathname.split("/").filter(Boolean);
    // Map of URL segments to user-friendly titles
    const titleMap: Record<string, string> = {
      "add-employee": "Employees",
      employee: "Employees",
      employees: "Employees",
      dashboard: "Dashboard",
      department: "Department",
    };

    // Function to determine if a segment is an ID or UUID-like
    const isIdSegment = (segment: string): boolean => {
      const isUUID =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
          segment
        );
      const isNumeric = !isNaN(Number(segment));
      return isUUID || isNumeric || segment.includes("-");
    };

    // Find the last meaningful segment (ignoring IDs)
    for (let i = pathArray.length - 1; i >= 0; i--) {
      const segment = pathArray[i];
      if (!isIdSegment(segment)) {
        // Return the mapped title or the capitalized segment
        return (
          titleMap[segment] ||
          segment.charAt(0).toUpperCase() + segment.slice(1)
        );
      }
    }
    return "Dashboard";
  };

  const userSession = useGlobalStore((state) => state.userSessionState);
  const logo = userSession?.data.user.company.company_logo;
  const name = userSession?.data.user.name;
  const companyName = userSession?.data.user.company?.name;
  const logoutMutation = useMutationRequest({
    endpoint: ApiEndpoints.LOG_OUT,
    onSuccess: () => {
      setCookie("accessToken", "", {
        sameSite: "lax",
        path: "/",
        expires: new Date(0),
      });
      resetState("userSessionState")
      router.replace("/auth/login");
      toast.success("Signed out", {
        description: "See you again",
      });
      sessionStorage.clear();
    },
  });

  // Extract & capitalize first name
  const firstName = useMemo(() => {
    const raw = fullName.trim().split(/\s+/)[0] || "";
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }, [fullName]);

  const greeting = useMemo(() => {
  const hour = now.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
  }, [now]);

  // console.log(userSession?.data.user, "name");
  const handleSignOut = () => {
    logoutMutation.mutate({});
  };

  const handleSearch = (): void => { };

  const handleNotifications = (): void => { };

  const handleMessages = (): void => { };
  const handleProfileClick = () => { };

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);


  const currentTime = format(now, "hh:mm a");
  const currentDate = format(now, "EEE, MMM d, yyyy");

  return (
    <div className="h-[88px] flex justify-between items-center px-[24px] py-6 border-b border-[#E7E7E7]">
      <button
        className="lg:hidden size-6"
        onClick={() => {
          toggleSidebar();
        }}
      >
        <Menu />
      </button>

      <Heading
        size="md"
        alignment="left"
        as="h3"
        className="font-[600] font-nunito text-primary-600 text-[24px] leading-[32px] xl:text-[24px] max-w-full overflow-hidden whitespace-nowrap text-ellipsis"
      >
        {greeting}, {firstName}!
      </Heading>

      <div className="flex gap-[16px] items-center">
        {/* Date & Time Display */}
        <div className="hidden font-supreme lg:flex flex-col gap-1 items-end">
          <p className="text-xs font-normal !text-[#929292]">{currentTime}</p>
          <p className="text-xs font-normal !text-[#131313]">{currentDate}</p>
        </div>

        {/* Icon buttons (Search, Bell, Messages) */}
        <div className="hidden md:flex gap-[16px] items-center">
          {/* <IconButton icon={Search} onClick={handleSearch} /> */}
          <IconButton icon={BellDot} onClick={handleNotifications} />
          <IconButton icon={MessageCircleMore} onClick={handleMessages} />
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-[10px]">
          <div className="relative h-[40px] w-[40px] rounded-full border-2 border-primary-500 flex justify-center items-center">
            {logo ? (
              <Image
                fill
                src={logo}
                alt="Company Logo"
                className="size-10 rounded-full object-cover"
              />
            ) : (
              <Building className="size-4 text-primary-500" />
            )}
          </div>
          <div className="hidden md:flex flex-col h-full">
            {/* <p className="text-xs font-supreme font-normal text-[#929292]">HR Recruiter</p> */}

            <DropdownMenu>
              <DropdownMenuTrigger
                className="cursor-pointer p-0 flex max-w-[150px] h-full text-base capitalize"
                asChild
              >
                <div className="flex flex-col w-full h-full cursor-pointer justify-between gap-1 overflow-hidden text-nowrap text-ellipsis whitespace-nowrap">
                  {!userSession ? (
                    <div className="sk_bg h-[14px] w-[60px]"></div>
                  ) : (
                    <p className="text-start font-supreme font-[300] text-grey-200 text-[14px] leading-[14px]">
                      {companyName}
                    </p>
                  )}

                  <div className="flex gap-2  w-full capitalize items-center   overflow-hidden text-nowrap text-ellipsis whitespace-nowrap  ">
                    {!userSession ? (
                      <div className="sk_bg h-[18px] w-[100px]"></div>
                    ) : (
                      <p className="text-[18px] leading-[18px] text-[#131313] font-[500]">
                        {name}
                      </p>
                    )}
                    <ChevronDown
                      className="size-4  text-grey-550"
                      onClick={handleProfileClick}
                    />
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[100px] bg-white p-0">
                <DropdownMenuLabel className="!p-2 !px-4 leading-1 text-grey-200 font-[200] ">
                  - Profile -
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="!m-0" />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className=" text-black hover:!text-white hover:!bg-primary-600 font-supreme px-4 py-2 w-full flex justify-between  rounded-none cursor-pointer"
                >
                  Sign out
                  <LogOutIcon className="size-2" />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNavBar;
