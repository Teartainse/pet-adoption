import { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile/profile-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "个人资料 - 宠物领养平台",
  description: "管理您的个人资料信息",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">个人资料</h1>

      <Card>
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
          <p className="text-sm text-muted-foreground">
            更新您的个人资料信息
          </p>
        </CardHeader>
        <CardContent>
          <ProfileForm profile={profile} userEmail={user!.email || ""} />
        </CardContent>
      </Card>
    </div>
  );
}
