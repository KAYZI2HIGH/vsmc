"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github, Sparkles } from "lucide-react";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center p-8">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950 dark:via-black dark:to-blue-950" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-green-200/20 dark:bg-green-900/10 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        <Card className="border-2 shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold">
              Welcome to VSMC
            </CardTitle>
            <CardDescription className="text-base mt-2">
              Sign in with your GitHub account to deploy smart contracts on Celo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={() => signIn("github")}
              className="w-full h-12 text-base"
              size="lg"
            >
              <Github className="mr-2 h-5 w-5" />
              Sign in with GitHub
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              New to VSMC?{" "}
              <Link
                href="/"
                className="text-primary hover:underline font-medium"
              >
                Learn more
              </Link>
            </div>

            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground text-center">
                By signing in, you agree to our terms of service and privacy
                policy
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
