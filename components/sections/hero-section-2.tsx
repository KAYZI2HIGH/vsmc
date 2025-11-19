"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Github, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { cn } from "@/lib/utils";
import { useScroll } from "motion/react";
import Image from "next/image";
import AuthBtn from "../ui/auth-btn";
import { useSession } from "next-auth/react";
import ProfileDropdown from "../ui/profile-dropdown";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export function HeroSection() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-hidden border border-b">
        <section>
          <div className="relative pt-44 w-full z-10 h-screen ">
            <div
              className="framer-v5tokv"
              data-framer-name="BG"
            >
              <div
                className="framer-q5ecxp  animate-[spin_12s_linear_infinite]"
                data-framer-name="Big Circle"
                style={{
                  willChange: "transform",
                  opacity: 1,
                  transform: "none",
                }}
              ></div>
              <div
                className="framer-1mwerlq animate-[spinReverse_10s_linear_infinite]"
                data-framer-name="Small circle"
                style={{
                  willChange: "transform",
                  opacity: 1,
                  transform: "translate(-50%, -50%)",
                }}
              ></div>
              <style jsx>{`
                @keyframes spinReverse {
                  from {
                    transform: translate(-50%, -50%) rotate(0deg);
                  }
                  to {
                    transform: translate(-50%, -50%) rotate(-360deg);
                  }
                }
              `}</style>
            </div>
            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: {
                      delayChildren: 1,
                    },
                  },
                },
                item: {
                  hidden: {
                    opacity: 0,
                    y: 20,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      bounce: 0.3,
                      duration: 2,
                    },
                  },
                },
              }}
              className="absolute inset-0 -z-20"
            >
              <img
                src="/night-background.webp"
                alt="background"
                className="absolute inset-x-0 -z-20 hidden  dark:block"
                width="3276"
                height="4095"
              />
            </AnimatedGroup>
            <div className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--background)_75%)]"></div>
            <div className="mx-auto max-w-5xl px-6 flex justify-center items-center relative z-10">
              <div className="mx-auto lg:mr-auto">
                <AnimatedGroup
                  variants={{
                    container: {
                      visible: {
                        transition: {
                          staggerChildren: 0.05,
                          delayChildren: 0.75,
                        },
                      },
                    },
                    ...transitionVariants.item,
                  }}
                >
                  <Link
                    href="#link"
                    className="hover:bg-background dark:hover:border-t-border bg-background/60 group mx-auto flex w-fit items-center gap-3 rounded-full border p-1 pl-2 shadow-md shadow-black/5 transition-all duration-300 dark:border-t-white/5 dark:shadow-zinc-950"
                  >
                    <div className="px-2 text-sm bg-[#814AC8] text-white rounded-full">
                      New
                    </div>
                    <span className="text-foreground text-sm">
                      Introducing Support for AI Models
                    </span>
                    <span className="dark:border-background block h-4 w-0.5 border-l bg-white dark:bg-zinc-700"></span>

                    <div className="bg-background group-hover:bg-muted size-6 overflow-hidden rounded-full duration-500">
                      <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                        <span className="flex size-6">
                          <ArrowRight className="m-auto size-3" />
                        </span>
                        <span className="flex size-6">
                          <ArrowRight className="m-auto size-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                  <h1 className="mt-6 max-w-3xl text-pretty text-5xl font-medium md:text-6xl text-center font-sans tracking-wide">
                    Smart Contract Deployment Made Simple
                  </h1>
                  <p className="mt-5 max-w-2xl text-pretty text-lg text-center mx-auto">
                    Deploy smart contracts to Celo directly from your GitHub
                    repos. No configuration, no complex setup, just one click
                    and you're live.
                  </p>
                  <div className="mt-7 flex items-center gap-2 mx-auto w-fit">
                    <div
                      key={1}
                      className="bg-foreground/10 rounded-[14px] border p-0.5"
                    >
                      <Button
                        asChild
                        size="lg"
                        className="rounded-xl px-5 text-base bg-[#814AC8] text-white hover:bg-[#814AC8]/90"
                      >
                        <Link href="/auth/signin">
                          <span className="text-nowrap">Start Building</span>
                        </Link>
                      </Button>
                    </div>
                    <Button
                      key={2}
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-[42px] rounded-xl px-5 text-base"
                    >
                      <Link href="#link">
                        <span className="text-nowrap">Watch a demo</span>
                      </Link>
                    </Button>
                  </div>
                </AnimatedGroup>
              </div>
            </div>
            {/* <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                      delayChildren: 0.75,
                    },
                  },
                },
                ...transitionVariants.item,
              }}
            >
              <div className="relative -mr-56 mt-8 overflow-hidden px-2 sm:mr-0 sm:mt-12 md:mt-20">
                <div
                  aria-hidden
                  className="bg-gradient-to-b to-background absolute inset-0 z-10 from-transparent from-35%"
                />
                <div className="inset-shadow-2xs ring-background dark:inset-shadow-white/20 bg-background relative mx-auto max-w-5xl overflow-hidden rounded-2xl border p-4 shadow-lg shadow-zinc-950/15 ring-1">
                  <img
                    className="bg-background aspect-15/8 relative hidden rounded-2xl dark:block"
                    src="https://tailark.com/_next/image?url=%2Fmail2.png&w=3840&q=75"
                    alt="app screen"
                    width="2700"
                    height="1440"
                  />
                  <img
                    className="z-2 border-border/25 aspect-15/8 relative rounded-2xl border dark:hidden"
                    src="https://tailark.com/_next/image?url=%2Fmail2-light.png&w=3840&q=75"
                    alt="app screen"
                    width="2700"
                    height="1440"
                  />
                </div>
              </div>
            </AnimatedGroup> */}
          </div>
        </section>
      </main>
    </>
  );
}

