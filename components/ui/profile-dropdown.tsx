"use client";

import * as React from "react";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../basic-dropdown";
import {
  CreditCard,
  Crown,
  LogOut,
  Settings,
  User,
  UserCircle,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export default function ProfileDropdown() {
  const { data: session } = useSession();

  return (
    <div className="flex items-center justify-center relative z-1000">
      <Dropdown>
        <DropdownTrigger className="cursor-pointer">
          <img
            src={session?.user?.image || "https://patrickprunty.com/icon.webp"}
            alt="User avatar"
            className="h-10 w-10 rounded-full border-2 border-border hover:border-primary transition-colors"
          />
        </DropdownTrigger>
        <DropdownContent
          align="end"
          className="w-64"
        >
          {/* Profile Section */}
          <div className="flex items-center gap-3 p-3">
            <img
              src={session?.user?.image || "https://patrickprunty.com/icon.webp"}
              alt="User avatar"
              className="h-10 w-10 rounded-full"
            />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-foreground max-w-[150px] truncate">
                {session?.user?.email || "No email found"}
              </p>
              <div className="flex items-center gap-1">
                <Crown className="h-3 w-3 text-amber-500" />
                <p className="text-xs text-muted-foreground">Pro Plan</p>
              </div>
            </div>
          </div>
          <DropdownSeparator />

          {/* Menu Items */}
          <DropdownItem className="gap-2">
            <UserCircle className="h-4 w-4" />
            Profile
          </DropdownItem>
          <DropdownItem className="gap-2">
            <CreditCard className="h-4 w-4" />
            Billing
          </DropdownItem>
          <DropdownItem className="gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem
            className="gap-2"
            onClick={() => signOut({ callbackUrl: "/" })}
            destructive
          >
            <LogOut className="h-4 w-4" />
            Log out
          </DropdownItem>
        </DropdownContent>
      </Dropdown>
    </div>
  );
}
