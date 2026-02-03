"use client"

import { Calendar, Home, ClipboardList, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const tabs = [
  { label: "首页", icon: Home, href: "/" },
  { label: "预约", icon: Calendar, href: "/bookings" },
  { label: "我的", icon: ClipboardList, href: "/my-bookings" },
  { label: "个人", icon: User, href: "/profile" },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t flex items-center justify-around px-2 z-50">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            <tab.icon size={20} />
            <span className="text-[10px]">{tab.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
