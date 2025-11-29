"use client";

import { useState } from "react";
import { clearAllFormData } from "@/app/api/form-storage";
import { WithNavbar } from "@/app/components/layouts/WithNavbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface LandingPageProps {
  onReset: () => void;
}

export function LandingPage({ onReset }: LandingPageProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleReset = () => {
    clearAllFormData();
    onReset();
  };

  return (
    <WithNavbar>
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-3.5rem)]">
        <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">
            Welcome to HackerNews Summaries
          </CardTitle>
          <CardDescription className="text-base">
            Your personalized security news feed powered by AI
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-lg text-muted-foreground">
            Welcome to landing page
          </p>

          {/* Reset section */}
          <div className="pt-6 border-t">
            {!showConfirm ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowConfirm(true)}
              >
                Reset Preferences (Dev)
              </Button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to clear your preferences? You&apos;ll see the wizard again.
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleReset}
                  >
                    Yes, clear data
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowConfirm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      </div>
    </WithNavbar>
  );
}
