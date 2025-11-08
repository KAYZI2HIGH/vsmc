import { Logo } from "./hero-section-2";

export default function StatsSection() {
  return (
    <section className="py-16 md:py-32 border border-b">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
        <div className="relative z-10 max-w-3xl space-y-6">
          <h2 className="text-4xl font-medium lg:text-5xl">
            The <span className="not-dark:text-[#814AC8]">VSMC</span> platform
            revolutionizes smart contract deployment.
          </h2>
          <p className="max-w-xl">
            VSMC is more than just a deployment tool.{" "}
            <span className="font-medium">It supports an entire ecosystem</span>{" "}
            - from GitHub to Celo in one click.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
          <div>
            <p>
              It supports an entire ecosystem - from seamless GitHub integration
              to automated deployment pipelines helping developers and
              businesses innovate on Celo
            </p>
            <div className="mb-12 mt-12 grid grid-cols-2 gap-2 md:mb-0">
              <div className="space-y-4">
                <div className="bg-linear-to-r from-[#814AC8] to-[#814AC8]/50 bg-clip-text text-5xl font-bold text-transparent">
                  +500
                </div>
                <p>Contracts Deployed</p>
              </div>
              <div className="space-y-4">
                <div className="bg-linear-to-r from-[#814AC8] to-[#814AC8]/50 bg-clip-text text-5xl font-bold text-transparent">
                  99.8%
                </div>
                <p>Success Rate</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <blockquote className="border-l-4 pl-4">
              <p>
                Using VSMC has been like unlocking a secret development
                superpower. It's the perfect fusion of simplicity and power,
                enabling us to deploy smart contracts that are as reliable as
                they are fast.
              </p>

              <div className="mt-6 space-y-3">
                <cite className="block font-medium text-[#814AC8]">
                  Kayode, Lead Developer
                </cite>
                <Logo />
              </div>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
