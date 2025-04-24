
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  CreditCard, 
  Users, 
  Settings,
  ShoppingCart,
  TrendingUp,
  Home
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin"
    },
    {
      title: "Orders",
      icon: ShoppingCart,
      path: "/admin/orders"
    },
    {
      title: "Products",
      icon: Package,
      path: "/admin/products"
    },
    {
      title: "Payments",
      icon: CreditCard,
      path: "/admin/payments"
    },
    {
      title: "Analytics",
      icon: TrendingUp,
      path: "/admin/analytics"
    },
    {
      title: "Customers",
      icon: Users,
      path: "/admin/customers"
    },
    {
      title: "Settings",
      icon: Settings,
      path: "/admin/settings"
    },
    {
      title: "Go to Home",
      icon: Home,
      path: "/"
    }
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="px-3 py-2 cursor-pointer" onClick={() => navigate('/')}>
          <h2 className="text-xl font-bold text-sidebar-foreground">Riza Admin</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={location.pathname === item.path}
                    tooltip={item.title}
                  >
                    <Link to={item.path}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-3 py-2 text-xs text-sidebar-foreground/70">
          Riza Admin Dashboard v1.0
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;
