// ============================================================================
// GitHub API Dummy Data
// ============================================================================

import { ValidationError } from "next/dist/compiled/amphtml-validator";
import {
  ApiResponse,
  BuildLimits,
  BuildLog,
  CeloNetworkConfig,
  CeloTransaction,
  CompilationResult,
  ConstructorArg,
  ContractArtifact,
  ContractInfo,
  Deployment,
  DeploymentConfig,
  DeploymentProgress,
  DeploymentSignature,
  DeploymentTransaction,
  FormState,
  GitHubRepository,
  HardhatConfig,
  HardhatProjectStructure,
  Job,
  JobLog,
  PaginatedResponse,
  PaginationParams,
  RepoEligibilityCheck,
  RepoSearchParams,
  UIState,
  WalletConnection,
} from "./types";

export const dummyGitHubRepository: GitHubRepository = {
  id: 123456789,
  node_id: "R_kgDOGfzDdQ",
  name: "celo-nft-marketplace",
  full_name: "web3developer/celo-nft-marketplace",
  owner: {
    login: "web3developer",
    id: 987654321,
    avatar_url: "https://avatars.githubusercontent.com/u/987654321?v=4",
    type: "User",
  },
  private: false,
  html_url: "https://github.com/web3developer/celo-nft-marketplace",
  description: "ERC721 NFT marketplace with built-in staking rewards on Celo",
  fork: false,
  url: "https://api.github.com/repos/web3developer/celo-nft-marketplace",
  created_at: "2024-06-15T10:30:00Z",
  updated_at: "2024-11-08T14:45:00Z",
  pushed_at: "2024-11-08T14:40:00Z",
  clone_url: "https://github.com/web3developer/celo-nft-marketplace.git",
  default_branch: "main",
  language: "Solidity",
  stargazers_count: 42,
  forks_count: 8,
  archived: false,
  disabled: false,
};

export const dummyRepoEligibilityCheck: RepoEligibilityCheck = {
  isEligible: true,
  hasHardhatConfig: true,
  hasContractsFolder: true,
  hasValidStructure: true,
  errors: [],
  warnings: ["No package.json found, but Hardhat config is present"],
};

// ============================================================================
// Deployment & Job Dummy Data
// ============================================================================

export const dummyDeployment: Deployment = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  user_id: "auth|123456789",
  github_repo_id: 123456789,
  github_repo_name: "celo-nft-marketplace",
  github_repo_full_name: "web3developer/celo-nft-marketplace",
  github_repo_url: "https://github.com/web3developer/celo-nft-marketplace",
  github_branch: "main",
  github_commit_sha: "f7a1b2c3d4e5f67890123456789012345678901a",
  contract_name: "CeloNFTMarketplace",
  contract_path: "contracts/CeloNFTMarketplace.sol",
  constructor_args: [
    {
      name: "platformFeePercentage",
      type: "uint256",
      value: "250",
      required: true,
    },
    {
      name: "feeRecipient",
      type: "address",
      value: "0x7a1234567890123456789012345678901234567a",
      required: true,
    },
  ],
  status: "deployed",
  network: "alfajores",
  contract_address: "0x742d35Cc6634C0532925a3b8D4B5e3a3A6C8b9a1",
  transaction_hash:
    "0xabc123def456abc123def456abc123def456abc123def456abc123def456abc1",
  celoscan_url:
    "https://alfajores.celoscan.io/address/0x742d35Cc6634C0532925a3b8D4B5e3a3A6C8b9a1",
  created_at: "2024-11-08T10:00:00Z",
  updated_at: "2024-11-08T10:15:00Z",
  deployed_at: "2024-11-08T10:14:30Z",
};

export const dummyJob: Job = {
  id: "660e8400-e29b-41d4-a716-446655440001",
  deployment_id: "550e8400-e29b-41d4-a716-446655440000",
  type: "compile",
  status: "completed",
  started_at: "2024-01-20T10:05:00Z",
  completed_at: "2024-01-20T10:07:30Z",
  error_message: null,
  metadata: {
    compilation_time: 2.5,
    contracts_compiled: 1,
    solc_version: "0.8.19",
  },
  created_at: "2024-01-20T10:05:00Z",
  updated_at: "2024-01-20T10:07:30Z",
};

