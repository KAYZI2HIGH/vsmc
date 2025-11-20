"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConstructorParamRow } from "./constructor-param-row";
import { PlusCircle, Download } from "lucide-react";
import {
  BLOCKCHAINS,
  BlockchainConfig,
  ConstructorParam,
  DeploymentState,
} from "@/lib/deployment-types";

interface ConfigurationPanelProps {
  deploymentState: DeploymentState;
  onBlockchainChange: (blockchain: string) => void;
  onNetworkChange: (network: string) => void;
  onAddConstructorParam: () => void;
  onUpdateConstructorParam: (id: string, field: string, value: string) => void;
  onRemoveConstructorParam: (id: string) => void;
  deploymentStatus: "validate" | "waiting" | "build" | "signature" | "success";
  onDeploy: () => void;
  onCancel: () => void;
  deploymentError?: string | null;
}

export function ConfigurationPanel({
  deploymentState,
  onBlockchainChange,
  onNetworkChange,
  onAddConstructorParam,
  onUpdateConstructorParam,
  onRemoveConstructorParam,
  deploymentStatus,
  onDeploy,
  onCancel,
  deploymentError,
}: ConfigurationPanelProps) {
  const currentBlockchain = BLOCKCHAINS.find(
    (b) => b.id === deploymentState.blockchain
  );
  const availableNetworks = currentBlockchain?.networks || [];

  return (
    <div className="h-full flex flex-col bg-muted/20">
      {/* Action Buttons */}
      <div className="flex h-12 border-b shrink-0">
        <Button
          variant="ghost"
          className="flex-1 border-r h-full rounded-none text-xs font-medium"
          onClick={onCancel}
        >
          CANCEL
        </Button>
        <Button
          disabled={deploymentStatus !== "waiting" || !!deploymentError}
          onClick={onDeploy}
          className="flex-1 h-full rounded-none bg-[#814AC8] text-white hover:bg-[#814AC8]/90 text-xs font-medium flex items-center justify-center gap-2"
        >
          <Download size={16} />
          DEPLOY
        </Button>
      </div>

      {/* Configuration Sections - Scrollable */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Blockchain Configuration */}
        <div className="border-b p-4">
          <p className="text-xs font-semibold text-muted-foreground mb-3">
            BLOCKCHAIN CONFIGURATION
          </p>
          <div className="space-y-4">
            {/* Blockchain Select */}
            <div className="space-y-2 flex gap-4 items-center">
              <label className="text-xs font-medium text-muted-foreground">
                Blockchain
              </label>
              <Select
                value={deploymentState.blockchain}
                onValueChange={onBlockchainChange}
              >
                <SelectTrigger className="h-8 text-xs w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Available Blockchains</SelectLabel>
                    {BLOCKCHAINS.map((bc) => (
                      <SelectItem
                        key={bc.id}
                        value={bc.id}
                      >
                        {bc.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Network Select - Dynamically Updated */}
            <div className="space-y-2 flex gap-4 items-center">
              <label className="text-xs font-medium text-muted-foreground">
                Network
              </label>
              <Select
                value={deploymentState.network}
                onValueChange={onNetworkChange}
              >
                <SelectTrigger className="h-8 text-xs w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>
                      {currentBlockchain?.name} Networks
                    </SelectLabel>
                    {availableNetworks.map((network) => (
                      <SelectItem
                        key={network.id}
                        value={network.id}
                      >
                        {network.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Constructor Parameters */}
        <div className="border-b p-4 flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-muted-foreground">
              CONSTRUCTOR PARAMETERS
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={onAddConstructorParam}
              className="h-6 w-6 p-0"
            >
              <PlusCircle size={16} />
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-3 pr-4">
              {deploymentState.constructorParams.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No parameters added yet.
                  <br />
                  Click the + button to add.
                </p>
              ) : (
                deploymentState.constructorParams.map((param) => (
                  <ConstructorParamRow
                    key={param.id}
                    param={param}
                    onUpdate={onUpdateConstructorParam}
                    onRemove={onRemoveConstructorParam}
                  />
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Summary */}
        <div className="p-4 border-t">
          <p className="text-xs font-semibold text-muted-foreground mb-3">
            DEPLOYMENT SUMMARY
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Blockchain:</span>
              <span className="font-medium">{currentBlockchain?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Network:</span>
              <span className="font-medium">
                {availableNetworks.find((n) => n.id === deploymentState.network)
                  ?.name || "Select network"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Parameters:</span>
              <span className="font-medium">
                {deploymentState.constructorParams.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
