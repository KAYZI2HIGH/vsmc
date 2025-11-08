"use client";
import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { IconBrandYoutubeFilled } from "@tabler/icons-react";
import Link from "next/link";
import IntegrationsSection from "../integrations-component";

export function FeaturesSectionWithBentoGrid() {
  const features = [
    {
      title: "GitHub Integration",
      description:
        "Connect your GitHub repos and deploy smart contracts directly from your existing workflow with zero configuration.",
      skeleton: <IntegrationsSection />,
      className:
        "col-span-1 md:col-span-3 lg:col-span-4 border-b md:border-r dark:border-neutral-800",
    },
    {
      title: "Celo-Optimized",
      description:
        "Built specifically for Celo with stablecoin gas fees, mobile wallet support, and Alfajores testnet integration.",
      skeleton: <SkeletonTwo />,
      className:
        "col-span-1 md:col-span-3 lg:col-span-3 border-b dark:border-neutral-800",
    },
    {
      title: "Real-time Build Logs",
      description:
        "Watch your contract compile and deploy with live streaming logs. Full transparency from clone to deployment.",
      skeleton: <SkeletonThree />,
      className:
        "col-span-1 md:col-span-3 lg:col-span-3 border-b md:border-r dark:border-neutral-800",
    },
    {
      title: "One-Click Deployment",
      description:
        "Deploy to Celo with a single click. No Hardhat scripts, no network configs, no command line complexity.",
      skeleton: <SkeletonFour />,
      className:
        "col-span-1 md:col-span-4 lg:col-span-4 border-b md:border-none",
    },
  ];

  return (
    <section className="border border-b">
      <div className="relative py-10 lg:py-32 max-w-5xl mx-auto">
        <div className="px-8">
          <h4 className="text-3xl lg:text-5xl lg:leading-tight max-w-5xl mx-auto text-center tracking-tight font-medium text-black dark:text-white">
            Packed with <span className="not-dark:text-[#814AC8]">thousands</span> of
            features
          </h4>

          <p className="text-sm lg:text-base max-w-2xl my-4 mx-auto text-neutral-500 text-center font-normal dark:text-neutral-300">
            From Image generation to video generation, Everything AI has APIs
            for literally everything. It can even create this website copy for
            you.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-7 lg:grid-cols-7 mt-12 xl:border rounded-md dark:border-neutral-800">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                className={feature.className}
              >
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
                <div className="h-full w-full">{feature.skeleton}</div>
              </FeatureCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const FeatureCard = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn(`p-4 sm:p-8 relative overflow-hidden`, className)}>
      {children}
    </div>
  );
};

const FeatureTitle = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p className="max-w-5xl mx-auto text-left tracking-tight not-dark:text-[#814AC8]  text-xl md:text-2xl md:leading-snug">
      {children}
    </p>
  );
};

const FeatureDescription = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p
      className={cn(
        "text-sm md:text-base max-w-4xl text-left mx-auto",
        "text-neutral-500 text-center font-normal dark:text-neutral-300",
        "text-left max-w-sm mx-0 md:text-sm my-2"
      )}
    >
      {children}
    </p>
  );
};