export const dummyJobLogs: JobLog[] = [
  {
    id: "770e8400-e29b-41d4-a716-446655440002",
    job_id: "660e8400-e29b-41d4-a716-446655440001",
    level: "info",
    message: "🔨 Starting Hardhat compilation for Celo network...",
    timestamp: "2024-11-08T10:05:01Z",
    created_at: "2024-11-08T10:05:01Z",
  },
  {
    id: "770e8400-e29b-41d4-a716-446655440003",
    job_id: "660e8400-e29b-41d4-a716-446655440001",
    level: "info",
    message: "📦 Compiling 1 Solidity contract (solc v0.8.20)",
    timestamp: "2024-11-08T10:05:02Z",
    created_at: "2024-11-08T10:05:02Z",
  },
  {
    id: "770e8400-e29b-41d4-a716-446655440005",
    job_id: "660e8400-e29b-41d4-a716-446655440001",
    level: "info",
    message: "✅ CeloNFTMarketplace.sol compiled successfully",
    timestamp: "2024-11-08T10:05:45Z",
    created_at: "2024-11-08T10:05:45Z",
  },
  {
    id: "770e8400-e29b-41d4-a716-446655440004",
    job_id: "660e8400-e29b-41d4-a716-446655440001",
    level: "info",
    message: "✨ Compilation complete! ABI and bytecode ready for deployment.",
    timestamp: "2024-11-08T10:07:30Z",
    created_at: "2024-11-08T10:07:30Z",
  },
];

// ============================================================================
// Contract & Constructor Dummy Data
// ============================================================================

export const dummyConstructorArgs: ConstructorArg[] = [
  {
    name: "initialOwner",
    type: "address",
    value: "0x7a1234567890123456789012345678901234567a",
    required: true,
  },
  {
    name: "platformFeePercentage",
    type: "uint256",
    value: "250",
    required: true,
  },
  {
    name: "baseTokenURI",
    type: "string",
    value: "ipfs://QmXxxx/",
    required: false,
  },
  {
    name: "maxSupply",
    type: "uint256",
    value: "5000",
    required: false,
  },
];

export const dummyContractArtifact: ContractArtifact = {
  contractName: "MyNFT",
  abi: [
    {
      inputs: [
        {
          internalType: "string",
          name: "name_",
          type: "string",
        },
        {
          internalType: "string",
          name: "symbol_",
          type: "string",
        },
      ],
      stateMutability: "nonpayable",
      type: "constructor",
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: "address",
          name: "owner",
          type: "address",
        },
        {
          indexed: true,
          internalType: "address",
          name: "approved",
          type: "address",
        },
        {
          indexed: true,
          internalType: "uint256",
          name: "tokenId",
          type: "uint256",
        },
      ],
      name: "Approval",
      type: "event",
    },
  ],
  bytecode: "0x608060405234801561001057600080fd5b506040516101...",
  deployedBytecode: "0x60806040526004361061004c5760003560e01c8063...",
  metadata: '{"compiler":{"version":"0.8.19"},"settings":{...}}',
};

export const dummyContractInfo: ContractInfo = {
  name: "MyNFT",
  path: "contracts/MyNFT.sol",
  constructorArgs: dummyConstructorArgs,
  artifact: dummyContractArtifact,
};

// ============================================================================
// Deployment Configuration Dummy Data
// ============================================================================

export const dummyDeploymentConfig: DeploymentConfig = {
  repo: dummyGitHubRepository,
  branch: "main",
  commitSha: "a1b2c3d4e5f67890123456789012345678901234",
  contract: dummyContractInfo,
  network: "alfajores",
  constructorArgs: dummyConstructorArgs,
};

export const dummyDeploymentProgress: DeploymentProgress = {
  step: "deploy",
  status: "deploying",
  currentJobId: "660e8400-e29b-41d4-a716-446655440005",
  error: null,
};

// ============================================================================
// Hardhat Project Dummy Data
// ============================================================================

export const dummyHardhatConfig: HardhatConfig = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    alfajores: {
      url: "https://alfajores-forno.celo-testnet.org",
      accounts: ["${PRIVATE_KEY}"],
    },
  },
  paths: {
    sources: "./contracts",
    artifacts: "./artifacts",
    cache: "./cache",
  },
};

