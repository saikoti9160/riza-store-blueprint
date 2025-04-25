
import React from "react";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";

interface CustomerLayoutProps {
  children: React.ReactNode;
}

const CustomerLayout: React.FC<CustomerLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-28 md:pt-32">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default CustomerLayout;
