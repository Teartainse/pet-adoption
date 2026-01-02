import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "注册 - 宠物领养平台",
  description: "创建账户，开始您的宠物领养之旅",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-green-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-xl p-8 border animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-block">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <svg
                    className="h-7 w-7 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-2xl font-bold">宠物领养平台</h1>
            </Link>
            <p className="text-muted-foreground mt-2">
              创建账户，为可爱的毛孩子找个家
            </p>
          </div>

          {/* Register Form */}
          <Suspense fallback={<div className="h-[400px] animate-pulse bg-muted rounded-lg" />}>
            <RegisterForm />
          </Suspense>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          遇到问题？
          <Link href="/help" className="text-primary hover:underline ml-1">
            获取帮助
          </Link>
        </p>
      </div>
    </div>
  );
}
