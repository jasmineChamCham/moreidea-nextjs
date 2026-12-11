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

function MoreIdeaLogo({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      role="img"
      aria-label="moreidea"
      className={collapsed ? "h-7 w-5 shrink-0 select-none" : "h-7 w-[5.5rem] shrink-0 select-none"}
      viewBox={collapsed ? "0 0 20 28" : "0 0 88 28"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="moreidea-logo-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8fa8c0" />
          <stop offset="28%" stopColor="#a0aab5" />
          <stop offset="48%" stopColor="#bda091" />
          <stop offset="68%" stopColor="#eb8759" />
          <stop offset="100%" stopColor="#eb8759" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="22"
        fill="url(#moreidea-logo-gradient)"
        fontFamily="Space Grotesk, sans-serif"
        fontSize="20"
        fontWeight="700"
        letterSpacing="-0.025em"
        textLength={collapsed ? 17 : 88}
        lengthAdjust="spacingAndGlyphs"
      >
        {collapsed ? "m" : "moreidea"}
      </text>
    </svg>
  );
}

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="p-4">
        <MoreIdeaLogo collapsed={collapsed} />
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
