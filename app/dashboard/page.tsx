"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Package, Globe } from "lucide-react";
import { Header } from "@/components/header-02";
import { DeploymentList } from "@/components/deployment-list";
import { dummyDeployments } from "@/lib/data";

export default function DashboardPage() {
  // Mock data for now
  const deployments = dummyDeployments;

  return (
    <section className="relative z-10 h-screen">
      <Header />
      <div className="container mx-auto p-4 flex max-md:flex-col gap-4">
        {/* <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Deployments</h1>
            <p className="text-muted-foreground">
              Manage your smart contract deployments on Celo
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="gap-2"
          >
            <Link href="/deploy/new">
              <Plus className="h-5 w-5" />
              New Deployment
            </Link>
          </Button>
        </div> */}

        {/* Quick Stats */}
        <div className="grid gap-4 md:w-[400px] -z-100">
          <Card className="border outline-none shadow-none bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Deployments
              </CardTitle>
              <Package className="h-4 w-4 text-[#814AC8]" />
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-medium mb-1.5">0</div>
              <p className="text-xs">Active contracts</p>
            </CardContent>
          </Card>

          <Card className="border outline-none shadow-none bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Networks</CardTitle>
              <Globe className="h-4 w-4 text-[#814AC8]" />
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-medium mb-1.5">2</div>
              <p className="text-xs">Alfajores & Mainnet</p>
            </CardContent>
          </Card>

          <Card className="border outline-none shadow-none bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Success Rate
              </CardTitle>
              <Package className="h-4 w-4 text-[#814AC8]" />
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-medium mb-1.5">—</div>
              <p className="text-xs">No data yet</p>
            </CardContent>
          </Card>
        </div>

        {deployments.length === 0 ? (
          <Card className="h-[400px] flex flex-col items-center justify-center border bg-transparent shadow-none">
            <CardHeader className="text-center py-16">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-[#814AC8]/20 flex items-center justify-center">
                <Package className="h-8 w-8 " />
              </div>
              <CardTitle className="text-2xl mb-2">
                No deployments yet
              </CardTitle>
              <CardDescription className="text-base">
                Get started by deploying your first smart contract to Celo
              </CardDescription>
              <Button
                asChild
                size="lg"
                className="w-fit mx-auto mt-4 bg-[#814AC8] text-white"
              >
                <Link href="/deploy/new">
                  <Plus className="mr-2 h-5 w-5" />
                  Create Your First Deployment
                </Link>
              </Button>
            </CardHeader>
          </Card>
        ) : (
          <DeploymentList deployments={deployments} />
        )}
      </div>
    </section>
  );
}