export const dummyHardhatProjectStructure: HardhatProjectStructure = {
  hasHardhatConfig: true,
  hasContractsFolder: true,
  contractsPath: "./contracts",
  hardhatConfigPath: "./hardhat.config.js",
  detectedContracts: ["MyNFT.sol", "MyToken.sol", "Marketplace.sol"],
  isValid: true,
};

// ============================================================================
// Celo Blockchain Dummy Data
// ============================================================================

export const dummyCeloTransaction: CeloTransaction = {
  hash: "0x89c5f8a1b2c3d4e5f678901234567890123456789012345678901234567890123",
  from: "0x1234567890123456789012345678901234567890",
  to: null,
  value: "0",
  gas: "21000",
  gasPrice: "25000000000",
  nonce: 5,
  blockNumber: 12345678,
  blockHash:
    "0xabc123def456abc123def456abc123def456abc123def456abc123def456abc1",
  transactionIndex: 2,
  status: "success",
};

export const dummyDeploymentTransaction: DeploymentTransaction = {
  ...dummyCeloTransaction,
  contractAddress: "0x742d35Cc6634C0532925a3b8D4B5e3a3A6C8b9a1",
  celoscanUrl:
    "https://alfajores.celoscan.io/address/0x742d35Cc6634C0532925a3b8D4B5e3a3A6C8b9a1",
};

export const dummyCeloNetworkConfig: CeloNetworkConfig = {
  name: "alfajores",
  chainId: 44787,
  rpcUrl: "https://alfajores-forno.celo-testnet.org",
  explorerUrl: "https://alfajores.celoscan.io",
  nativeCurrency: {
    name: "Celo",
    symbol: "CELO",
    decimals: 18,
  },
};

// ============================================================================
// Build & Compilation Dummy Data
// ============================================================================

export const dummyCompilationResult: CompilationResult = {
  success: true,
  artifacts: [dummyContractArtifact],
  errors: [],
  warnings: ["SPDX license identifier not provided in source file"],
  duration: 2.5,
};

export const dummyBuildLimits: BuildLimits = {
  timeout: 300000, // 5 minutes
  memory: 512, // 512MB
  networkAccess: false,
  maxFileSize: 10485760, // 10MB
};

export const dummyBuildLogs: BuildLog[] = [
  {
    level: "info",
    message: "📥 Cloning repository from GitHub...",
    timestamp: "2024-11-08T10:00:00Z",
  },
  {
    level: "info",
    message: "✅ Repository cloned successfully",
    timestamp: "2024-11-08T10:00:15Z",
  },
  {
    level: "info",
    message: "📚 Installing npm dependencies...",
    timestamp: "2024-11-08T10:00:30Z",
  },
  {
    level: "info",
    message:
      "✅ Dependencies installed (hardhat@2.19.4, @openzeppelin/contracts@4.9.3)",
    timestamp: "2024-11-08T10:01:30Z",
  },
  {
    level: "info",
    message: "🔍 Validating hardhat.config.js and contracts/",
    timestamp: "2024-11-08T10:01:45Z",
  },
  {
    level: "info",
    message: "🔨 Running Hardhat compilation with optimization...",
    timestamp: "2024-11-08T10:02:00Z",
  },
  {
    level: "info",
    message: "✅ Compilation successful (1.2s)",
    timestamp: "2024-11-08T10:02:10Z",
  },
  {
    level: "info",
    message: "📊 Generated ABI and artifacts for CeloNFTMarketplace",
    timestamp: "2024-11-08T10:02:20Z",
  },
];

// ============================================================================
// UI State Dummy Data
// ============================================================================

export const dummyUIState: UIState = {
  isLoading: false,
  error: null,
  isEmpty: false,
};

export const dummyPaginationParams: PaginationParams = {
  page: 1,
  perPage: 10,
  total: 25,
};

export const dummyRepoSearchParams: RepoSearchParams = {
  ...dummyPaginationParams,
  query: "nft",
  sort: "updated",
  order: "desc",
};

// ============================================================================
// API Response Dummy Data
// ============================================================================

export const dummyApiResponse: ApiResponse<Deployment> = {
  data: dummyDeployment,
  error: null,
  success: true,
};

export const dummyPaginatedResponse: PaginatedResponse<Deployment> = {
  data: [
    dummyDeployment,
    { ...dummyDeployment, id: "550e8400-e29b-41d4-a716-446655440001" },
  ],
  pagination: {
    page: 1,
    perPage: 10,
    total: 2,
    totalPages: 1,
  },
};

