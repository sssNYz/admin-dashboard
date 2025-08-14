"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="offcanvas"
      className="text-white bg-gradient-to-b from-[#6aa3bf] via-[#5c7fa5] to-[#4f598c] [&_[data-sidebar=sidebar]]:bg-transparent [&_[data-sidebar=separator]]:bg-white/20"
    >
      <SidebarHeader>
        <div className="px-2 py-1 text-base font-semibold">&nbsp;</div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/90">เมนู</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === "/"}
                  className="rounded-full text-white"
                >
                  <Link href="/">แดชบอร์ด</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  aria-disabled
                  className="rounded-full text-white"
                >
                  บัญชีผู้ใช้งาน
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <li>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === "/account/user"}
                      className="rounded-full text-white"
                    >
                      <Link href="/account/user">บัญชีผู้ใช้งาน</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton
                      asChild
                      isActive={pathname === "/account/admin"}
                      className="rounded-full text-white"
                    >
                      <Link href="/account/admin">เพิ่มบัญชีผู้ดูแลระบบ</Link>
                    </SidebarMenuSubButton>
                  </li>
                </SidebarMenuSub>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === "/medical-data"}
                  className="rounded-full text-white"
                >
                  <Link href="/medical-data">ข้อมูลยา</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === "/report"}
                  className="rounded-full text-white"
                >
                  <Link href="/report">คำร้องจากผู้ใช้</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="rounded-full">
              <Link href="/login">Login</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
