import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { PetForm } from "@/components/pets/pet-form";

interface EditPetPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "编辑宠物 - 宠物领养平台",
  description: "编辑宠物信息",
};

export default async function EditPetPage({ params }: EditPetPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: pet, error } = await supabase
    .from("pets")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !pet) {
    notFound();
  }

  // Check ownership
  if (pet.publisher_id !== user.id) {
    redirect("/dashboard/my-pets");
  }

  return (
    <div className="max-w-2xl">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/dashboard/my-pets" className="hover:text-primary">
          我的宠物
        </Link>
        <span>/</span>
        <span className="text-foreground">编辑 {pet.name}</span>
      </nav>

      <Card>
        <CardHeader>
          <CardTitle>编辑宠物信息</CardTitle>
          <p className="text-sm text-muted-foreground">
            更新 {pet.name} 的信息
          </p>
        </CardHeader>
        <CardContent>
          <PetForm pet={pet} />
        </CardContent>
      </Card>
    </div>
  );
}
