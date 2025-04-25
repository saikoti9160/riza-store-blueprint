
import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminRibbon from "@/components/AdminRibbon";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="h-screen flex flex-col w-full">
        <AdminRibbon />
        <div className="flex-grow flex overflow-hidden pt-14 md:pt-0">
          <AdminSidebar />
          <div className="flex-grow overflow-auto p-4">
            {children}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
