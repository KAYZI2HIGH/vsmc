"use client";

import { Deployment } from "@/lib/types";
import { DeploymentCard } from "./deployment-card";
import { ScrollArea } from "./ui/scroll-area";

interface DeploymentListProps {
  deployments: Deployment[];
}

export function DeploymentList({ deployments }: DeploymentListProps) {
  if (deployments.length === 0) {
    return null;
  }

  return (
    <div className="w-full border rounded-lg bg-card/50 overflow-hidden">
      <ScrollArea className="h-[calc(100dvh-160px)]">
        {deployments.map((deployment, index) => (
          <DeploymentCard
            key={deployment.id}
            deployment={deployment}
          />
        ))}
      </ScrollArea>
    </div>
  );
}
