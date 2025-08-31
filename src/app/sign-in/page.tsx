import type { Metadata } from "next";
import { Suspense } from "react";
import Signin from "@/components/Signin";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen w-full bg-gray-50 dark:bg-dark-2">
      <div className="flex w-full flex-col xl:flex-row items-center">
        {/* Left Side - Form */}
        <div className="flex w-full items-center justify-center xl:w-1/2">
          <div className="w-full max-w-[500px] p-4 sm:p-12.5 xl:p-15">
            <Suspense fallback={<div>Loading...</div>}>
              <Signin />
            </Suspense>
          </div>
        </div>

        {/* Right Side - Banner */}
        <div className="hidden xl:flex w-1/2 items-center justify-center p-7.5">
          <div className="custom-gradient-1 w-full max-w-[600px] overflow-hidden rounded-2xl px-12.5 pt-12.5 dark:!bg-dark-2 dark:bg-none">
            <p className="mb-3 text-xl font-medium text-dark dark:text-white">
              Sign in to your account
            </p>
            <h1 className="mb-4 text-2xl font-bold text-dark dark:text-white sm:text-heading-3">
              Welcome Back!
            </h1>
            <p className="w-full max-w-[375px] font-medium text-dark-4 dark:text-dark-6">
              Please sign in to your account by completing the necessary fields
              below
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
