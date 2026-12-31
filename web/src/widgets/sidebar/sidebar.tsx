"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { SIDEBAR_DATA } from "@/data/sidebar";

export default function Sidebar() {
  return (
    <Suspense fallback={<SidebarNav pathname="" />}>
      <ActiveSidebar />
    </Suspense>
  );
}

function ActiveSidebar() {
  const pathname = usePathname();

  return <SidebarNav pathname={pathname} />;
}

function SidebarNav({ pathname }: { pathname: string }) {
  return (
    <nav className="p-4">
      <ul className="flex items-center justify-around md:block">
        {SIDEBAR_DATA.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href} className="w-full">
              <Link
                href={item.href}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-md text-sm transition-colors md:flex-none md:justify-start p-3",
                  "text-muted-foreground hover:bg-muted hover:text-foreground",
                  isActive && "bg-muted font-medium text-foreground",
                )}
              >
                <Icon className="size-5" />
                <span className="hidden md:block">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
