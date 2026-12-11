import { Heart, BookOpen, Users, Brain, Anchor } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Quotes", url: "/quotes", icon: Heart },
  { title: "Extract Ideas", url: "/get-ideas", icon: BookOpen },
  { title: "Collect Relevant Ideas", url: "/collect-relevant-ideas", icon: Brain },
  { title: "Mentors", url: "/mentors", icon: Users },
  { title: "Anchors", url: "/anchors", icon: Anchor },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="p-4">
        {!collapsed ? (
          <span className="font-display text-xl font-bold tracking-tight gradient-text select-none">
            moreidea
          </span>
        ) : (
          <span className="font-display text-lg font-bold gradient-text select-none">
            m
          </span>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url} end>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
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
