
import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import AdminRibbon from "@/components/AdminRibbon";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="h-screen flex flex-col w-full bg-gradient-to-br from-white to-riza-beige/5">
        <div className="fixed top-0 left-0 right-0 z-50">
          <AdminRibbon />
        </div>
        <div className="flex-grow flex overflow-hidden pt-16">
          <AdminSidebar />
          <div className="flex-grow overflow-auto p-4 mt-0">
            {children}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
