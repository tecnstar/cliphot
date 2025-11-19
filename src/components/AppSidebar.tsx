import { NavLink } from "react-router-dom";
import { Play, Lock, ShoppingCart } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  { title: "Gerar Video", url: "/dashboard/gerar-video", icon: Play, badge: "NOVO" },
  { title: "Galeria Privada", url: "/dashboard/galeria-privada", icon: Lock },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar className={collapsed ? "w-14" : "w-64"}>
      <SidebarContent className="bg-sidebar">
        {/* Logo and branding */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              M
            </div>
            {!collapsed && (
              <div>
                <h2 className="font-bold text-lg text-sidebar-foreground">Magnetize AI</h2>
                <p className="text-xs text-sidebar-foreground/60">Powered by AI</p>
              </div>
            )}
          </div>
        </div>

        {/* User profile section */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="bg-sidebar-accent rounded-2xl p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold">
                U
              </div>
              {!collapsed && (
                <span className="font-semibold text-sidebar-foreground">Usuário</span>
              )}
            </div>
            
            {!collapsed && (
              <div className="flex items-center justify-between bg-sidebar-background rounded-xl p-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                    <span className="text-xs font-bold">C</span>
                  </div>
                  <div>
                    <p className="text-xs text-sidebar-foreground/60">Créditos</p>
                    <p className="text-xl font-bold text-sidebar-foreground">24</p>
                  </div>
                </div>
                <ShoppingCart className="w-5 h-5 text-secondary" />
              </div>
            )}
          </div>
        </div>

        {/* Navigation menu */}
        <SidebarGroup className="px-2 py-4">
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth ${
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                        }`
                      }
                    >
                      <item.icon className="w-5 h-5" />
                      {!collapsed && (
                        <span className="flex-1">{item.title}</span>
                      )}
                      {!collapsed && item.badge && (
                        <Badge className="bg-primary text-white text-xs px-2 py-0.5">
                          {item.badge}
                        </Badge>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
