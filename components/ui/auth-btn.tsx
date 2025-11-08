"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AuthModal } from "../auth-modal";

export default function AuthBtn({ children }: { children: React.ReactNode }) {
  const [open, setAuthOpen] = React.useState(false);

  return (
    <div className="relative flex w-full flex-col items-center justify-center">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-10 left-1/2 size-full -translate-x-1/2 rounded-full",
          "bg-[radial-gradient(ellipse_at_center,--theme(--color-foreground/.1),transparent_50%)]",
          "blur-[30px]"
        )}
      />

      <Button onClick={() => setAuthOpen(true)} asChild>{children}</Button>

      <AuthModal
        open={open}
        onOpenChange={setAuthOpen}
      />
    </div>
  );
}
