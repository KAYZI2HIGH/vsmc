"use client";

import { FileQuestion } from "lucide-react";

interface ComingSoonContentProps {
  tabLabel?: string;
}

export function ComingSoonContent({
  tabLabel = "This feature",
}: ComingSoonContentProps) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-4 py-8">
      <div className="text-muted-foreground">
        <FileQuestion size={48} />
      </div>
      <div className="text-center space-y-2">
        <p className="font-medium text-foreground text-lg">Coming Soon</p>
        <p className="text-sm text-muted-foreground max-w-xs">
          {tabLabel} will be available soon. We're working on bringing you more
          features!
        </p>
      </div>
    </div>
  );
}
