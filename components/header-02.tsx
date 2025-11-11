"use client";

import * as React from "react";
import { Equal, Moon, Sun } from "@aliimam/icons";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import {
  ArrowUpRightIcon,
  PaletteIcon,
  FilePlus2Icon,
  LayoutTemplateIcon,
  SearchIcon,
  PenToolIcon,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Logo } from "./sections/hero-section-2";
import Link from "next/link";
import ProfileDropdown from "./ui/profile-dropdown";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Deploy", href: "/dashboard", active: true },
    { label: "Repositories", href: "#" },
    { label: "Deployments", href: "#" },
    { label: "Contracts", href: "#" },
    { label: "Documentation", href: "#" },
  ];

  const resources = [
    {
      location: "Getting Started",
      venues: [
        { name: "Quick Deploy Guide", href: "#" },
        { name: "Setup Instructions", href: "#" },
      ],
    },
    {
      location: "Resources",
      venues: [
        { name: "Celo Docs", href: "https://docs.celo.org" },
        { name: "Hardhat Guide", href: "https://hardhat.org" },
        {
          name: "GitHub Repository",
          href: "https://github.com/KAYZI2HIGH/vsmc",
        },
      ],
    },
  ];

  const properties = resources;

  return (
    <>
      <header className="bg-background border-b sticky top-0 z-50 max-w-full">
        <div className="mx-auto">
          <div className="flex items-center justify-between p-4 sm:px-6 lg:px-8">
            <Link href={"/"}>
              <Logo />
            </Link>

            <Search />

            <div className="flex items-center gap-4">
              <ModeToggle />
              <Button className="md:flex items-center hidden gap-2 bg-[#814AC8] text-white hover:bg-[#814AC8]/80">
                <Plus className="w-4 h-4" />
                <span>Deploy Contract</span>
              </Button>
              <ProfileDropdown />

              <Sheet
                open={mobileOpen}
                onOpenChange={setMobileOpen}
              >
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                  >
                    <Equal className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-full sm:w-[400px] overflow-y-auto"
                >
                  <div className="m-6 mt-14">
                    <Accordion
                      type="single"
                      collapsible
                      className="mb-8"
                    >
                      <AccordionItem
                        value="navigation"
                        className="border-none"
                      >
                        <AccordionTrigger className="bg-accent hover:bg-accent/80 px-4 rounded-lg hover:no-underline">
                          <div className="text-left">
                            <div className="font-medium">
                              Smart Contract Deployment
                            </div>
                            <div className="text-sm text-muted-foreground">
                              / Overview
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2">
                          <div className=" border rounded-lg overflow-hidden">
                            {navItems.map((item, idx) => (
                              <a
                                key={idx}
                                href={item.href}
                                className={`block px-4 py-3 text-sm border-b last:border-b-0 hover:bg-accent transition-colors ${
                                  item.active ? "bg-accent font-medium" : ""
                                }`}
                                onClick={() => setMobileOpen(false)}
                              >
                                {item.label}
                              </a>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    <div className="space-y-6">
                      {properties.map((property, idx) => (
                        <div key={idx}>
                          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                            {property.location}
                          </p>
                          <ul className="space-y-2">
                            {property.venues.map((venue, vIdx) => (
                              <li
                                key={vIdx}
                                className="border-t border-black"
                              >
                                <a
                                  href={venue.href}
                                  className="block py-3 text-lg font-medium hover:text-muted-foreground transition-colors"
                                  onClick={() => setMobileOpen(false)}
                                  target={
                                    venue.href.startsWith("http")
                                      ? "_blank"
                                      : undefined
                                  }
                                  rel={
                                    venue.href.startsWith("http")
                                      ? "noopener noreferrer"
                                      : undefined
                                  }
                                >
                                  {venue.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Desktop Secondary Navigation */}
          <nav className="hidden lg:block border-t">
            <ul className="flex justify-center items-center">
              {navItems.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className={`block px-4 py-3 text-sm transition-colors ${
                      item.active
                        ? "border-b-2 border-[#814AC8] font-semibold"
                        : "hover:bg-[#814AC8]/10"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export function Search() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);
  return (
    <>
      <button
        className="border-input max-w-lg hidden bg-background text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-ring/50 lg:inline-flex h-9 w-full rounded-md border px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px]"
        onClick={() => setOpen(true)}
      >
        <span className="flex grow items-center">
          <SearchIcon
            className="text-muted-foreground/80 -ms-1 me-3"
            size={16}
            aria-hidden="true"
          />
          <span className="text-muted-foreground/70 font-normal">
            Search contracts, repos, deployments...
          </span>
        </span>
        <kbd className="bg-background text-muted-foreground/70 ms-12 -me-1 inline-flex h-5 max-h-full items-center rounded border px-1 font-[inherit] text-[0.625rem] font-medium">
          ⌘K
        </kbd>
      </button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
      >
        <CommandInput placeholder="Search smart contracts, repositories, or deployments..." />
        <CommandList>
          <CommandEmpty>No matches found.</CommandEmpty>
          <CommandGroup heading="Deploy">
            <CommandItem>
              <FilePlus2Icon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>New deployment</span>
              <CommandShortcut className="justify-center">⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <LayoutTemplateIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Browse templates</span>
              <CommandShortcut className="justify-center">⌘T</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <PenToolIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Configure contract</span>
              <CommandShortcut className="justify-center">⌘C</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Navigate">
            <CommandItem>
              <ArrowUpRightIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Go to dashboard</span>
            </CommandItem>
            <CommandItem>
              <ArrowUpRightIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>View deployments</span>
            </CommandItem>
            <CommandItem>
              <ArrowUpRightIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Documentation</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <PaletteIcon
                size={16}
                className="opacity-60"
                aria-hidden="true"
              />
              <span>Switch theme</span>
              <CommandShortcut>⌘⇧T</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable react-hooks/set-state-in-effect
  useEffect(() => {
    setMounted(true);
  }, []);
  // eslint-enable react-hooks/set-state-in-effect

  if (!mounted) return null;
  return (
    <div className="flex flex-col justify-center">
      <div>
        <Toggle
          className="group border data-[state=on]:hover:bg-muted cursor-pointer size-9 data-[state=on]:bg-transparent"
          pressed={theme === "dark"}
          onPressedChange={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <Moon
            size={16}
            className="shrink-0 scale-0 opacity-0 transition-all group-data-[state=on]:scale-100 group-data-[state=on]:opacity-100"
            aria-hidden="true"
          />
          <Sun
            size={16}
            className="absolute shrink-0 scale-100 opacity-100 transition-all group-data-[state=on]:scale-0 group-data-[state=on]:opacity-0"
            aria-hidden="true"
          />
        </Toggle>
      </div>
    </div>
  );
}
