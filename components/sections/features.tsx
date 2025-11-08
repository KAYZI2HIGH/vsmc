"use client";
import {
  Zap,
  Cpu,
  Fingerprint,
  Pencil,
  Settings2,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FeatureCard } from "../grid-feature-cards";
const features = [
  {
    title: "Faaast",
    icon: Zap,
    description:
      "Deploy smart contracts in seconds, not hours. One-click deployment from GitHub to Celo.",
  },
  {
    title: "Powerful",
    icon: Cpu,
    description:
      "Handle complex Hardhat projects with automatic dependency resolution and compilation.",
  },
  {
    title: "Security",
    icon: Fingerprint,
    description:
      "Sandboxed builds and secure deployment process. No private key custody required.",
  },
  {
    title: "Customization",
    icon: Pencil,
    description:
      "Flexible constructor inputs and deployment configurations for any contract type.",
  },
  {
    title: "Control",
    icon: Settings2,
    description:
      "Full visibility with real-time build logs and deployment status tracking.",
  },
  {
    title: "Built for Celo",
    icon: Sparkles,
    description:
      "Optimized for Celo's mobile-first ecosystem and stablecoin gas fees.",
  },
];

export default function Features() {
  return (
    <section className="py-16 md:py-32 border border-b">
      <div className="mx-auto w-full max-w-5xl space-y-8 px-4">
        <AnimatedContainer className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-wide text-balance md:text-4xl lg:text-5xl ">
            Power. <span className="not-dark:text-[#814AC8]">Spead.</span> Control.
          </h2>
          <p className="text-muted-foreground mt-4 text-sm tracking-wide text-balance md:text-base">
            Everything you need to deploy fast, secure, scalable dapps.
          </p>
        </AnimatedContainer>

        <AnimatedContainer
          delay={0.4}
          className="grid grid-cols-1 divide-x divide-y divide-dashed border border-dashed sm:grid-cols-2 md:grid-cols-3"
        >
          {features.map((feature, i) => (
            <FeatureCard
              key={i}
              feature={feature}
            />
          ))}
        </AnimatedContainer>
      </div>
    </section>
  );
}

type ViewAnimationProps = {
  delay?: number;
  className?: React.ComponentProps<typeof motion.div>["className"];
  children: React.ReactNode;
};

function AnimatedContainer({
  className,
  delay = 0.1,
  children,
}: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return children;
  }

  return (
    <motion.div
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
