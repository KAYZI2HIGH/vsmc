import { auth } from "@/lib/auth";
import { GitHubRepository, RepoEligibilityCheck } from "@/lib/types.d";

/**
 * Fetch user's GitHub repositories
 * GET /api/github/repos?page=1&per_page=10&search=query
 */
export async function GET(req: Request) {
  try {
    const session = await auth();
    console.log(session)

    if (!session?.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(req.url);
    const page = url.searchParams.get("page") || "1";
    const per_page = url.searchParams.get("per_page") || "30";
    const search = url.searchParams.get("search") || "";

    // Get GitHub token from session
    const accessToken = (session as any).accessToken;

    if (!accessToken) {
      return Response.json(
        { error: "GitHub token not found in session" },
        { status: 401 }
      );
    }

    // Build GitHub API URL
    let githubUrl = `https://api.github.com/user/repos?per_page=${per_page}&page=${page}&sort=updated&direction=desc`;

    // Fetch repositories from GitHub API
    const reposResponse = await fetch(githubUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "VSMC",
      },
    });

    if (!reposResponse.ok) {
      throw new Error(`GitHub API error: ${reposResponse.statusText}`);
    }

    let repos: GitHubRepository[] = await reposResponse.json();

    // Filter by search term if provided
    if (search) {
      repos = repos.filter(
        (repo) =>
          repo.name.toLowerCase().includes(search.toLowerCase()) ||
          repo.full_name.toLowerCase().includes(search.toLowerCase()) ||
          (repo.description?.toLowerCase() || "").includes(search.toLowerCase())
      );
    }

    return Response.json({
      data: repos,
      page: parseInt(page),
      per_page: parseInt(per_page),
      total: repos.length,
    });
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
