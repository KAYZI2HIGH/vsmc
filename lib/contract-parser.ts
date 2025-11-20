/**
 * Contract Parser - Extracts contract info from files
 * Parses Solidity files and artifacts to extract ABI, bytecode, constructor params
 */

import {
  ContractFile,
  ParsedContract,
  ConstructorArg,
  ConstructorArgType,
} from "./types";

/**
 * Extract constructor parameters from ABI
 */
export function extractConstructorParams(abi: any[]): ConstructorArg[] {
  const abiArray = Array.isArray(abi) ? abi : [];
  const constructorItem = abiArray.find(
    (item: any) => item.type === "constructor"
  );

  if (!constructorItem || !constructorItem.inputs) {
    return [];
  }

  return constructorItem.inputs.map((input: any) => ({
    name: input.name || "",
    type: mapSolidityTypeToConstructorType(input.type),
    value: "",
    required: true,
  }));
}

/**
 * Map Solidity types to supported constructor arg types
 */
function mapSolidityTypeToConstructorType(
  solidityType: string
): ConstructorArgType {
  if (solidityType.startsWith("uint")) return "uint256";
  if (solidityType.startsWith("int")) return "uint256";
  if (solidityType === "address") return "address";
  if (solidityType === "bool") return "bool";
  if (solidityType.startsWith("bytes")) return "bytes";
  if (solidityType === "string") return "string";
  return "string"; // default
}

/**
 * Parse contract artifact (JSON) file
 */
export function parseContractArtifact(
  filename: string,
  artifactContent: string
): ParsedContract | null {
  try {
    const artifact = JSON.parse(artifactContent);

    // Extract contract name from filename or artifact
    const contractName = artifact.contractName || filename.replace(".json", "");

    // Get ABI and bytecode
    const abi = artifact.abi || [];
    const bytecode = artifact.bytecode || artifact.deployedBytecode || "";

    // Extract constructor parameters
    const constructorParams = extractConstructorParams(abi);

    return {
      name: contractName,
      path: filename,
      abi,
      bytecode,
      constructorParams,
    };
  } catch (error) {
    console.error(`Failed to parse artifact ${filename}:`, error);
    return null;
  }
}

/**
 * Validate if a file is a Solidity contract file
 */
export function isSolidityFile(filename: string): boolean {
  return filename.endsWith(".sol");
}

/**
 * Validate if a file is a contract artifact (compiled JSON)
 */
export function isArtifactFile(filename: string): boolean {
  return filename.endsWith(".json");
}

/**
 * Extract contract name from Solidity file content
 */
export function extractContractNameFromSolidity(
  content: string
): string | null {
  // Match: contract ContractName { or contract ContractName is Base {
  const match = content.match(/contract\s+(\w+)\s*(?:is|{)/);
  return match ? match[1] : null;
}

/**
 * Parse Solidity file to get contract info
 */
export function parseSolidityFile(
  filename: string,
  content: string
): ContractFile {
  return {
    name: filename.replace(".sol", ""),
    path: filename,
    content,
    isCompiled: false,
  };
}

/**
 * Get all contract files from a file list
 */
export function getContractFiles(files: ContractFile[]): ContractFile[] {
  return files.filter((f) => isSolidityFile(f.path));
}

/**
 * Get all artifact files from a file list
 */
export function getArtifactFiles(files: ContractFile[]): ContractFile[] {
  return files.filter((f) => isArtifactFile(f.path));
}
