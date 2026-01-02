"use server";

import { createClient } from "@/lib/supabase/server";

export async function approveApplication(
  applicationId: string,
  petId: string,
  applicantId?: string
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  // Verify ownership
  const { data: pet } = await supabase
    .from("pets")
    .select("publisher_id, name")
    .eq("id", petId)
    .single();

  if (!pet || pet.publisher_id !== user.id) {
    return { error: "无权操作" };
  }

  // Update application status
  const { error: appError } = await supabase
    .from("adoption_applications")
    .update({
      status: "approved",
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", applicationId);

  if (appError) {
    console.error("Approve application error:", appError);
    return { error: "操作失败" };
  }

  // Update pet status to adopted
  await supabase
    .from("pets")
    .update({ status: "adopted", updated_at: new Date().toISOString() })
    .eq("id", petId);

  // Send notification to applicant
  if (applicantId) {
    await supabase.from("messages").insert({
      receiver_id: applicantId,
      sender_id: user.id,
      title: "领养申请已通过",
      content: `恭喜！您对 ${pet.name} 的领养申请已通过审核，发布者将尽快与您联系。`,
      type: "application_approved",
      related_pet_id: petId,
      related_application_id: applicationId,
    });
  }

  // Reject other pending applications for this pet
  const { data: otherApps } = await supabase
    .from("adoption_applications")
    .select("id, applicant_id")
    .eq("pet_id", petId)
    .eq("status", "pending")
    .neq("id", applicationId);

  if (otherApps && otherApps.length > 0) {
    await supabase
      .from("adoption_applications")
      .update({
        status: "rejected",
        rejection_reason: "该宠物已被其他申请人领养",
        reviewed_at: new Date().toISOString(),
      })
      .in(
        "id",
        otherApps.map((a) => a.id)
      );

    // Notify other applicants
    for (const app of otherApps) {
      if (app.applicant_id) {
        await supabase.from("messages").insert({
          receiver_id: app.applicant_id,
          sender_id: user.id,
          title: "领养申请结果通知",
          content: `很抱歉，${pet.name} 已被其他申请人领养。感谢您的关注，希望您能找到心仪的宠物！`,
          type: "application_rejected",
          related_pet_id: petId,
          related_application_id: app.id,
        });
      }
    }
  }

  return { success: true };
}

export async function rejectApplication(
  applicationId: string,
  reason: string,
  applicantId?: string
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  // Get application to verify ownership
  const { data: application } = await supabase
    .from("adoption_applications")
    .select("pet_id, pets(publisher_id, name)")
    .eq("id", applicationId)
    .single();

  if (!application) {
    return { error: "申请不存在" };
  }

  const pet = application.pets as any;
  if (!pet || pet.publisher_id !== user.id) {
    return { error: "无权操作" };
  }

  // Update application status
  const { error } = await supabase
    .from("adoption_applications")
    .update({
      status: "rejected",
      rejection_reason: reason,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", applicationId);

  if (error) {
    console.error("Reject application error:", error);
    return { error: "操作失败" };
  }

  // Send notification to applicant
  if (applicantId) {
    await supabase.from("messages").insert({
      receiver_id: applicantId,
      sender_id: user.id,
      title: "领养申请结果通知",
      content: `很抱歉，您对 ${pet.name} 的领养申请未通过审核。原因：${reason}`,
      type: "application_rejected",
      related_pet_id: application.pet_id,
      related_application_id: applicationId,
    });
  }

  return { success: true };
}
