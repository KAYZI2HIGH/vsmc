/**
 * /api/github/load-contracts
 * Load and parse contracts from a GitHub repository
 */

import { auth } from "@/lib/auth";
import { ContractFile, ContractLoadResult } from "@/lib/types";

/**
 * Get the default branch for a repository
 */
async function getDefaultBranch(
  owner: string,
  repo: string,
  accessToken: string
): Promise<string> {
  const url = `https://api.github.com/repos/${owner}/${repo}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github.v3+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get repo info`);
  }

  const data = await response.json();
  return data.default_branch || "main";
}

/**
 * Recursively fetch files from GitHub using Tree API
 * Endpoint: GET /repos/{owner}/{repo}/git/trees/{tree_sha}?recursive=1
 */
async function fetchRepoFiles(
  owner: string,
  repo: string,
  path: string,
  accessToken: string,
  branch: string
): Promise<{ files: any[]; truncated: boolean }> {
  // First, get the tree SHA for the contracts directory from the branch
  const treeUrl = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`;

  const response = await fetch(treeUrl, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github.v3+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`GitHub API error: ${error.message}`);
  }

  const data = await response.json();

  // Filter for files in the contracts/ directory
  const contractsFiles = (data.tree || []).filter(
    (file: any) =>
      file.path && file.path.startsWith(path + "/") && file.type === "blob"
  );

  return {
    files: contractsFiles,
    truncated: data.truncated || false,
  };
}

/**
 * Fetch file content from GitHub
 */
async function fetchFileContent(
  owner: string,
  repo: string,
  filePath: string,
  accessToken: string,
  branch: string = "HEAD"
): Promise<string> {
  const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch file: ${filePath}`);
  }

  return response.text();
}

/**
 * GET /api/github/load-contracts?owner=&repo=
 * Load all Solidity contracts from a repo
 */
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || !session.accessToken) {
      const response: ContractLoadResult = {
        success: false,
        contracts: [],
        totalCount: 0,
        errors: ["Unauthorized - no access token"],
      };
      return new Response(JSON.stringify(response), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const url = new URL(request.url);
    const owner = url.searchParams.get("owner");
    const repo = url.searchParams.get("repo");

    if (!owner || !repo) {
      const response: ContractLoadResult = {
        success: false,
        contracts: [],
        totalCount: 0,
        errors: ["Missing owner or repo parameter"],
      };
      return new Response(JSON.stringify(response), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Get the default branch for this repo
    const branch = await getDefaultBranch(owner, repo, session.accessToken);

    // Fetch contracts/ directory tree
    const contractsPath = "contracts";
    const result = await fetchRepoFiles(
      owner,
      repo,
      contractsPath,
      session.accessToken,
      branch
    );

    // Filter for .sol files
    const solidityFiles = result.files.filter(
      (file: any) => file.type === "blob" && file.path.endsWith(".sol")
    );

    // If no contracts found, return early
    if (solidityFiles.length === 0) {
      const response: ContractLoadResult = {
        success: false,
        contracts: [],
        totalCount: 0,
        errors: ["No Solidity files found in contracts/ directory"],
      };
      return new Response(JSON.stringify(response), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (result.truncated) {
      const response: ContractLoadResult = {
        success: false,
        contracts: [],
        totalCount: 0,
        errors: ["Repository too large - truncated tree response"],
      };
      return new Response(JSON.stringify(response), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Load contract files with content
    const contracts: ContractFile[] = [];
    const errors: string[] = [];

    for (const file of solidityFiles.slice(0, 50)) {
      // Limit to 50 files for performance
      try {
        const content = await fetchFileContent(
          owner,
          repo,
          file.path,
          session.accessToken,
          branch
        );

        contracts.push({
          name: file.path.split("/").pop() || file.path,
          path: file.path,
          content,
          isCompiled: false,
        });
      } catch (err) {
        errors.push(
          `Failed to load ${file.path}: ${
            err instanceof Error ? err.message : "Unknown error"
          }`
        );
      }
    }

    const response: ContractLoadResult = {
      success: contracts.length > 0,
      contracts,
      totalCount: solidityFiles.length,
      errors,
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error loading contracts:", error);
    const response: ContractLoadResult = {
      success: false,
      contracts: [],
      totalCount: 0,
      errors: [
        error instanceof Error ? error.message : "Failed to load contracts",
      ],
    };
    return new Response(JSON.stringify(response), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
