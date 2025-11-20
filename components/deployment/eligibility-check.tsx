"use client";

import {
  Loader,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RepoEligibilityCheck } from "@/lib/types.d";
import Link from "next/link";

interface EligibilityCheckProps {
  owner: string;
  repo: string;
  isLoading: boolean;
  eligibilityResult?: RepoEligibilityCheck;
  onRetry?: () => void;
}

export function EligibilityCheck({
  owner,
  repo,
  isLoading,
  eligibilityResult,
  onRetry,
}: EligibilityCheckProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-60px)] bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader
            className="animate-spin text-[#814AC8]"
            size={40}
          />
          <div className="text-center space-y-2">
            <p className="font-medium text-lg">Checking Repository</p>
            <p className="text-sm text-muted-foreground">
              Validating Hardhat configuration and contract structure...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!eligibilityResult) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-60px)] bg-background">
        <div className="text-center space-y-4">
          <AlertCircle
            className="mx-auto text-destructive"
            size={48}
          />
          <p className="text-lg font-medium">Unable to Check Repository</p>
          <p className="text-sm text-muted-foreground max-w-md">
            Something went wrong while checking the repository. Please try
            again.
          </p>
          <Button
            onClick={onRetry}
            variant="outline"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const isEligible = eligibilityResult.isEligible;

  return (
    <div className="min-h-[calc(100vh-60px)] bg-background">
      <div className="max-w-2xl mx-auto p-6">
        {/* Status Header */}
        <div className="mb-8">
          <div className="flex items-start gap-4 p-6 rounded-lg border-2 bg-card">
            {isEligible ? (
              <CheckCircle2
                className="text-green-500 shrink-0 mt-1"
                size={32}
              />
            ) : (
              <AlertCircle
                className="text-destructive shrink-0 mt-1"
                size={32}
              />
            )}
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">
                {isEligible
                  ? "Repository Ready for Deployment"
                  : "Repository Not Eligible"}
              </h1>
              <p className="text-muted-foreground">
                {isEligible
                  ? "Your repository meets all requirements for smart contract deployment."
                  : "Your repository needs to be fixed before deployment. See the details below for what needs to be addressed."}
              </p>
            </div>
          </div>
        </div>

        {/* Eligibility Checks */}
        <div className="space-y-4 mb-8">
          <h2 className="text-lg font-semibold">Validation Results</h2>

          {/* Hardhat Config Check */}
          <div
            className={`p-4 rounded-lg border-2 flex items-start gap-3 ${
              eligibilityResult.hasHardhatConfig
                ? "border-green-500/30 bg-green-500/5"
                : "border-destructive/30 bg-destructive/5"
            }`}
          >
            {eligibilityResult.hasHardhatConfig ? (
              <CheckCircle2
                className="text-green-500 shrink-0 mt-0.5"
                size={20}
              />
            ) : (
              <AlertCircle
                className="text-destructive shrink-0 mt-0.5"
                size={20}
              />
            )}
            <div>
              <p className="font-medium">Hardhat Configuration</p>
              <p className="text-sm text-muted-foreground">
                {eligibilityResult.hasHardhatConfig
                  ? "✓ Found hardhat.config.js or hardhat.config.ts"
                  : "✗ No hardhat.config.js or hardhat.config.ts found in root directory"}
              </p>
            </div>
          </div>

          {/* Contracts Folder Check */}
          <div
            className={`p-4 rounded-lg border-2 flex items-start gap-3 ${
              eligibilityResult.hasContractsFolder
                ? "border-green-500/30 bg-green-500/5"
                : "border-destructive/30 bg-destructive/5"
            }`}
          >
            {eligibilityResult.hasContractsFolder ? (
              <CheckCircle2
                className="text-green-500 shrink-0 mt-0.5"
                size={20}
              />
            ) : (
              <AlertCircle
                className="text-destructive shrink-0 mt-0.5"
                size={20}
              />
            )}
            <div>
              <p className="font-medium">Contracts Directory</p>
              <p className="text-sm text-muted-foreground">
                {eligibilityResult.hasContractsFolder
                  ? "✓ Found contracts/ directory"
                  : "✗ No contracts/ directory found in root"}
              </p>
            </div>
          </div>

          {/* Valid Structure Check */}
          <div
            className={`p-4 rounded-lg border-2 flex items-start gap-3 ${
              eligibilityResult.hasValidStructure
                ? "border-green-500/30 bg-green-500/5"
                : "border-yellow-500/30 bg-yellow-500/5"
            }`}
          >
            {eligibilityResult.hasValidStructure ? (
              <CheckCircle2
                className="text-green-500 shrink-0 mt-0.5"
                size={20}
              />
            ) : (
              <AlertTriangle
                className="text-yellow-500 shrink-0 mt-0.5"
                size={20}
              />
            )}
            <div>
              <p className="font-medium">Valid Project Structure</p>
              <p className="text-sm text-muted-foreground">
                {eligibilityResult.hasValidStructure
                  ? "✓ Solidity files found in contracts/ directory"
                  : "⚠ No .sol files detected in contracts/ directory"}
              </p>
            </div>
          </div>
        </div>

        {/* Errors */}
        {eligibilityResult.errors && eligibilityResult.errors.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-3 text-destructive">
              Required Fixes
            </h2>
            <div className="space-y-2">
              {eligibilityResult.errors.map((error, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3"
                >
                  <AlertCircle
                    className="text-destructive shrink-0 mt-0.5"
                    size={18}
                  />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warnings */}
        {eligibilityResult.warnings &&
          eligibilityResult.warnings.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-3 text-yellow-600">
                Warnings
              </h2>
              <div className="space-y-2">
                {eligibilityResult.warnings.map((warning, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex gap-3"
                  >
                    <AlertTriangle
                      className="text-yellow-600 shrink-0 mt-0.5"
                      size={18}
                    />
                    <p className="text-sm text-yellow-700">{warning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center pt-6 border-t">
          <Link href="/dashboard">
            <Button
              variant="outline"
              className="gap-2"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Button>
          </Link>
          {isEligible && (
            <Link href={`/dashboard/deploy?repo=${owner}/${repo}`}>
              <Button className="bg-[#814AC8] text-white hover:bg-[#814AC8]/90">
                Proceed to Deployment
              </Button>
            </Link>
          )}
          {!isEligible && onRetry && (
            <Button
              onClick={onRetry}
              variant="outline"
            >
              Retry Check
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
