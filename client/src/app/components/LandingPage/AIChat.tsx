"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Search, Sparkles, Info, Type } from "lucide-react";

export function AIChat() {
  const [message, setMessage] = useState("");
  const [isAIMode, setIsAIMode] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    console.log(`Searching (${isAIMode ? "ai" : "text"}):`, message);
    setMessage("");
  };

  return (
    <div className="h-full flex flex-col">
      {/* Chat Area - empty state */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
            {isAIMode ? (
              <Sparkles className="h-8 w-8 text-accent" />
            ) : (
              <Type className="h-8 w-8 text-accent" />
            )}
          </div>
          {isAIMode ? (
            <>
              <h3 className="text-lg font-semibold mb-2 text-balance">
                Make a personalized search
              </h3>
              <p className="text-sm text-muted-foreground max-w-md text-pretty">
                Search using your preferences and interests. AI understands context and finds relevant articles for you.
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-semibold mb-2 text-balance">
                Text based search
              </h3>
              <p className="text-sm text-muted-foreground max-w-md text-pretty">
                Traditional keyword search. Finds exact matches in article titles and content.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={"Search for your articles..."}
            className="resize-none min-h-[100px] bg-background"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <div className="flex items-center justify-between">
            {/* Mode Toggle */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Switch
                  id="search-mode"
                  checked={isAIMode}
                  onCheckedChange={setIsAIMode}
                />
                <Label
                  htmlFor="search-mode"
                  className={`text-xs ${isAIMode ? "text-foreground" : "text-muted-foreground"}`}
                >
                  Personalized
                </Label>
              </div>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button type="button" className="text-muted-foreground hover:text-primary">
                      <Info className="h-4 w-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs">
                    <p className="font-medium mb-1">Search Modes</p>
                    <p className="text-xs">
                      <strong>Text search:</strong> Traditional keyword search.
                      Finds exact matches in article titles and content.
                    </p>
                    <p className="text-xs mt-1">
                      <strong>AI search:</strong> Semantic search powered by AI.
                      Understands context and finds related articles even
                      without exact keyword matches.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            {/* Search Button */}
            <Button
              type="submit"
              size="sm"
              disabled={!message.trim()}
              className="bg-primary hover:bg-primary/90"
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
