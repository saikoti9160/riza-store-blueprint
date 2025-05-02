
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
  Home,
  Database,
  Tag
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
  SidebarTrigger,
  useSidebar
} from "@/components/ui/sidebar";
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile } = useSidebar();
  const { currentUser } = useAuth();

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
      title: "Master Data",
      icon: Database,
      path: "/admin/master-data"
    },
    {
      title: "Coupons",
      icon: Tag,
      path: "/admin/coupons"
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
        <div className="flex items-center justify-between px-3 py-2">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => navigate('/admin')}
          >
            <img 
              src="/logo.png" 
              alt="Riza Admin" 
              className="h-8 w-auto mr-2" 
              onError={(e) => {
                e.currentTarget.src = '/placeholder.svg';
              }}
            />
            <h2 className="text-xl font-bold text-sidebar-foreground">Riza Admin</h2>
          </div>
          {isMobile && (
            <SidebarTrigger className="md:hidden" />
          )}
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
        <div className="px-3 py-2">
          <div className="text-xs text-sidebar-foreground/70 mb-2">
            Riza Admin Dashboard v1.0
          </div>
          {currentUser && (
            <div className="flex items-center space-x-2 py-2 border-t border-sidebar-border">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                {currentUser.displayName ? currentUser.displayName[0] : 'U'}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">
                  {currentUser.displayName || currentUser.email}
                </span>
                <span className="text-xs text-sidebar-foreground/70">
                  Admin
                </span>
              </div>
            </div>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;
