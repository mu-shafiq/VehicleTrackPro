"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/user-nav";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "./language-switcher";

const pageTitles: { [key: string]: string } = {
  "/": "Dashboard",
  "/drivers": "Driver Management",
  "/vehicles": "Vehicle Registration",
  "/tracking": "Real-time Location Tracking",
  "/reports": "Report Generation",
  "/emergency": "Emergency Alerts",
  "/settings": "Settings",
};

export function AppHeader() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "VehicleTrack Pro";

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="hidden text-xl font-semibold font-headline md:block">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <LanguageSwitcher />
        <UserNav />
      </div>
    </header>
  );
}
