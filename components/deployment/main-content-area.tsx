"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertCircle,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Loader,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ComingSoonContent } from "./coming-soon-content";

interface MainContentAreaProps {
  activeTab: string;
  deploymentStatus: "validate" | "waiting" | "build" | "signature" | "success";
  onStatusChange: (
    status: "validate" | "waiting" | "build" | "signature" | "success"
  ) => void;
  onCancel: () => void;
  error?: string | null;
  onClearError?: () => void;
}

export function MainContentArea({
  activeTab,
  deploymentStatus,
  onStatusChange,
  onCancel,
  error,
  onClearError,
}: MainContentAreaProps) {
  const [validationProgress, setValidationProgress] = useState(0);
  const [buildProgress, setBuildProgress] = useState(0);

  // Auto-start validation on mount (5 seconds)
  useEffect(() => {
    if (deploymentStatus === "validate") {
      setValidationProgress(0);
      const interval = setInterval(() => {
        setValidationProgress((prev) => {
          const next = prev + 2;
          return next >= 100 ? 100 : next;
        });
      }, 100);

      // Auto-transition to waiting after 5 seconds
      const timer = setTimeout(() => {
        onStatusChange("waiting");
      }, 5000);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [deploymentStatus, onStatusChange]);

  // Build timer (15 seconds)
  useEffect(() => {
    if (deploymentStatus === "build") {
      setBuildProgress(0);
      const interval = setInterval(() => {
        setBuildProgress((prev) => {
          const next = prev + 0.67;
          return next >= 100 ? 100 : next;
        });
      }, 100);

      // Auto-transition to signature after 15 seconds
      const timer = setTimeout(() => {
        onStatusChange("signature");
      }, 15000);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [deploymentStatus, onStatusChange]);

  // Show deployment content only for deployment tab
  if (activeTab !== "deployment") {
    return (
      <div className="h-full flex flex-col">
        {/* Deployment Stages Header - Hidden for non-deployment tabs */}
        <div className="border-b flex items-center gap-4 px-6 py-3 bg-muted/30 invisible" />

        {/* Coming Soon Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 h-full">
            <ComingSoonContent
              tabLabel={
                activeTab === "deployment-history"
                  ? "Deployment history"
                  : "Settings"
              }
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Deployment Stages/Tabs */}
      <div className="border-b flex items-center gap-4 px-6 py-3 bg-muted/30">
        <div className="text-sm font-medium">Deployment Progress</div>
        <div className="flex gap-4 ml-auto text-xs">
          <div className="flex items-center gap-1">
            {deploymentStatus === "validate" ? (
              <AlertCircle
                size={14}
                className="text-yellow-500 animate-pulse"
              />
            ) : deploymentStatus === "waiting" ||
              deploymentStatus === "build" ||
              deploymentStatus === "signature" ||
              deploymentStatus === "success" ? (
              <CheckCheck
                size={14}
                className="text-green-500"
              />
            ) : (
              <AlertCircle
                size={14}
                className="text-yellow-500"
              />
            )}
            <span>Validate</span>
          </div>
          <div className="flex items-center gap-1">
            {deploymentStatus === "build" ? (
              <AlertCircle
                size={14}
                className="text-yellow-500 animate-pulse"
              />
            ) : deploymentStatus === "signature" ||
              deploymentStatus === "success" ? (
              <CheckCheck
                size={14}
                className="text-green-500"
              />
            ) : (
              <Clock
                size={14}
                className="text-muted-foreground"
              />
            )}
            <span>Build</span>
          </div>
          <div className="flex items-center gap-1">
            {deploymentStatus === "signature" ? (
              <AlertCircle
                size={14}
                className="text-yellow-500 animate-pulse"
              />
            ) : deploymentStatus === "success" ? (
              <CheckCheck
                size={14}
                className="text-green-500"
              />
            ) : (
              <Clock
                size={14}
                className="text-muted-foreground"
              />
            )}
            <span>Deploy</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6 h-full">
          <div className="border rounded-lg bg-card h-full flex flex-col">
            {/* VALIDATION SECTION */}
            <div className="p-4 border-b flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3">
                {deploymentStatus === "validate" ||
                deploymentStatus === "waiting" ||
                error ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
                <span className="font-medium">Validation</span>
              </div>
              <div className="flex items-center gap-2">
                {error ? (
                  <AlertCircle
                    size={16}
                    className="text-destructive"
                  />
                ) : deploymentStatus !== "validate" ? (
                  <CheckCheck
                    size={16}
                    className="text-green-500"
                  />
                ) : null}
              </div>
            </div>

            {deploymentStatus === "validate" && (
              <div className="w-full min-h-[200px] flex-1 flex flex-col items-center justify-center border-b gap-4 py-8">
                <Loader
                  className="animate-spin text-primary"
                  size={32}
                />
                <div className="text-center space-y-2">
                  <p className="font-medium text-foreground">
                    Validating Deployment
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Checking contract structure...
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    Checking Hardhat config
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    Validating contracts
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-2 h-2 bg-muted rounded-full"></div>
                    Parsing constructor args
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mt-4">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-100"
                      style={{ width: `${validationProgress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="w-full min-h-[200px] flex-1 flex flex-col items-center justify-center border-b gap-4 py-8">
                <AlertCircle
                  className="text-destructive"
                  size={40}
                />
                <div className="text-center space-y-3">
                  <p className="font-medium text-foreground text-lg">
                    Validation Error
                  </p>
                  <p className="text-sm text-destructive/80 max-w-xs">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {deploymentStatus === "waiting" && !error && (
              <div className="w-full min-h-[200px] flex-1 flex flex-col items-center justify-center border-b gap-4 py-8">
                <AlertCircle
                  className="text-yellow-500 animate-pulse"
                  size={40}
                />
                <div className="text-center space-y-3">
                  <p className="font-medium text-foreground text-lg">
                    Ready for Deployment
                  </p>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Please configure your contract and deployment settings in
                    the sidebars, then click the DEPLOY button to proceed.
                  </p>
                </div>
              </div>
            )}

            {/* BUILD LOGS SECTION */}
            <div className="p-4 border-b flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3">
                {deploymentStatus === "build" ||
                deploymentStatus === "signature" ||
                deploymentStatus === "success" ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
                <span className="font-medium">Build Logs</span>
              </div>
              <div className="flex items-center gap-3">
                {deploymentStatus === "build" ? (
                  <>
                    <span className="text-sm font-medium text-muted-foreground">
                      {Math.round(buildProgress)}%
                    </span>
                    <Loader
                      size={18}
                      className="animate-spin"
                    />
                  </>
                ) : deploymentStatus === "signature" ||
                  deploymentStatus === "success" ? (
                  <CheckCheck
                    size={16}
                    className="text-green-500"
                  />
                ) : (
                  <Clock size={16} />
                )}
              </div>
            </div>

            {deploymentStatus === "build" && (
              <>
                <div className="p-2 px-4 flex items-center justify-between border-b">
                  <div className="flex items-center gap-3">
                    <Copy size={16} />
                    <span className="text-muted-foreground">Build output</span>
                  </div>
                </div>
                <ScrollArea className="flex-1 min-h-[200px] w-full border-b">
                  <div className="p-3 font-mono text-xs space-y-1 text-muted-foreground">
                    <div>
                      <span className="text-green-600">✓</span> Compiling
                      contracts...
                    </div>
                    <div>
                      <span className="text-green-600">✓</span> Loading solc
                      compiler
                    </div>
                    <div>
                      <span className="text-green-600">✓</span> Parsing
                      MyContract.sol
                    </div>
                    <div>
                      <span className="text-yellow-600">⚠</span> Unused
                      variable: temp
                    </div>
                    <div>
                      <span className="text-green-600">✓</span> Generating
                      bytecode
                    </div>
                    <div>
                      <span className="text-green-600">✓</span> Writing
                      artifacts
                    </div>
                    <div>
                      <span className="text-blue-600">→</span> Build completed
                      in {(buildProgress * 0.15).toFixed(1)}s
                    </div>
                  </div>
                </ScrollArea>
              </>
            )}

            {/* USER CONFIRMATION & SIGNING SECTION */}
            <div className="p-4 flex items-center justify-between transition-colors border-b">
              <div className="flex items-center gap-3">
                {deploymentStatus === "signature" ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
                <span className="font-medium">User Confirmation & Signing</span>
              </div>
              <div className="flex items-center gap-3">
                {deploymentStatus === "signature" ? (
                  <AlertCircle
                    size={16}
                    className="text-yellow-500 animate-pulse"
                  />
                ) : deploymentStatus === "success" ? (
                  <CheckCheck
                    size={16}
                    className="text-green-500"
                  />
                ) : (
                  <Clock size={16} />
                )}
              </div>
            </div>

            {deploymentStatus === "signature" && (
              <div className="p-6 space-y-4 flex-1">
                <div className="space-y-2">
                  <h3 className="font-medium">Review & Sign Transaction</h3>
                  <p className="text-sm text-muted-foreground">
                    Please review the deployment details and sign the
                    transaction with your wallet.
                  </p>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Gas Estimate</span>
                    <span className="font-mono">2,500,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Max Gas Price</span>
                    <span className="font-mono">0.5 CELO</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-sm font-medium">
                    <span>Max Total Cost</span>
                    <span className="font-mono">1,250 CELO</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={onCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => onStatusChange("success")}
                  >
                    <Loader
                      size={16}
                      className="mr-2 animate-spin"
                    />
                    Sign & Deploy
                  </Button>
                </div>
              </div>
            )}

            {deploymentStatus === "success" && (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-8">
                <div className="text-green-500">
                  <CheckCheck size={48} />
                </div>
                <div className="text-center space-y-2">
                  <p className="font-medium text-foreground text-lg">
                    Deployment Successful!
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Your contract has been deployed successfully.
                  </p>
                  <p className="text-xs text-muted-foreground mt-4">
                    Tx Hash:{" "}
                    <span className="font-mono">0x123abc...def789</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
