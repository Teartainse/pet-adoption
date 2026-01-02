import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { PetForm } from "@/components/pets/pet-form";

export const metadata: Metadata = {
  title: "发布宠物 - 宠物领养平台",
  description: "发布新的待领养宠物信息",
};

export default async function NewPetPage() {
  return (
    <div className="max-w-2xl">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/dashboard/my-pets" className="hover:text-primary">
          我的宠物
        </Link>
        <span>/</span>
        <span className="text-foreground">发布新宠物</span>
      </nav>

      <Card>
        <CardHeader>
          <CardTitle>发布新宠物</CardTitle>
          <p className="text-sm text-muted-foreground">
            填写宠物信息，帮助它找到新家
          </p>
        </CardHeader>
        <CardContent>
          <PetForm />
        </CardContent>
      </Card>
    </div>
  );
}
