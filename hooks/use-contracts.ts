/**
 * useContracts - React Query hook for loading contracts from a repository
 */

import { useQuery } from "@tanstack/react-query";
import { ContractLoadResult, ParsedContract } from "@/lib/types";
import { parseContractArtifact } from "@/lib/contract-parser";

/**
 * Load contracts from a GitHub repository
 */
async function loadContracts(
  owner: string | null,
  repo: string | null
): Promise<ContractLoadResult> {
  if (!owner || !repo) {
    return {
      success: false,
      contracts: [],
      totalCount: 0,
      errors: ["No repository specified"],
    };
  }

  const response = await fetch(
    `/api/github/load-contracts?owner=${owner}&repo=${repo}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to load contracts");
  }

  return response.json();
}

/**
 * Simulate contract compilation (returns parsed artifacts)
 * In Phase 5, this will call a backend compiler service
 */
async function compileContracts(
  owner: string,
  repo: string
): Promise<ParsedContract[]> {
  // For now, return empty - Phase 5 will integrate actual compilation
  // This would call: POST /api/github/compile-contracts
  return [];
}

/**
 * Hook to load contracts from a repository
 */
export function useContracts(owner: string | null, repo: string | null) {
  return useQuery({
    queryKey: ["contracts", owner, repo],
    queryFn: () => loadContracts(owner, repo),
    enabled: !!owner && !!repo,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
}

/**
 * Hook to compile contracts (Phase 5)
 */
export function useCompileContracts(owner: string | null, repo: string | null) {
  return useQuery({
    queryKey: ["compiled-contracts", owner, repo],
    queryFn: () => compileContracts(owner || "", repo || ""),
    enabled: false, // Manually triggered in Phase 5
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}
