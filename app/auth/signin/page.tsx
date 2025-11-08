import Loading from "@/app/loading";
import { SignInPage } from "@/components/sign-in-flow-1";
import React, { Suspense } from "react";

const page = () => {
  return (
    <Suspense
      fallback={
        <Loading/>
      }
    >
      <SignInPage />
    </Suspense>
  );
};

export default page;
