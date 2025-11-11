"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Sparkles, GitBranch, Zap, BookOpen, Github } from "lucide-react";
import { usePathname } from "next/navigation";

export function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navItems = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: Zap,
    },
    {
      label: "Docs",
      href: "https://github.com/KAYZI2HIGH/vsmc",
      icon: BookOpen,
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/KAYZI2HIGH/vsmc",
      icon: Github,
      external: true,
    },
  ];

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Branding */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <GitBranch className="h-5 w-5 text-white" />
            </div>
            <span className="bg-linear-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              VSMC
            </span>
          </Link>

          {/* Navigation & Auth */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {/* Nav Items (Desktop) */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive && !item.external
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Auth Section */}
            {!session?.user ? (
              <Button
                onClick={() => signIn()}
                className="gap-2 bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">Sign in with GitHub</span>
                <span className="sm:hidden">Sign in</span>
              </Button>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Deploy Button */}
                <Button
                  asChild
                  className="gap-2 bg-purple-600 hover:bg-purple-700 text-white hidden sm:flex"
                >
                  <Link href="/dashboard">
                    <Sparkles className="h-4 w-4" />
                    Deploy Contract
                  </Link>
                </Button>

                {/* User Profile */}
                <div className="flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-full bg-muted">
                  <div className="w-8 h-8 rounded-full bg-linear-to-br from-purple-500 to-blue-500 flex items-center justify-center shrink-0">
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {(session.user.name ||
                        session.user.email ||
                        "U")[0].toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium hidden md:block max-w-[150px] truncate">
                    {session.user.name || session.user.email}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="ml-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ↗
                  </button>
                </div>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