const menuItems = [
  { name: "Features", href: "#link" },
  { name: "Solution", href: "#link" },
  { name: "Pricing", href: "#link" },
  { name: "About", href: "#link" },
];

export const HeroHeader = () => {
  const { data: session } = useSession();
  const [menuState, setMenuState] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const { scrollYProgress } = useScroll();

  React.useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setScrolled(latest > 0.05);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <header>
      <nav
        data-state={menuState && "active"}
        className={cn(
          "group fixed w-full border-b transition-colors duration-150 z-[20]",
          scrolled && "bg-background/50 backdrop-blur-3xl"
        )}
      >
        <div className="mx-auto max-w-5xl px-6 transition-all duration-300">
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
              <Link
                href="/"
                aria-label="home"
                className="flex items-center space-x-2"
              >
                <Logo />
              </Link>

              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState == true ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
              </button>

              <div className="hidden lg:block">
                <ul className="flex gap-8 text-sm">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground hover:text-accent-foreground block duration-150"
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground hover:text-accent-foreground block duration-150"
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                {!session?.user ? (
                  <Button
                    size="sm"
                    className="bg-[#814AC8] text-white hover:bg-[#814AC8]/90"
                    asChild
                  >
                    <Link href="/auth/signin">
                      <span>Get Started</span>
                    </Link>
                  </Button>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <Button
                      variant={"ghost"}
                      size={"sm"}
                      asChild
                    >
                      <Link
                        href="https://github.com/KAYZI2HIGH/vsmc"
                        target="_blank"
                      >
                        <Github className="size-4" />
                        <span>GitHub</span>
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      className="bg-[#814AC8] text-white hover:bg-[#814AC8]/90"
                      asChild
                    >
                      <Link href="/dashboard">
                        <span>Dashboard</span>
                      </Link>
                    </Button>
                    <ProfileDropdown />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      {/* Logo Icon */}
      <div className="relative h-6 w-6">
        <Image
          src="/logo.png"
          alt="VSMC Logo"
          width={24}
          height={24}
        />
      </div>

      {/* Logo Text */}
      <span className="bg-linear-to-r from-white to-gray-300 bg-clip-text text-xl logo-font tracking-tight text-transparent not-dark:invert">
        VSMC
      </span>
    </div>
  );
};
