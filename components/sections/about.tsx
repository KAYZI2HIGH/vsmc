import { About3 } from "../about-3";

const About = () => {
  return (
    <About3
      title="Why VSMC?"
      description="VSMC is revolutionizing smart contract deployment by bringing Vercel-like simplicity to the Celo blockchain. We're empowering developers to focus on building, not configuring."
      mainImage={{
        src: "https://shadcnblocks.com/images/block/placeholder-1.svg",
        alt: "VSMC Platform Interface",
      }}
      secondaryImage={{
        src: "https://shadcnblocks.com/images/block/placeholder-2.svg",
        alt: "Smart Contract Deployment Flow",
      }}
      breakout={{
        src: "https://shadcnblocks.com/images/block/block-1.svg",
        alt: "VSMC Logo",
        title: "One-Click Smart Contract Deployment",
        description:
          "Transforming complex blockchain deployment into a seamless, GitHub-native experience. No configuration, no scripts, just code to Celo in one click.",
        buttonText: "Start Building",
        buttonUrl: "#deploy",
      }}
      companiesTitle="Trusted by Web3 Pioneers"
      companies={[
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-1.svg",
          alt: "Celo Foundation",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-3.svg",
          alt: "Valora",
        },
        {
          src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-4.svg",
          alt: "Hardhat",
        },
      ]}
      achievementsTitle="Our Impact in Numbers"
      achievementsDescription="Driving blockchain adoption by making smart contract deployment accessible to developers worldwide."
      achievements={[
        { label: "Contracts Deployed", value: "500+" },
        { label: "Active Developers", value: "2K+" },
        { label: "Deployment Success Rate", value: "99.8%" },
        { label: "Average Time Saved", value: "85%" },
      ]}
    />
  );
};

export { About };
