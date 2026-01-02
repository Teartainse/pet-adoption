"use server";

import { createClient } from "@/lib/supabase/server";

export async function markMessageAsRead(messageId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  const { error } = await supabase
    .from("messages")
    .update({
      is_read: true,
      read_at: new Date().toISOString(),
    })
    .eq("id", messageId)
    .eq("receiver_id", user.id);

  if (error) {
    return { error: "操作失败" };
  }

  return { success: true };
}