// ============================================================================
// Form Validation Dummy Data
// ============================================================================

export const dummyValidationError: ValidationError = {
  field: "contractName",
  message: "Contract name is required",
};

export const dummyFormState: FormState<DeploymentConfig> = {
  data: dummyDeploymentConfig,
  errors: [dummyValidationError],
  isValid: false,
  isDirty: true,
};

// ============================================================================
// Wallet Integration Dummy Data
// ============================================================================

export const dummyWalletConnection: WalletConnection = {
  address: "0x1234567890123456789012345678901234567890",
  chainId: 44787,
  isConnected: true,
  connector: {
    id: "metaMask",
    name: "MetaMask",
  },
};

export const dummyDeploymentSignature: DeploymentSignature = {
  transactionHash:
    "0x89c5f8a1b2c3d4e5f678901234567890123456789012345678901234567890123",
  signedBy: "0x1234567890123456789012345678901234567890",
  signedAt: "2024-01-20T10:14:00Z",
  network: "alfajores",
};

// ============================================================================
// Collections for Testing
// ============================================================================

export const dummyDeployments: Deployment[] = [
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440000",
    github_repo_name: "celo-nft-marketplace",
    github_repo_full_name: "web3developer/celo-nft-marketplace",
    contract_name: "CeloNFTMarketplace",
    status: "deployed",
    created_at: "2024-11-08T10:00:00Z",
  },
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440001",
    github_repo_name: "celo-token-staking",
    github_repo_full_name: "web3developer/celo-token-staking",
    contract_name: "TokenStakingPool",
    status: "deployed",
    contract_address: "0x8a2e4f5d6c9b1a3e7f8c2d4b6a9e1f3c5d7b8a0",
    transaction_hash:
      "0xdef456abc123def456abc123def456abc123def456abc123def456abc123def4",
    created_at: "2024-11-07T08:30:00Z",
  },
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440002",
    github_repo_name: "celo-governance-dao",
    github_repo_full_name: "web3developer/celo-governance-dao",
    contract_name: "GovernanceDAO",
    status: "deployed",
    contract_address: "0x9b3e5f7a8c1d2e4f6b9a8c7d5e3f1b9a7c5e3d1f",
    created_at: "2024-11-06T14:20:00Z",
  },
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440003",
    github_repo_name: "usdc-bridge",
    github_repo_full_name: "web3developer/usdc-bridge",
    contract_name: "USDCBridge",
    status: "deployed",
    contract_address: "0x7d2f5e9c8a1b3d4e6c7a8b9d1e2f3a4b5c6d7e8f",
    created_at: "2024-11-06T12:15:00Z",
  },
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440004",
    github_repo_name: "celo-lending-protocol",
    github_repo_full_name: "web3developer/celo-lending-protocol",
    contract_name: "LendingProtocol",
    status: "deployed",
    contract_address: "0x7c4e6f8a9b2d3e5f7a9c1d4b6e8f2a5c7d9e1b3f",
    created_at: "2024-10-25T16:45:00Z",
  },
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440005",
    github_repo_name: "celo-dex-router",
    github_repo_full_name: "web3developer/celo-dex-router",
    contract_name: "DEXRouter",
    status: "building",
    contract_address: null,
    transaction_hash: null,
    created_at: "2024-11-08T15:00:00Z",
  },
  {
    ...dummyDeployment,
    id: "550e8400-e29b-41d4-a716-446655440006",
    github_repo_name: "celo-reward-distributor",
    github_repo_full_name: "web3developer/celo-reward-distributor",
    contract_name: "RewardDistributor",
    status: "ready",
    contract_address: null,
    transaction_hash: null,
    created_at: "2024-11-08T13:30:00Z",
  },
];

export const dummyGitHubRepositories: GitHubRepository[] = [
  dummyGitHubRepository,
  {
    ...dummyGitHubRepository,
    id: 987654321,
    name: "celo-token-staking",
    full_name: "web3developer/celo-token-staking",
    description: "ERC20 token staking contract with variable APY rewards",
  },
  {
    ...dummyGitHubRepository,
    id: 555555555,
    name: "celo-governance-dao",
    full_name: "web3developer/celo-governance-dao",
    description: "Decentralized governance DAO with voting and proposal system",
  },
];
