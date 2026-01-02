"use server";

import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  const fullName = formData.get("full_name") as string;
  const phone = formData.get("phone") as string;
  const city = formData.get("city") as string;
  const address = formData.get("address") as string;
  const bio = formData.get("bio") as string;

  if (!fullName?.trim()) {
    return { error: "请输入您的姓名" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: fullName.trim(),
      phone: phone?.trim() || null,
      city: city?.trim() || null,
      address: address?.trim() || null,
      bio: bio?.trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) {
    console.error("Update profile error:", error);
    return { error: "更新失败，请稍后重试" };
  }

  return { success: true };
}
