/**
 * ContractsList Component - Display and select contracts from repository
 */

"use client";

import { useState } from "react";
import { ContractFile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileIcon, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

interface ContractsListProps {
  contracts: ContractFile[];
  isLoading: boolean;
  error: string | null;
  onSelectContract: (contract: ContractFile) => void;
  selectedContract?: ContractFile | null;
}

export function ContractsList({
  contracts,
  isLoading,
  error,
  onSelectContract,
  selectedContract,
}: ContractsListProps) {
  const [expandedContract, setExpandedContract] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading contracts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
        <AlertCircle className="h-5 w-5 flex-shrink-0 text-destructive" />
        <div>
          <p className="font-medium text-destructive">
            Error loading contracts
          </p>
          <p className="text-sm text-destructive/80">{error}</p>
        </div>
      </div>
    );
  }

  if (!contracts || contracts.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <FileIcon className="mx-auto h-8 w-8 text-muted-foreground/50" />
        <p className="mt-2 text-sm text-muted-foreground">
          No contracts found in this repository
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">
          Detected Contracts ({contracts.length})
        </h3>
      </div>

      <Tabs
        defaultValue="list"
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="compare">Compare</TabsTrigger>
        </TabsList>

        <TabsContent
          value="list"
          className="space-y-2"
        >
          {contracts.map((contract, index) => (
            <button
              key={index}
              onClick={() => {
                onSelectContract(contract);
                setExpandedContract(
                  expandedContract === contract.path ? null : contract.path
                );
              }}
              className={`w-full rounded-lg border p-3 text-left transition-all ${
                selectedContract?.path === contract.path
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  {selectedContract?.path === contract.path ? (
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  ) : (
                    <FileIcon className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">
                    {contract.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {contract.path}
                  </p>
                </div>
              </div>

              {/* Contract preview on expand */}
              {expandedContract === contract.path && (
                <div className="mt-3 border-t pt-3">
                  <pre className="max-h-32 overflow-auto rounded bg-muted p-2 text-xs">
                    {contract.content.substring(0, 500)}
                    {contract.content.length > 500 ? "..." : ""}
                  </pre>
                </div>
              )}
            </button>
          ))}
        </TabsContent>

        <TabsContent
          value="compare"
          className="space-y-4"
        >
          <div className="text-sm text-muted-foreground">
            Compare multiple contracts side-by-side
          </div>
          <div className="grid grid-cols-2 gap-4">
            {contracts.slice(0, 2).map((contract, index) => (
              <div
                key={index}
                className="rounded-lg border p-3"
                onClick={() => onSelectContract(contract)}
              >
                <p className="font-medium text-sm">{contract.name}</p>
                <pre className="mt-2 max-h-24 overflow-auto rounded bg-muted p-2 text-xs">
                  {contract.content.substring(0, 300)}...
                </pre>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Selected contract summary */}
      {selectedContract && (
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs font-medium text-muted-foreground">
            Selected Contract
          </p>
          <p className="mt-1 text-sm font-medium">{selectedContract.name}</p>
          <p className="text-xs text-muted-foreground">
            {selectedContract.path}
          </p>
        </div>
      )}

      <Button
        onClick={() => {
          if (selectedContract) {
            onSelectContract(selectedContract);
          }
        }}
        disabled={!selectedContract}
        className="w-full"
      >
        Proceed with {selectedContract?.name || "Selected Contract"}
      </Button>
    </div>
  );
}
