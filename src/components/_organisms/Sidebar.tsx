import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { AppRoutes } from "@/utils/enums/routes-enums";
import {
  Bolt,
  ChevronDown,
  Landmark,
  LayoutDashboard,
  UsersRound
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiCreditCard1 } from "react-icons/ci";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

type Tab = {
  name: string;
  icon?: React.ElementType;
  link?: string;
  children?: Tab[];
};

export function AppSidebar() {
  const tabs: Tab[] = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      link: AppRoutes.DASHBOARD,
    },
    {
      name: "Team",
      icon: UsersRound,
      children: [
        {
          name: "Employees",
          link: AppRoutes.EMPLOYEES,
        },
        {
          name: "Department",
          link: AppRoutes.DEPARTMENT,
        },
        // {
        //   name: "Chart",
        //   link: AppRoutes.CHARTS,
        // },
      ],
    },
    {
      name: "Payroll",
      icon: Landmark,
      link: AppRoutes.PAYROLL,
    },
    {
      name: "Settings",
      icon: Bolt,
      link: AppRoutes.SETTINGS,
    },
    {
      name: "Plans and Pricing",
      icon: CiCreditCard1,
      link: AppRoutes.PRICING,
    },
    // {
    //     name: "Help Center",
    //     icon: CircleHelp,
    //     link: AppRoutes.HELP_CENTER,
    // },
  ];

  const { toggleSidebar, state, isMobile } = useSidebar();

  const location = usePathname();
  return (
    <Sidebar
      className="block text-white p-0"
      variant="inset"
      style={{
        maxWidth: "240px",
        width: "240px",
        height: "100%",
        background: "linear-gradient(2.7deg, #0B0527 6.69%, #181C1E 106.68%)",
        // background: "linear-gradient(2.7deg, #004953 6.69%, #00bfc5 106.68%)",
      }}
      collapsible="offcanvas"
    >
      <SidebarHeader className="p-0  py-[10px] h-[68px] px-[10px]">
        <div className="w-full h-full flex gap-2 justify-between lg:justify-center">
          <Image
            alt=""
            height={20}
            width={64}
            src="/workit.svg"
            className="mx-auto"
          />
          {isMobile ? <SidebarTrigger /> : null}
        </div>
      </SidebarHeader>
      <SidebarContent className="font-supreme py-[16px] flex-1 h-full">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {tabs.map((tab) => {
                return (
                  <SidebarMenuItem
                    className="flex justify-center"
                    key={tab.name}
                  >
                    {!tab.children ? (
                      <SidebarMenuButton
                        className={`py-[12px] px-[24px] h-[48px] gap-4 rounded-none hover:bg-white hover:text-primary-600 hover:border-r-2 hover:border-r-primary-600 ${location === tab.link
                          ? "bg-white text-primary-600 border-r-2 border-r-primary-600"
                          : ""
                          }`}
                        //   className="py-6 gap-4 rounded-none hover:bg-white hover:text-primary-500 hover:border-r-2 hover:border-r-primary-500"
                        asChild
                      >
                        <Link href={tab.link || ""}>
                          {tab.icon && <tab.icon />}
                          <span className="text-base font-normal tracking-[0.5px]">
                            {tab.name}
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    ) : (
                      <div className="w-full">
                        <Collapsible className=" group/collapsible transition-all w-full grid place-items-center">
                          <>
                            <CollapsibleTrigger asChild>
                              <SidebarMenuButton
                                //   className="py-6 gap-4 hover:border-r-2 hover:border-r-primary-500 hover:bg-white rounded-none hover:text-primary-500">
                                className={`py-[12px] px-[24px] gap-4 h-[48px] hover:border-r-2 hover:border-r-primary-600 hover:bg-white rounded-none hover:text-primary-600 ${location === tab.link
                                  ? "border-r-2 border-r-primary-600 bg-white text-primary-600"
                                  : ""
                                  }`}
                              >
                                {tab.icon && (
                                  <tab.icon
                                    onClick={() => {
                                      if (state === "collapsed")
                                        toggleSidebar();
                                    }}
                                  />
                                )}
                                <span className="text-base font-normal tracking-[0.5px]">
                                  {tab.name}
                                </span>
                                <div className="flex justify-end flex-grow">
                                  <ChevronDown className="ml-auto size-6 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                                </div>
                              </SidebarMenuButton>
                            </CollapsibleTrigger>

                            <CollapsibleContent className="transition-all w-full flex justify-start">
                              <SidebarMenuSub className="w-full gap-0 ">
                                {tab.children.map((child, j) => (
                                  <div
                                    key={j}
                                    className="flex pl-[30px] items-center  w-full  relative group/bar"
                                  //   className="flex ml-6 items-center border-x w-full hover:border-x-primary-500 relative"
                                  >
                                    <div className="flex relative h-full w-[20px] ">
                                      {/* <span className="absolute top-0 left-0 h-full w-[2px] bg-gray-500 group-hover:bg-primary-500"></span> */}
                                      <div
                                        className={`absolute top-0 left-0 h-full w-[2px] bg-gray-500 group-hover/bar:bg-primary-500 ${location === child.link
                                          ? "!bg-primary-500"
                                          : ""
                                          }`}
                                      ></div>
                                    </div>
                                    <Link
                                      href={child.link || ""}
                                      className={`text-[14px] font-normal tracking-[0.5px] block relative p-2 w-full group hover:bg-white hover:text-primary-600 hover:border-r-primary-500 hover:border-r-8 z-10 ${location === child.link
                                        ? "bg-white text-primary-600 border-r-primary-500 border-r-8 "
                                        : ""
                                        }`}
                                    // className="text-[14px] font-normal tracking-[0.5px] block relative p-2 w-full group hover:bg-white hover:text-primary-500 hover:border-r-[#890BFF] hover:border-r-2 z-10"
                                    >
                                      {child.name}
                                      {/* <span className="absolute z-[-20] top-1/2 left-[-18px] w-[18px] h-[2px] bg-gray-500 group-hover:bg-[#D24AF7]"></span> */}
                                      <span
                                        className={`absolute z-[-20] top-1/2 left-[-18px] w-[18px] h-[2px] bg-gray-500 group-hover/bar:bg-primary-500 ${location === child.link
                                          ? "bg-primary-500"
                                          : ""
                                          }`}
                                      ></span>
                                    </Link>
                                  </div>
                                ))}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </>
                        </Collapsible>
                      </div>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="pb-8 flex flex-row justify-center gap-[2px]">
        <div>
          <Image alt="hex logo" src="/hexLogo.svg" width={21.01} height={20} />
        </div>
        <div className="text-[12px] tracking-[0.5px] leading-1 font-supreme">
          Powered by Hex
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
