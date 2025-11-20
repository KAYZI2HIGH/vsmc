"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { DeploymentHeader } from "@/components/deployment/deployment-header";
import { ContractsSidebar } from "@/components/deployment/contracts-sidebar";
import { ConfigurationPanel } from "@/components/deployment/configuration-panel";
import { MainContentArea } from "@/components/deployment/main-content-area";
import { ContractsList } from "@/components/deployment/contracts-list";
import {
  BLOCKCHAINS,
  ConstructorParam,
  DeploymentState,
} from "@/lib/deployment-types";
import { useCheckEligibility, useContracts } from "@/hooks/use-github";
import { ContractFile } from "@/lib/types";

const MOCK_CONTRACTS = [
  "CeloNFTMarketplace.sol",
  "Staking.sol",
  "Governance.sol",
  "Token.sol",
  "Bridge.sol",
];

const DeploymentPage = () => {
  const searchParams = useSearchParams();
  const repo = searchParams.get("repo"); // Format: "owner/repo"

  // Parse repo into owner and repo name
  const [repoOwner, repoName] = repo ? repo.split("/") : ["", ""];

  const [activeTab, setActiveTab] = useState<string>("deployment");

  const [deploymentStatus, setDeploymentStatus] = useState<
    "validate" | "waiting" | "build" | "signature" | "success"
  >("validate");

  // Eligibility check hook
  const { data: eligibilityResult, isLoading: isCheckingEligibility } =
    useCheckEligibility(repoOwner, repoName);

  // Load contracts from repository
  const { data: contractsResult, isLoading: isLoadingContracts } = useContracts(
    repoOwner || null,
    repoName || null
  );

  const [deploymentError, setDeploymentError] = useState<string | null>(null);
  const [selectedContractFile, setSelectedContractFile] =
    useState<ContractFile | null>(null);

  // Handle eligibility check results
  useEffect(() => {
    if (!isCheckingEligibility && eligibilityResult) {
      if (!eligibilityResult.isEligible) {
        // Show first error from eligibility check
        const errorMessage =
          eligibilityResult.errors?.[0] ||
          "Repository is not eligible for deployment";
        setDeploymentError(errorMessage);
      } else {
        // Eligibility check passed, clear any previous error and transition to waiting
        setDeploymentError(null);
        setDeploymentStatus("waiting");
      }
    }
  }, [eligibilityResult, isCheckingEligibility]);

  const [deploymentState, setDeploymentState] = useState<DeploymentState>({
    blockchain: "celo",
    network: "alfajores",
    constructorParams: [],
  });

  const [selectedContract, setSelectedContract] = useState<string>(
    "CeloNFTMarketplace.sol"
  );

  const [contractSearch, setContractSearch] = useState<string>("");

  const handleBlockchainChange = (blockchainId: string) => {
    const blockchain = BLOCKCHAINS.find((b) => b.id === blockchainId);
    setDeploymentState((prev) => ({
      ...prev,
      blockchain: blockchainId,
      network: blockchain?.networks[0].id || "",
    }));
  };

  const handleNetworkChange = (networkId: string) => {
    setDeploymentState((prev) => ({
      ...prev,
      network: networkId,
    }));
  };

  const handleAddConstructorParam = () => {
    const newParam: ConstructorParam = {
      id: Date.now().toString(),
      name: "",
      value: "",
      type: "string",
    };
    setDeploymentState((prev) => ({
      ...prev,
      constructorParams: [...prev.constructorParams, newParam],
    }));
  };

  const handleUpdateConstructorParam = (
    id: string,
    field: string,
    value: string
  ) => {
    setDeploymentState((prev) => ({
      ...prev,
      constructorParams: prev.constructorParams.map((param) =>
        param.id === id ? { ...param, [field]: value } : param
      ),
    }));
  };

  const handleRemoveConstructorParam = (id: string) => {
    setDeploymentState((prev) => ({
      ...prev,
      constructorParams: prev.constructorParams.filter(
        (param) => param.id !== id
      ),
    }));
  };

  const handleDeploy = () => {
    setDeploymentError(null);

    if (!deploymentState.blockchain || !deploymentState.network) {
      setDeploymentError("Please select blockchain and network");
      return;
    }

    if (!selectedContract) {
      setDeploymentError("Please select a contract to deploy");
      return;
    }

    if (deploymentState.constructorParams.length > 0) {
      const invalidParam = deploymentState.constructorParams.find((param) => {
        if (!param.name || !param.value) {
          return true;
        }
        if (param.type === "address" && !param.value.startsWith("0x")) {
          return true;
        }
        if (param.type === "uint256" && isNaN(Number(param.value))) {
          return true;
        }
        if (
          param.type === "bool" &&
          !["true", "false"].includes(param.value.toLowerCase())
        ) {
          return true;
        }
        return false;
      });

      if (invalidParam) {
        setDeploymentError(
          `Invalid constructor parameter: "${invalidParam.name}" - please check the value format`
        );
        return;
      }
    }

    setDeploymentStatus("build");
    setTimeout(() => {
      setDeploymentStatus("signature");
    }, 15000);
  };

  const handleCancel = () => {
    setDeploymentStatus("waiting");
    setDeploymentError(null);
  };

  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="w-full border min-h-dvh"
    >
      <ResizablePanel
        defaultSize={80}
        minSize={70}
      >
        <div className="flex flex-col h-full">
          <DeploymentHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            repo={repo}
          />
          <div className="flex-1">
            <ResizablePanelGroup
              direction="horizontal"
              className="h-full"
            >
              <ResizablePanel
                defaultSize={25}
                minSize={20}
              >
                <div className="h-full overflow-y-auto p-4">
                  <ContractsList
                    contracts={contractsResult?.contracts || []}
                    isLoading={isLoadingContracts}
                    error={contractsResult?.errors?.[0] || null}
                    onSelectContract={(contract) => {
                      setSelectedContractFile(contract);
                      setSelectedContract(contract.name);
                    }}
                    selectedContract={selectedContractFile}
                  />
                </div>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel
                defaultSize={75}
                minSize={55}
              >
                <MainContentArea
                  activeTab={activeTab}
                  deploymentStatus={deploymentStatus}
                  onStatusChange={setDeploymentStatus}
                  onCancel={handleCancel}
                  error={deploymentError}
                  onClearError={() => setDeploymentError(null)}
                />
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize={20}
        minSize={18}
      >
        <ConfigurationPanel
          deploymentState={deploymentState}
          onBlockchainChange={handleBlockchainChange}
          onNetworkChange={handleNetworkChange}
          onAddConstructorParam={handleAddConstructorParam}
          onUpdateConstructorParam={handleUpdateConstructorParam}
          onRemoveConstructorParam={handleRemoveConstructorParam}
          deploymentStatus={deploymentStatus}
          onDeploy={handleDeploy}
          onCancel={handleCancel}
          deploymentError={deploymentError}
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default DeploymentPage;
