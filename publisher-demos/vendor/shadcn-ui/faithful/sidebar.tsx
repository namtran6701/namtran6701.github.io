// @ts-nocheck
import AppSidebar from "./sidebar-example.tsx";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "../styles/radix-nova/ui/sidebar.tsx";
export default function SidebarDemo() {
  return <SidebarProvider className="min-h-60"><AppSidebar /><SidebarInset className="p-4"><SidebarTrigger /></SidebarInset></SidebarProvider>;
}
