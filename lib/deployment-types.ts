/**
 * Deployment Configuration Types & Constants
 * Shared across deployment components
 */

export interface BlockchainConfig {
  id: string;
  name: string;
  networks: { id: string; name: string }[];
}

export interface ConstructorParam {
  id: string;
  name: string;
  value: string;
  type: string;
}

export interface DeploymentState {
  blockchain: string;
  network: string;
  constructorParams: ConstructorParam[];
}

export const BLOCKCHAINS: BlockchainConfig[] = [
  {
    id: "celo",
    name: "Celo",
    networks: [
      { id: "alfajores", name: "Alfajores (Testnet)" },
      { id: "mainnet", name: "Mainnet" },
    ],
  },
  {
    id: "ethereum",
    name: "Ethereum",
    networks: [
      { id: "sepolia", name: "Sepolia (Testnet)" },
      { id: "mainnet", name: "Mainnet" },
    ],
  },
  {
    id: "polygon",
    name: "Polygon",
    networks: [
      { id: "mumbai", name: "Mumbai (Testnet)" },
      { id: "mainnet", name: "Mainnet" },
    ],
  },
  {
    id: "arbitrum",
    name: "Arbitrum",
    networks: [
      { id: "sepolia", name: "Sepolia (Testnet)" },
      { id: "mainnet", name: "Mainnet" },
    ],
  },
];

export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    active: true,
  },
  {
    label: "Contracts",
    href: "#",
    active: false,
  },
  {
    label: "Teams",
    href: "#",
    active: false,
  },
  {
    label: "Templates",
    href: "#",
    active: false,
  },
];

export const TAB_ITEMS = [
  {
    id: "deployment",
    label: "Deployment",
    description: "Deploy your smart contracts",
  },
  {
    id: "deployment-history",
    label: "Deployment History",
    description: "View previous deployments from this repo",
  },
  {
    id: "settings",
    label: "Settings",
    description: "Configure deployment settings",
  },
];
