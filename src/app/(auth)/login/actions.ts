"use server";

import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // 友好的错误信息
    if (error.message.includes("Invalid login credentials")) {
      return { error: "邮箱或密码错误" };
    }
    if (error.message.includes("Email not confirmed")) {
      return { error: "请先验证您的邮箱" };
    }
    return { error: error.message };
  }

  return { success: true };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}
