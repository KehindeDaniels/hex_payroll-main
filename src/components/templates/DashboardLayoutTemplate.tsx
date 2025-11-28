"use client";
import { useGlobalStore } from "@/stores/global-store";
import { ReactNode, useState } from "react";
import { AppSidebar } from "../_organisms/Sidebar";
import TopNavBar from "../_organisms/TopNavBar";
import { SidebarInset } from "../ui/sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayoutTemplate: React.FC<DashboardLayoutProps> = ({
  children,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div
      className={`relative flex items-start ${
        isSidebarOpen ? "lg:flex-row" : "flex-row"
      } w-full h-screen`}
    >
      <AppSidebar />
      <SidebarInset>
        {/* Main content area */}
        <div className="flex-grow flex flex-col h-screen overflow-hidden ">
          <TopNavBar />
          <main className="flex-grow w-full px-[24px] overflow-auto">
            {children}
          </main>
        </div>

        <div
          className={`mx-auto hidden fixed w-full h-full bg-black/50 ${
            isSidebarOpen ? "max-md:flex" : "max-md:hidden"
          }`}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        ></div>
      </SidebarInset>
    </div>
  );
};

export default DashboardLayoutTemplate;
