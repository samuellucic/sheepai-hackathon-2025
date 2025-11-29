"use client";

import { WithNavbar } from "@/app/components/layouts/WithNavbar";
import { SplitLayout } from "./SplitLayout";

interface LandingPageProps {
  onReset: () => void;
}

export function LandingPage({ onReset: _onReset }: LandingPageProps) {
  return (
    <WithNavbar>
      <div className="h-[calc(100vh-3.5rem)]">
        <SplitLayout />
      </div>
    </WithNavbar>
  );
}
