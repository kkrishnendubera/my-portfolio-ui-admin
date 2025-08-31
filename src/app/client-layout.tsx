"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/Layouts/sidebar";
import { Header } from "@/components/Layouts/header";
import type { PropsWithChildren } from "react";

export default function ClientLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();


    // Add all routes where you don’t want sidebar/header
  const authPages = ["/sign-in", "/sign-up", "/forgot-password"];
  const isAuthPage = authPages.includes(pathname);

  if (isAuthPage) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-[#020d1a]">
        {children}
      </main>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="w-full bg-gray-2 dark:bg-[#020d1a]">
        <Header />
        <main className="isolate mx-auto w-full max-w-screen-2xl overflow-hidden p-4 md:p-6 2xl:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}