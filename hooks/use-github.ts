import { useQuery } from "@tanstack/react-query";
import { GitHubRepository, ContractLoadResult } from "@/lib/types.d";

interface UseReposOptions {
  page?: number;
  per_page?: number;
  search?: string;
}

export function useRepos(options: UseReposOptions = {}) {
  const { page = 1, per_page = 30, search = "" } = options;

  return useQuery({
    queryKey: ["repos", { page, per_page, search }],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: per_page.toString(),
        ...(search && { search }),
      });

      const response = await fetch(`/api/github/repos?${params}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to fetch repositories");
      }

      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useCheckEligibility(owner: string, repo: string) {
  return useQuery({
    queryKey: ["eligibility", owner, repo],
    queryFn: async () => {
      const response = await fetch("/api/github/check-eligibility", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ owner, repo }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to check eligibility");
      }

      return response.json();
    },
    enabled: !!owner && !!repo,
  });
}

export function useContracts(owner: string | null, repo: string | null) {
  return useQuery({
    queryKey: ["contracts", owner, repo],
    queryFn: async () => {
      if (!owner || !repo) {
        throw new Error("No repository specified");
      }

      const response = await fetch(
        `/api/github/load-contracts?owner=${owner}&repo=${repo}`
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to load contracts");
      }

      return response.json() as Promise<ContractLoadResult>;
    },
    enabled: !!owner && !!repo,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
}
