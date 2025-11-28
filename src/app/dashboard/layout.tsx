"use client";
import AuthRefresh from "@/components/persistAuth/AuthRefresh";
import DashboardLayoutTemplate from "@/components/templates/DashboardLayoutTemplate";
import { SidebarProvider } from "@/components/ui/sidebar";
import React, { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <AuthRefresh>
      <SidebarProvider>
        <DashboardLayoutTemplate>{children}</DashboardLayoutTemplate>
      </SidebarProvider>
    </AuthRefresh>
  );
};

export default DashboardLayout;
