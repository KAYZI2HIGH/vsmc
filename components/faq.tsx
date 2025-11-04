import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQs() {
  return (
    <section className="scroll-py-16 py-16 md:scroll-py-32 md:py-32 border border-b">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-y-12 px-2 lg:grid-cols-[1fr_auto]">
          <div className="text-center lg:text-left">
            <h2 className="mb-4 text-3xl font-semibold md:text-4xl">
              Frequently <span className="text-[#814AC8]">Asked</span>{" "}
              <br className="hidden lg:block" />
              Questions
            </h2>
            <p>Everything you need to know about deploying with VSMC</p>
          </div>

          <div className="w-full sm:mx-auto sm:max-w-lg lg:mx-0">
            <Accordion
              type="single"
              collapsible
              className="lg:min-w-lg! space-y-4"
            >
              <AccordionItem
                className="border border-[#814AC8]/30 px-4 rounded-md"
                value="item-1"
              >
                <AccordionTrigger>
                  How does the GitHub integration work?
                </AccordionTrigger>
                <AccordionContent>
                  VSMC connects directly to your GitHub account to access your
                  Solidity projects. Once connected, you can select any
                  repository containing Hardhat projects and deploy them to Celo
                  with one click. No manual configuration or deployment scripts
                  needed.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="border border-[#814AC8]/30 px-4 rounded-md"
                value="item-2"
              >
                <AccordionTrigger>
                  What blockchain networks do you support?
                </AccordionTrigger>
                <AccordionContent>
                  Currently, VSMC is optimized for the Celo blockchain with
                  support for both Alfajores testnet and Celo mainnet. We're
                  built specifically for Celo's mobile-first ecosystem and
                  stablecoin gas fees, providing the best deployment experience
                  for Celo developers.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="border border-[#814AC8]/30 px-4 rounded-md"
                value="item-3"
              >
                <AccordionTrigger>
                  Do I need blockchain experience to use VSMC?
                </AccordionTrigger>
                <AccordionContent>
                  Not at all! VSMC abstracts away all the blockchain complexity.
                  If you can write Solidity code and use GitHub, you can deploy
                  smart contracts. We handle the compilation, configuration, and
                  deployment process automatically.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="border border-[#814AC8]/30 px-4 rounded-md"
                value="item-4"
              >
                <AccordionTrigger>How are gas fees handled?</AccordionTrigger>
                <AccordionContent>
                  You pay gas fees directly from your connected wallet using
                  Celo's stablecoins (cUSD, cEUR). VSMC automatically sets the
                  gas currency to stablecoins where supported, giving you
                  predictable deployment costs. We never hold or manage your
                  funds.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="border border-[#814AC8]/30 px-4 rounded-md"
                value="item-5"
              >
                <AccordionTrigger>
                  What types of contracts can I deploy?
                </AccordionTrigger>
                <AccordionContent>
                  VSMC supports standard Hardhat projects with single contract
                  deployments. We handle basic constructor arguments (strings,
                  uints, addresses) and automatically compile your Solidity
                  code. Complex multi-contract deployments and custom plugins
                  are coming soon.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="border border-[#814AC8]/30 px-4 rounded-md"
                value="item-6"
              >
                <AccordionTrigger>Is there a free tier?</AccordionTrigger>
                <AccordionContent>
                  Yes! VSMC offers a free tier for individual developers and
                  small projects. You can deploy contracts to the Alfajores
                  testnet for free, and we offer generous limits for mainnet
                  deployments. Team and enterprise plans are available for
                  larger projects.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
