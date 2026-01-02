import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle, Badge } from "@/components/ui";
import { ApplicationForm } from "@/components/applications/application-form";

interface ApplyPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "申请领养 - 宠物领养平台",
  description: "填写领养申请表",
};

export default async function ApplyPage({ params }: ApplyPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // 检查用户是否登录
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirectTo=${encodeURIComponent(`/pets/${id}/apply`)}`);
  }

  // 获取宠物信息
  const { data: pet, error } = await supabase
    .from("pets")
    .select("id, name, species, breed, images, status, publisher_id")
    .eq("id", id)
    .single();

  if (error || !pet) {
    notFound();
  }

  // 检查是否是自己发布的宠物
  if (pet.publisher_id === user.id) {
    redirect(`/pets/${id}`);
  }

  // 检查是否可领养
  if (pet.status !== "available") {
    redirect(`/pets/${id}`);
  }

  // 检查是否已申请
  const { data: existingApplication } = await supabase
    .from("adoption_applications")
    .select("id")
    .eq("applicant_id", user.id)
    .eq("pet_id", id)
    .single();

  if (existingApplication) {
    redirect(`/pets/${id}`);
  }

  const petIcons: Record<string, string> = {
    dog: "🐕",
    cat: "🐱",
    bird: "🐦",
    rabbit: "🐰",
    other: "🐾",
  };

  return (
    <div className="py-8 lg:py-12">
      <div className="container px-4 mx-auto max-w-2xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary">
            首页
          </Link>
          <span>/</span>
          <Link href="/pets" className="hover:text-primary">
            领养宠物
          </Link>
          <span>/</span>
          <Link href={`/pets/${id}`} className="hover:text-primary">
            {pet.name}
          </Link>
          <span>/</span>
          <span className="text-foreground">申请领养</span>
        </nav>

        {/* Pet Summary Card */}
        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                {pet.images && pet.images[0] ? (
                  <img
                    src={pet.images[0]}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl">
                    {petIcons[pet.species] || petIcons.other}
                  </div>
                )}
              </div>
              <div>
                <h2 className="font-semibold text-lg">{pet.name}</h2>
                <p className="text-sm text-muted-foreground">{pet.breed}</p>
                <Badge variant="success" className="mt-1">
                  可领养
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Application Form */}
        <Card>
          <CardHeader>
            <CardTitle>填写领养申请</CardTitle>
            <p className="text-sm text-muted-foreground">
              请认真填写以下信息，帮助发布者了解您的情况
            </p>
          </CardHeader>
          <CardContent>
            <ApplicationForm petId={pet.id} petName={pet.name} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
