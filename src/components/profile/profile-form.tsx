"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Label } from "@/components/ui";
import { updateProfile } from "@/app/dashboard/actions";
import type { Profile } from "@/types";

interface ProfileFormProps {
  profile: Profile | null;
  userEmail: string;
}

export function ProfileForm({ profile, userEmail }: ProfileFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(event.currentTarget);
    const result = await updateProfile(formData);

    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      router.refresh();
    }
    setIsLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="email">邮箱</Label>
        <Input
          id="email"
          type="email"
          value={userEmail}
          disabled
          className="bg-muted"
        />
        <p className="text-xs text-muted-foreground">邮箱不可修改</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="full_name">姓名 *</Label>
        <Input
          id="full_name"
          name="full_name"
          required
          defaultValue={profile?.full_name || ""}
          placeholder="请输入您的姓名"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">手机号码</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          defaultValue={profile?.phone || ""}
          placeholder="请输入您的手机号码"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="city">所在城市</Label>
        <Input
          id="city"
          name="city"
          defaultValue={profile?.city || ""}
          placeholder="请输入您所在的城市"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">详细地址</Label>
        <Input
          id="address"
          name="address"
          defaultValue={profile?.address || ""}
          placeholder="请输入您的详细地址"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">个人简介</Label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          defaultValue={profile?.bio || ""}
          placeholder="介绍一下自己..."
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-md bg-green-100 dark:bg-green-900/20 p-3 text-sm text-green-600 dark:text-green-400">
          资料更新成功！
        </div>
      )}

      <Button type="submit" loading={isLoading}>
        保存修改
      </Button>
    </form>
  );
}
