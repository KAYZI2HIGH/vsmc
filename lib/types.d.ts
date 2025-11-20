import NextAuth from "next-auth";

// ============================================================================
// NextAuth Types
// ============================================================================

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
    };
  }

  interface User {
    id: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
  }
}

// ============================================================================
// GitHub API Types
// ============================================================================

export interface GitHubRepository {
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  owner: {
    login: string;
    id: number;
    avatar_url: string;
    type: string;
  };
  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  clone_url: string;
  default_branch: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  archived: boolean;
  disabled: boolean;
}

export interface RepoEligibilityCheck {
  isEligible: boolean;
  hasHardhatConfig: boolean;
  hasContractsFolder: boolean;
  hasValidStructure: boolean;
  errors: string[];
  warnings: string[];
}

// ============================================================================
// Supabase Database Types
// ============================================================================

export type DeploymentStatus =
  | "pending"
  | "validating"
  | "building"
  | "ready"
  | "deploying"
  | "deployed"
  | "failed"
  | "cancelled";

export type JobStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type JobType = "validate" | "compile" | "deploy";

export interface Deployment {
  id: string;
  user_id: string;
  github_repo_id: number;
  github_repo_name: string;
  github_repo_full_name: string;
  github_repo_url: string;
  github_branch: string;
  github_commit_sha: string;
  contract_name: string;
  contract_path: string;
  constructor_args: ConstructorArg[];
  status: DeploymentStatus;
  network: "alfajores" | "mainnet";
  contract_address: string | null;
  transaction_hash: string | null;
  celoscan_url: string | null;
  created_at: string;
  updated_at: string;
  deployed_at: string | null;
}

export interface Job {
  id: string;
  deployment_id: string;
  type: JobType;
  status: JobStatus;
  started_at: string | null;
  completed_at: string | null;
  error_message: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface JobLog {
  id: string;
  job_id: string;
  level: "info" | "warn" | "error" | "debug";
  message: string;
  timestamp: string;
  created_at: string;
}

// ============================================================================
// Contract & Constructor Types
// ============================================================================

export type ConstructorArgType =
  | "string"
  | "uint256"
  | "address"
  | "bool"
  | "bytes";

export interface ConstructorArg {
  name: string;
  type: ConstructorArgType;
  value: string;
  required: boolean;
}

export interface ContractArtifact {
  contractName: string;
  abi: unknown[];
  bytecode: string;
  deployedBytecode?: string;
  metadata?: string;
}

export interface ContractInfo {
  name: string;
  path: string;
  constructorArgs: ConstructorArg[];
  artifact?: ContractArtifact;
}

// ============================================================================
// Deployment Configuration Types
// ============================================================================

export type DeploymentStep = "validate" | "build" | "deploy" | "done";

export interface DeploymentConfig {
  repo: GitHubRepository;
  branch: string;
  commitSha: string;
  contract: ContractInfo;
  network: "alfajores" | "mainnet";
  constructorArgs: ConstructorArg[];
}

export interface DeploymentProgress {
  step: DeploymentStep;
  status: DeploymentStatus;
  currentJobId: string | null;
  error: string | null;
}

// ============================================================================
// Hardhat Project Types
// ============================================================================

export interface HardhatConfig {
  solidity: {
    version: string;
    settings?: {
      optimizer?: {
        enabled: boolean;
        runs?: number;
      };
    };
  };
  networks?: Record<string, unknown>;
  paths?: {
    sources?: string;
    artifacts?: string;
    cache?: string;
  };
}

export interface HardhatProjectStructure {
  hasHardhatConfig: boolean;
  hasContractsFolder: boolean;
  contractsPath: string | null;
  hardhatConfigPath: string | null;
  detectedContracts: string[];
  isValid: boolean;
}

// ============================================================================
// Celo Blockchain Types
// ============================================================================

export type CeloNetwork = "alfajores" | "mainnet";

export interface CeloTransaction {
  hash: string;
  from: string;
  to: string | null;
  value: string;
  gas: string;
  gasPrice: string;
  nonce: number;
  blockNumber: number | null;
  blockHash: string | null;
  transactionIndex: number | null;
  status: "success" | "failed" | "pending";
}

export interface DeploymentTransaction extends CeloTransaction {
  contractAddress: string;
  celoscanUrl: string;
}

export interface CeloNetworkConfig {
  name: CeloNetwork;
  chainId: number;
  rpcUrl: string;
  explorerUrl: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

// ============================================================================
// Build & Compilation Types
// ============================================================================

export interface CompilationResult {
  success: boolean;
  artifacts: ContractArtifact[];
  errors: string[];
  warnings: string[];
  duration: number;
}

export interface BuildLimits {
  timeout: number; // milliseconds
  memory: number; // MB
  networkAccess: boolean;
  maxFileSize: number; // bytes
}

export interface BuildLog {
  level: "info" | "warn" | "error" | "debug";
  message: string;
  timestamp: string;
}

// ============================================================================
// UI State Types
// ============================================================================

export interface UIState {
  isLoading: boolean;
  error: string | null;
  isEmpty: boolean;
}

export interface PaginationParams {
  page: number;
  perPage: number;
  total?: number;
}

export interface RepoSearchParams extends PaginationParams {
  query?: string;
  sort?: "updated" | "created" | "name";
  order?: "asc" | "desc";
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}

// ============================================================================
// Form Validation Types
// ============================================================================

export interface ValidationError {
  field: string;
  message: string;
}

export interface FormState<T> {
  data: T;
  errors: ValidationError[];
  isValid: boolean;
  isDirty: boolean;
}

// ============================================================================
// Wallet Integration Types
// ============================================================================

export interface WalletConnection {
  address: string;
  chainId: number;
  isConnected: boolean;
  connector?: {
    id: string;
    name: string;
  };
}

export interface DeploymentSignature {
  transactionHash: string;
  signedBy: string;
  signedAt: string;
  network: CeloNetwork;
}

// ============================================================================
// Contract File Types (Phase 4)
// ============================================================================

export interface ContractFile {
  name: string;
  path: string;
  content: string;
  isCompiled: boolean;
}

export interface ParsedContract {
  name: string;
  path: string;
  abi: any[];
  bytecode: string;
  constructorParams: ConstructorArg[];
}

export interface ContractLoadResult {
  success: boolean;
  contracts: ContractFile[];
  totalCount: number;
  errors: string[];
}

export interface ContractCompileResult {
  success: boolean;
  contracts: ParsedContract[];
  duration: number;
  errors: string[];
  warnings: string[];
}

// ============================================================================
// Network Support Types (Phase 4)
// ============================================================================

export type SupportedNetwork =
  | "alfajores"
  | "celo-mainnet"
  | "mantle-sepolia"
  | "mantle-mainnet";

export interface NetworkConfig {
  id: SupportedNetwork;
  name: string;
  chainId: number;
  rpcUrl: string;
  explorerUrl: string;
  faucetUrl?: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  isTestnet: boolean;
  isSupported: boolean;
}
