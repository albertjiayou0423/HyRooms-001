"use client"

import * as React from "react"
import {
  Calendar,
  LayoutDashboard,
  Settings,
  Users,
  MapPin,
  ClipboardList,
  AlertCircle,
  Building2,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

const items = [
  {
    title: "会议预约",
    url: "/bookings",
    icon: Calendar,
  },
  {
    title: "我的预约",
    url: "/my-bookings",
    icon: ClipboardList,
  },
  {
    title: "控制面板",
    url: "/dashboard",
    icon: LayoutDashboard,
    role: "ADMIN",
  },
  {
    title: "会议室管理",
    url: "/admin/rooms",
    icon: MapPin,
    role: "ADMIN",
  },
  {
    title: "故障上报",
    url: "/reports",
    icon: AlertCircle,
  },
  {
    title: "用户管理",
    url: "/admin/users",
    icon: Users,
    role: "ADMIN",
  },
  {
    title: "部门管理",
    url: "/admin/departments",
    icon: Building2,
    role: "ADMIN",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 flex items-center px-6">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <div className="bg-primary text-white p-1 rounded">
            <Calendar size={20} />
          </div>
          <span className="group-data-[collapsible=icon]:hidden">
            会议管家
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>主菜单</SidebarGroupLabel>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  isActive={pathname === item.url}
                >
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="group-data-[collapsible=icon]:hidden text-xs text-muted-foreground text-center">
          © 2024 会议室管理系统
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
