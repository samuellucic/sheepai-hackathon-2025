"use client";

import { useState } from "react";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticlesSection } from "./ArticlesSection";
import { AIChat } from "./AIChat";

export function SplitLayout() {
  const [isAIOpen, setIsAIOpen] = useState(true);

  return (
    <div className="h-full flex overflow-hidden">
      {/* Articles Panel (Left) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0">
          <h1 className="text-2xl font-semibold text-balance">Top articles</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAIOpen(!isAIOpen)}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            {isAIOpen ? (
              <>
                <PanelRightClose className="h-4 w-4" />
                <span className="text-xs">Close AI</span>
              </>
            ) : (
              <>
                <PanelRightOpen className="h-4 w-4" />
                <span className="text-xs">Open AI</span>
              </>
            )}
          </Button>
        </div>
        <div className="flex-1 overflow-hidden">
          <ArticlesSection />
        </div>
      </div>

      {/* AI Chat Panel (Right) - Sliding */}
      <div
        className={`
          flex-shrink-0 border-l bg-background overflow-hidden
          transition-all duration-300 ease-in-out
          ${isAIOpen ? "w-[30%] min-w-[300px]" : "w-0 min-w-0 border-l-0"}
        `}
      >
        <div className={`h-full w-full ${isAIOpen ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}>
          <AIChat />
        </div>
      </div>
    </div>
  );
}
