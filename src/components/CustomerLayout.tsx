
import React from "react";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/shared/Footer";

interface CustomerLayoutProps {
  children: React.ReactNode;
}

const CustomerLayout: React.FC<CustomerLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-white via-white to-riza-beige/10 overflow-x-hidden">
      <Navbar />
      <main className="flex-grow pt-28 md:pt-32">
        {children}
      </main>
      <Footer variant="default" />
    </div>
  );
};

export default CustomerLayout;
