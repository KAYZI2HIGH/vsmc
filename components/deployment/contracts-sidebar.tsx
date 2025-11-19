"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlusCircle } from "lucide-react";

interface ContractsSidebarProps {
  selectedContract: string;
  onSelectContract: (contract: string) => void;
  contractSearch: string;
  onSearchChange: (search: string) => void;
  contracts: string[];
}

export function ContractsSidebar({
  selectedContract,
  onSelectContract,
  contractSearch,
  onSearchChange,
  contracts,
}: ContractsSidebarProps) {
  const filteredContracts = contracts.filter((contract) =>
    contract.toLowerCase().includes(contractSearch.toLowerCase())
  );

  return (
    <div className="h-full overflow-auto flex flex-col bg-muted/30">
      {/* Contracts Section */}
      <ScrollArea className="border-b h-full flex-1 flex flex-col overflow-hidden">
        <div className="sticky top-0 bg-background border-b z-10">
          <div className="w-full flex justify-between items-center px-4 py-2">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground">
              CONTRACTS
            </p>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
              >
                <PlusCircle size={14} />
              </Button>
            </div>
          </div>
        </div>
        <div className="px-2 py-2 border-b">
          <Input
            placeholder="Search contracts..."
            value={contractSearch}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-8 text-xs"
          />
        </div>
        <div className="space-y-1 p-2">
          {filteredContracts.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              No contracts found
            </p>
          ) : (
            filteredContracts.map((contract) => (
              <div
                key={contract}
                onClick={() => onSelectContract(contract)}
                className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer transition-colors ${
                  selectedContract === contract
                    ? "bg-[#814AC8]/15 text-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <div
                  className={`size-4 rounded ${
                    selectedContract === contract
                      ? "bg-[#814AC8]/80"
                      : "bg-muted-foreground"
                  }`}
                />
                <p className="text-xs font-medium truncate max-w-[180px]">
                  /contracts/{contract}
                </p>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Plugins Section */}
      <ScrollArea className="h-full overflow-hidden flex-1 flex flex-col">
        <div className="px-4 py-3 border-b sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground">
              PLUGINS
            </p>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
            >
              <PlusCircle size={14} />
            </Button>
          </div>
        </div>
        <div className="flex-1 mt-20 flex items-center justify-center text-xs text-muted-foreground">
          Coming soon
        </div>
      </ScrollArea>
    </div>
  );
}
