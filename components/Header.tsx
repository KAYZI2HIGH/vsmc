"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            VSMC
          </span>
        </Link>
        
        <nav className="flex items-center gap-3">
          {!session?.user ? (
            <Button onClick={() => signIn()} variant="ghost" className="hidden sm:flex">
              Sign in
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              <Button onClick={() => signOut()} variant="ghost" size="sm">
                Sign out
              </Button>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                  <span className="text-sm font-semibold text-white">
                    {(session.user.name || session.user.email || "U")[0].toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-medium hidden md:block max-w-[150px] truncate">
                  {session.user.name || session.user.email}
                </span>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

