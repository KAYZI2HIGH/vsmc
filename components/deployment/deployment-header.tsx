"use client";

import { Button } from "@/components/ui/button";
import ProfileDropdown from "@/components/ui/profile-dropdown";
import { Separator } from "@/components/ui/separator";
import { TabsList, TabsTrigger, Tabs } from "@/components/ui/tabs";
import { TAB_ITEMS } from "@/lib/deployment-types";
import { ArrowLeft, ChevronDown } from "lucide-react";

interface DeploymentHeaderProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  repo?: string | null;
}

export function DeploymentHeader({
  activeTab,
  onTabChange,
  repo,
}: DeploymentHeaderProps) {
  return (
    <div className="border-b flex flex-col shrink-0 px-4">
      <div className="h-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
          >
            <ArrowLeft size={20} />
          </Button>
          <Tabs
            value={activeTab}
            onValueChange={onTabChange}
            className="w-full"
          >
            <TabsList className="justify-start border-0! bg-transparent! h-auto p-0 rounded-none">
              {TAB_ITEMS.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="px-4 py-3 text-sm font-medium rounded-none outline-none border-0 border-b-2 border-transparent data-[state=active]:border-[#814AC8]! data-[state=active]:bg-transparent! hover:bg-muted transition-colors cursor-pointer data-[state=active]:shadow-none!"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <Button
          variant="ghost"
          size="sm"
        >
          {repo || "Select Repository"} <ChevronDown size={16} />
        </Button>
        <div className="flex items-center">
          <Separator
            orientation="vertical"
            className="min-h-11 mx-4"
          />
          <ProfileDropdown />
        </div>
      </div>
    </div>
  );
}
