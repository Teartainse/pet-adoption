"use server";

import { createClient } from "@/lib/supabase/server";

export async function register(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("fullName") as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    // 友好的错误信息
    if (error.message.includes("already registered")) {
      return { error: "该邮箱已被注册" };
    }
    if (error.message.includes("Password")) {
      return { error: "密码不符合要求，请使用至少6个字符" };
    }
    return { error: error.message };
  }

  return { success: true };
}
