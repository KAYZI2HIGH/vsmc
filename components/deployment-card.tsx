"use client";

import { Deployment } from "@/lib/types";
import { Github, GitBranch, MoreVertical, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface DeploymentCardProps {
  deployment: Deployment;
}

// Generate project icon from repo name
function ProjectIcon({ name }: { name: string }) {
  const initials = name
    .split("-")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Generate a consistent color based on the name
  const colors = [
    "bg-yellow-500/20 text-yellow-500",
    "bg-blue-500/20 text-blue-500",
    "bg-green-500/20 text-green-500",
    "bg-purple-500/20 text-purple-500",
    "bg-pink-500/20 text-pink-500",
    "bg-indigo-500/20 text-indigo-500",
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold logo-font tracking-wider",
        colors[colorIndex]
      )}
    >
      {initials || name[0].toUpperCase()}
    </div>
  );
}

// Format date to "Nov 7" format
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}

// Get status icon and color
function StatusIndicator({ status }: { status: Deployment["status"] }) {
  const statusConfig = {
    pending: { color: "text-muted-foreground", bg: "bg-muted" },
    validating: { color: "text-blue-500", bg: "bg-blue-500/20" },
    building: { color: "text-yellow-500", bg: "bg-yellow-500/20" },
    ready: { color: "text-green-500", bg: "bg-green-500/20" },
    deploying: { color: "text-blue-500", bg: "bg-blue-500/20" },
    deployed: { color: "text-green-500", bg: "bg-green-500/20" },
    failed: { color: "text-red-500", bg: "bg-red-500/20" },
    cancelled: { color: "text-muted-foreground", bg: "bg-muted" },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <div
      className={cn(
        "flex h-6 w-6 items-center justify-center rounded-full",
        config.bg
      )}
    >
      <Activity className={cn("h-3.5 w-3.5", config.color)} />
    </div>
  );
}

// Truncate text with ellipsis
function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

// Generate deployment message/description
function getDeploymentMessage(deployment: Deployment): string {
  // Generate a realistic commit message style description
  const messages = [
    `Deploy ${deployment.contract_name} contract to ${deployment.network}`,
    `feat: Deploy ${deployment.contract_name} to ${deployment.network} network`,
    `Deploy ${deployment.contract_name} with constructor arguments`,
    `Add ${deployment.contract_name} deployment to ${deployment.network}`,
    `Deploy ${deployment.contract_name} smart contract`,
  ];
  
  // Use a simple hash of the deployment ID to pick a consistent message
  const hash = deployment.id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return messages[hash % messages.length];
}

// Generate contract URL (Celoscan)
function getContractUrl(deployment: Deployment): string | null {
  if (deployment.celoscan_url) {
    return deployment.celoscan_url;
  }
  if (deployment.contract_address) {
    const baseUrl =
      deployment.network === "mainnet"
        ? "https://celoscan.io/address"
        : "https://alfajores.celoscan.io/address";
    return `${baseUrl}/${deployment.contract_address}`;
  }
  return null;
}

export function DeploymentCard({ deployment }: DeploymentCardProps) {
  const contractUrl = getContractUrl(deployment);
  const deploymentMessage = getDeploymentMessage(deployment);
  
  // Generate display URL (contract address or network)
  const displayUrl = deployment.contract_address
    ? `${deployment.contract_address.slice(0, 6)}...${deployment.contract_address.slice(-4)}.celo`
    : `${deployment.github_repo_name}.${deployment.network}`;

  return (
    <div className="group flex items-center gap-4 px-4 py-3.5 hover:bg-muted/30 transition-colors cursor-pointer border-b">
      {/* Project Icon */}
      <div className="flex-shrink-0">
        <ProjectIcon name={deployment.github_repo_name} />
      </div>

      {/* Project Name and URL */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={contractUrl || `#`}
            className="font-semibold text-foreground hover:underline text-base leading-tight logo-font"
            onClick={(e) => {
              if (!contractUrl) {
                e.preventDefault();
              }
            }}
          >
            {deployment.github_repo_name}
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={contractUrl || deployment.github_repo_url}
            className="text-sm text-muted-foreground hover:text-foreground truncate"
            target={contractUrl ? "_blank" : undefined}
            rel={contractUrl ? "noopener noreferrer" : undefined}
            onClick={(e) => {
              if (!contractUrl) {
                e.preventDefault();
              }
            }}
          >
            {displayUrl}
          </Link>
          <span className="text-sm text-muted-foreground/70 truncate hidden sm:inline">
            {truncate(deploymentMessage, 40)}
          </span>
        </div>
      </div>

      {/* Date and Branch */}
      <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground flex-shrink-0 whitespace-nowrap">
        <span className="font-medium">{formatDate(deployment.created_at)}</span>
        <div className="flex items-center gap-1.5 text-muted-foreground/70">
          <GitBranch className="h-3.5 w-3.5" />
          <span>{deployment.github_branch}</span>
        </div>
      </div>

      {/* GitHub Repo Link */}
      <div className="hidden lg:flex flex-shrink-0">
        <Button
          variant="outline"
          size="sm"
          className="h-7 gap-1.5 px-2.5 text-xs bg-background/50 border-border/50 hover:bg-background"
          asChild
        >
          <Link
            href={deployment.github_repo_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <Github className="h-3 w-3" />
            <span className="max-w-[140px] truncate">
              {truncate(deployment.github_repo_full_name, 18)}
            </span>
          </Link>
        </Button>
      </div>

      {/* Status Indicator */}
      <div className="flex-shrink-0">
        <StatusIndicator status={deployment.status} />
      </div>

      {/* More Options */}
      <div className="flex-shrink-0">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertical className="h-4 w-4" />
              <span className="sr-only">More options</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            onClick={(e) => e.stopPropagation()}
          >
            <DropdownMenuItem asChild>
              <Link href={`/deployments/${deployment.id}`}>View Details</Link>
            </DropdownMenuItem>
            {contractUrl && (
              <DropdownMenuItem asChild>
                <Link
                  href={contractUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Celoscan
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <Link
                href={deployment.github_repo_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              Delete Deployment
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

