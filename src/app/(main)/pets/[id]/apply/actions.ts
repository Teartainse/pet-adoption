"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function submitApplication(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  // 获取用户资料
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single();

  const petId = formData.get("petId") as string;
  const living_situation = formData.get("living_situation") as string;
  const has_experience = formData.get("has_experience") === "true";
  const other_pets = formData.get("other_pets") as string;
  const work_schedule = formData.get("work_schedule") as string;
  const reason = formData.get("reason") as string;
  const contact_phone = formData.get("contact_phone") as string;
  const contact_wechat = formData.get("contact_wechat") as string;

  // 检查是否已申请
  const { data: existingApplication } = await supabase
    .from("adoption_applications")
    .select("id")
    .eq("applicant_id", user.id)
    .eq("pet_id", petId)
    .single();

  if (existingApplication) {
    return { error: "您已经提交过申请" };
  }

  // 检查宠物是否可领养
  const { data: pet } = await supabase
    .from("pets")
    .select("status, publisher_id")
    .eq("id", petId)
    .single();

  if (!pet) {
    return { error: "宠物不存在" };
  }

  if (pet.status !== "available") {
    return { error: "该宠物当前不可领养" };
  }

  if (pet.publisher_id === user.id) {
    return { error: "您不能申请领养自己发布的宠物" };
  }

  // 创建申请
  const { error } = await supabase.from("adoption_applications").insert({
    pet_id: petId,
    applicant_id: user.id,
    publisher_id: pet.publisher_id,
    applicant_name: profile?.full_name || user.email?.split("@")[0] || "匿名用户",
    applicant_email: user.email,
    living_situation,
    has_other_pets: !!other_pets,
    other_pets_description: other_pets || null,
    work_schedule,
    experience_with_pets: has_experience ? "有经验" : "无经验",
    reason_for_adoption: reason,
    applicant_phone: contact_phone,
    notes: contact_wechat ? `微信: ${contact_wechat}` : null,
    status: "pending",
  });

  if (error) {
    console.error("Error submitting application:", error);
    return { error: "提交申请失败，请稍后重试" };
  }

  // 发送通知给发布者
  await supabase.from("messages").insert({
    receiver_id: pet.publisher_id,
    sender_id: user.id,
    type: "notification",
    title: "收到新的领养申请",
    content: `有用户申请领养您发布的宠物`,
    related_pet_id: petId,
  });

  revalidatePath(`/pets/${petId}`);
  return { success: true };
}
