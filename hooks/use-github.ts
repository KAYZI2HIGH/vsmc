import { useQuery } from "@tanstack/react-query";
import { GitHubRepository } from "@/lib/types.d";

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
