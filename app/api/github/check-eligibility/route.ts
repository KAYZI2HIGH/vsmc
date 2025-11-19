import { auth } from "@/lib/auth";
import { RepoEligibilityCheck } from "@/lib/types.d";

/**
 * Check if a GitHub repository is eligible for deployment
 * POST /api/github/check-eligibility
 * Body: { owner: string; repo: string }
 */
export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { owner, repo } = await req.json();

    if (!owner || !repo) {
      return Response.json(
        { error: "Missing owner or repo parameter" },
        { status: 400 }
      );
    }

    const accessToken = (session as any)?.accessToken;

    if (!accessToken) {
      return Response.json(
        { error: "GitHub token not found in session" },
        { status: 401 }
      );
    }

    const result: RepoEligibilityCheck = {
      isEligible: false,
      hasHardhatConfig: false,
      hasContractsFolder: false,
      hasValidStructure: false,
      errors: [],
      warnings: [],
    };

    // Check for hardhat.config.js or hardhat.config.ts
    const hardhatConfigNames = ["hardhat.config.js", "hardhat.config.ts"];

    for (const configName of hardhatConfigNames) {
      const configUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${configName}`;
      const configResponse = await fetch(configUrl, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "VSMC",
        },
      });

      if (configResponse.ok) {
        result.hasHardhatConfig = true;
        break;
      }
    }

    if (!result.hasHardhatConfig) {
      result.errors.push(
        "No hardhat.config.js or hardhat.config.ts found in root directory"
      );
    }

    // Check for contracts directory
    const contractsUrl = `https://api.github.com/repos/${owner}/${repo}/contents/contracts`;
    const contractsResponse = await fetch(contractsUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "VSMC",
      },
    });

    if (contractsResponse.ok) {
      result.hasContractsFolder = true;

      // Check for .sol files in contracts directory
      const contractsData = (await contractsResponse.json()) as any[];
      const hasSolidityFiles = contractsData.some((file) =>
        file.name.endsWith(".sol")
      );

      if (hasSolidityFiles) {
        result.hasValidStructure = true;
      } else {
        result.warnings.push("No .sol files found in contracts directory");
      }
    } else {
      result.errors.push("No contracts/ directory found");
    }

    // Check package.json for hardhat dependency
    const packageJsonUrl = `https://api.github.com/repos/${owner}/${repo}/contents/package.json`;
    const packageJsonResponse = await fetch(packageJsonUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "VSMC",
      },
    });

    if (packageJsonResponse.ok) {
      try {
        const content = await packageJsonResponse.json();
        // Decode base64 content
        const packageJsonContent = Buffer.from(
          content.content,
          "base64"
        ).toString("utf-8");
        const packageJson = JSON.parse(packageJsonContent);

        const hasHardhatDep =
          packageJson.devDependencies?.hardhat ||
          packageJson.dependencies?.hardhat;

        if (!hasHardhatDep) {
          result.warnings.push(
            "hardhat not found in package.json dependencies"
          );
        }
      } catch (e) {
        result.warnings.push("Could not parse package.json");
      }
    } else {
      result.warnings.push("package.json not found");
    }

    // Determine overall eligibility
    result.isEligible =
      result.hasHardhatConfig &&
      result.hasContractsFolder &&
      result.hasValidStructure &&
      result.errors.length === 0;

    return Response.json(result);
  } catch (error) {
    console.error("Error checking repo eligibility:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