export const SkeletonTwo = () => {
  return (
    <div className="relative flex flex-col items-start gap-10 h-[400px] w-full p-5 mx-auto bg-white dark:bg-neutral-900 shadow-2xl overflow-hidden rounded-lg my-8">
      <div className="flex flex-row bg-white dark:bg-gray-800 h-full w-full rounded-lg items-center justify-center">
        <svg
          width="90%"
          height="90%"
          viewBox="0 0 400 300"
          className="text-gray-800 dark:text-gray-200"
        >
          {/* Mobile Device */}
          <rect
            x="120"
            y="40"
            width="160"
            height="240"
            rx="20"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="130"
            y="50"
            width="140"
            height="220"
            rx="12"
            fill="#1F2937"
            className="dark:fill-gray-800"
          />

          {/* Mobile Screen Content */}
          {/* Celo-themed header */}
          <rect
            x="130"
            y="50"
            width="140"
            height="40"
            fill="#FCFF52"
            className="dark:fill-yellow-300"
            fillOpacity="0.3"
          />
          <circle
            cx="150"
            cy="70"
            r="8"
            fill="#35D07F"
            className="dark:fill-green-400"
          />
          <circle
            cx="170"
            cy="70"
            r="8"
            fill="#FBCC5C"
            className="dark:fill-amber-400"
          />
          <circle
            cx="190"
            cy="70"
            r="8"
            fill="#5EA33B"
            className="dark:fill-green-600"
          />

          {/* Transaction List */}
          <rect
            x="140"
            y="100"
            width="120"
            height="8"
            fill="currentColor"
            fillOpacity="0.7"
          />
          <rect
            x="140"
            y="115"
            width="100"
            height="6"
            fill="currentColor"
            fillOpacity="0.5"
          />
          <rect
            x="140"
            y="125"
            width="80"
            height="6"
            fill="currentColor"
            fillOpacity="0.3"
          />

          <rect
            x="140"
            y="145"
            width="120"
            height="8"
            fill="currentColor"
            fillOpacity="0.7"
          />
          <rect
            x="140"
            y="160"
            width="100"
            height="6"
            fill="currentColor"
            fillOpacity="0.5"
          />
          <rect
            x="140"
            y="170"
            width="80"
            height="6"
            fill="currentColor"
            fillOpacity="0.3"
          />

          {/* Gas Fee in cUSD */}
          <rect
            x="140"
            y="200"
            width="80"
            height="20"
            rx="4"
            fill="#10B981"
            className="dark:fill-emerald-400"
            fillOpacity="0.8"
          />
          <text
            x="180"
            y="213"
            textAnchor="middle"
            fontSize="8"
            fill="white"
            fontWeight="bold"
          >
            $0.12
          </text>
          <text
            x="180"
            y="223"
            textAnchor="middle"
            fontSize="6"
            fill="white"
          >
            cUSD Gas
          </text>

          {/* Stablecoin Icons */}
          <circle
            cx="240"
            cy="210"
            r="12"
            fill="#28A745"
            className="dark:fill-green-500"
            opacity="0.8"
          />
          <text
            x="240"
            y="214"
            textAnchor="middle"
            fontSize="8"
            fill="white"
            fontWeight="bold"
          >
            cUSD
          </text>

          <circle
            cx="260"
            cy="210"
            r="12"
            fill="#007BFF"
            className="dark:fill-blue-500"
            opacity="0.8"
          />
          <text
            x="260"
            y="214"
            textAnchor="middle"
            fontSize="8"
            fill="white"
            fontWeight="bold"
          >
            cEUR
          </text>

          {/* Network Status */}
          <circle
            cx="250"
            cy="250"
            r="4"
            fill="#10B981"
            className="dark:fill-emerald-400"
          />
          <text
            x="260"
            y="253"
            fontSize="8"
            fill="currentColor"
          >
            Alfajores Testnet
          </text>

          {/* Deployment Status Indicator */}
          <circle
            cx="150"
            cy="250"
            r="6"
            fill="#10B981"
            className="dark:fill-emerald-400"
          />
          <text
            x="160"
            y="253"
            fontSize="8"
            fill="currentColor"
          >
            Deployed ✓
          </text>
        </svg>
      </div>
    </div>
  );
};

export const SkeletonThree = () => {
  return (
    <Link
      href="https://www.youtube.com/watch?v=RPa3_AD1_Vs"
      target="__blank"
      className="relative flex gap-10 h-full group/image"
    >
      <div className="w-full mx-auto bg-transparent dark:bg-transparent group h-full">
        <div className="flex flex-1 w-full h-full flex-col space-y-2 relative">
          <IconBrandYoutubeFilled className="h-20 w-20 absolute z-10 inset-0 text-red-500 m-auto" />
          <Image
            src="https://assets.aceternity.com/fireship.jpg"
            alt="header"
            width={800}
            height={800}
            className="h-full w-full aspect-square object-cover object-center rounded-sm blur-none group-hover/image:blur-md transition-all duration-200"
          />
        </div>
      </div>
    </Link>
  );
};

export const SkeletonFour = () => {
  return (
    <div className="h-full md:h-full flex flex-col items-center relative bg-transparent dark:bg-transparent rotate-[90deg]">
      <Image
        src={"/onclick-deploy.jpg"}
        alt="Deploy Image"
        fill
        className="absolute -right-10 md:-right-10 top-0"
      />
    </div>
  );
};

export const Globe = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 600 * 2,
      height: 600 * 2,
      phi: 0,
      theta: 0,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.3],
      markerColor: [0.1, 0.8, 1],
      glowColor: [1, 1, 1],
      markers: [
        { location: [37.7595, -122.4367], size: 0.03 },
        { location: [40.7128, -74.006], size: 0.1 },
      ],
      onRender: (state) => {
        state.phi = phi;
        phi += 0.01;
      },
    });

    return () => {
      globe.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: 600, height: 600, maxWidth: "100%", aspectRatio: 1 }}
      className={className}
    />
  );
};
