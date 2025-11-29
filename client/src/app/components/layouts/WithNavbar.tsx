"use client";

import { Navbar } from "@/app/components/Navbar/Navbar";

interface WithNavbarProps {
  children: React.ReactNode;
}

export function WithNavbar({ children }: WithNavbarProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
