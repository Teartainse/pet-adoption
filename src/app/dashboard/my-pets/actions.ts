"use server";

import { createClient } from "@/lib/supabase/server";

export async function createPet(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  const name = formData.get("name") as string;
  const species = formData.get("species") as string;

  if (!name?.trim() || !species) {
    return { error: "请填写必填项" };
  }

  const imageUrl = formData.get("image_url") as string;
  const images = imageUrl?.trim() ? [imageUrl.trim()] : null;

  const { error } = await supabase.from("pets").insert({
    publisher_id: user.id,
    name: name.trim(),
    species,
    breed: (formData.get("breed") as string)?.trim() || null,
    gender: (formData.get("gender") as string) || null,
    age_years: formData.get("age_years")
      ? parseInt(formData.get("age_years") as string)
      : null,
    age_months: formData.get("age_months")
      ? parseInt(formData.get("age_months") as string)
      : null,
    weight: formData.get("weight")
      ? parseFloat(formData.get("weight") as string)
      : null,
    color: (formData.get("color") as string)?.trim() || null,
    size: (formData.get("size") as string) || null,
    is_vaccinated: formData.get("is_vaccinated") === "on",
    is_neutered: formData.get("is_neutered") === "on",
    health_status: (formData.get("health_status") as string)?.trim() || null,
    city: (formData.get("city") as string)?.trim() || null,
    district: (formData.get("district") as string)?.trim() || null,
    description: (formData.get("description") as string)?.trim() || null,
    adoption_requirements:
      (formData.get("adoption_requirements") as string)?.trim() || null,
    adoption_fee: formData.get("adoption_fee")
      ? parseFloat(formData.get("adoption_fee") as string)
      : null,
    images,
    status: "available",
  });

  if (error) {
    console.error("Create pet error:", error);
    return { error: "发布失败，请稍后重试" };
  }

  return { success: true };
}

export async function updatePet(petId: string, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  // Check ownership
  const { data: pet } = await supabase
    .from("pets")
    .select("publisher_id")
    .eq("id", petId)
    .single();

  if (!pet || pet.publisher_id !== user.id) {
    return { error: "无权操作" };
  }

  const name = formData.get("name") as string;
  const species = formData.get("species") as string;

  if (!name?.trim() || !species) {
    return { error: "请填写必填项" };
  }

  const imageUrl = formData.get("image_url") as string;
  const images = imageUrl?.trim() ? [imageUrl.trim()] : null;

  const { error } = await supabase
    .from("pets")
    .update({
      name: name.trim(),
      species,
      breed: (formData.get("breed") as string)?.trim() || null,
      gender: (formData.get("gender") as string) || null,
      age_years: formData.get("age_years")
        ? parseInt(formData.get("age_years") as string)
        : null,
      age_months: formData.get("age_months")
        ? parseInt(formData.get("age_months") as string)
        : null,
      weight: formData.get("weight")
        ? parseFloat(formData.get("weight") as string)
        : null,
      color: (formData.get("color") as string)?.trim() || null,
      size: (formData.get("size") as string) || null,
      is_vaccinated: formData.get("is_vaccinated") === "on",
      is_neutered: formData.get("is_neutered") === "on",
      health_status: (formData.get("health_status") as string)?.trim() || null,
      city: (formData.get("city") as string)?.trim() || null,
      district: (formData.get("district") as string)?.trim() || null,
      description: (formData.get("description") as string)?.trim() || null,
      adoption_requirements:
        (formData.get("adoption_requirements") as string)?.trim() || null,
      adoption_fee: formData.get("adoption_fee")
        ? parseFloat(formData.get("adoption_fee") as string)
        : null,
      images,
      updated_at: new Date().toISOString(),
    })
    .eq("id", petId);

  if (error) {
    console.error("Update pet error:", error);
    return { error: "更新失败，请稍后重试" };
  }

  return { success: true };
}

export async function deletePet(petId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "请先登录" };
  }

  // Check ownership
  const { data: pet } = await supabase
    .from("pets")
    .select("publisher_id")
    .eq("id", petId)
    .single();

  if (!pet || pet.publisher_id !== user.id) {
    return { error: "无权操作" };
  }

  const { error } = await supabase.from("pets").delete().eq("id", petId);

  if (error) {
    console.error("Delete pet error:", error);
    return { error: "删除失败，请稍后重试" };
  }

  return { success: true };
}
