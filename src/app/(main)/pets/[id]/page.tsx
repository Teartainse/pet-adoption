import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button, Badge, Card, CardContent, Avatar, AvatarImage, AvatarFallback } from "@/components/ui";
import { formatRelativeTime, getInitials } from "@/lib/utils";
import { FavoriteButton } from "@/components/pets/favorite-button";
import { ImageGallery } from "@/components/pets/image-gallery";

interface PetDetailPageProps {
  params: Promise<{ id: string }>;
}

const speciesLabels: Record<string, string> = {
  dog: "狗狗",
  cat: "猫咪",
  bird: "鸟类",
  rabbit: "兔子",
  other: "其他",
};

const petIcons: Record<string, string> = {
  dog: "🐕",
  cat: "🐱",
  bird: "🐦",
  rabbit: "🐰",
  other: "🐾",
};

export async function generateMetadata({
  params,
}: PetDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: pet } = await supabase
    .from("pets")
    .select("name, breed, species")
    .eq("id", id)
    .single();

  if (!pet) {
    return { title: "宠物未找到" };
  }

  return {
    title: `${pet.name} - ${pet.breed} | 宠物领养平台`,
    description: `领养${speciesLabels[pet.species] || "宠物"}${pet.name}，品种：${pet.breed}`,
  };
}

export default async function PetDetailPage({ params }: PetDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // 获取宠物详情和发布者信息
  const { data: pet, error } = await supabase
    .from("pets")
    .select(
      `
      *,
      publisher:profiles!pets_publisher_id_fkey (
        id,
        full_name,
        avatar_url
      )
    `
    )
    .eq("id", id)
    .single();

  if (error || !pet) {
    notFound();
  }

  // 获取当前用户
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 检查是否已收藏
  let isFavorited = false;
  if (user) {
    const { data: favorite } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", user.id)
      .eq("pet_id", id)
      .single();
    isFavorited = !!favorite;
  }

  // 检查是否已申请
  let hasApplied = false;
  if (user) {
    const { data: application } = await supabase
      .from("adoption_applications")
      .select("id")
      .eq("applicant_id", user.id)
      .eq("pet_id", id)
      .single();
    hasApplied = !!application;
  }

  const ageDisplay =
    pet.age_months < 12
      ? `${pet.age_months}个月`
      : `${Math.floor(pet.age_months / 12)}岁${pet.age_months % 12 > 0 ? `${pet.age_months % 12}个月` : ""}`;

  const isOwner = user?.id === pet.publisher_id;

  return (
    <div className="py-8 lg:py-12">
      <div className="container px-4 mx-auto">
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
          <span className="text-foreground">{pet.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            <ImageGallery images={pet.images} name={pet.name} species={pet.species} />
          </div>

          {/* Pet Info */}
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={pet.status === "available" ? "success" : "secondary"}>
                    {pet.status === "available"
                      ? "可领养"
                      : pet.status === "pending"
                      ? "审核中"
                      : "已领养"}
                  </Badge>
                  <Badge variant="outline">
                    {speciesLabels[pet.species] || "其他"}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold">{pet.name}</h1>
              </div>
              {user && !isOwner && (
                <FavoriteButton
                  petId={pet.id}
                  initialFavorited={isFavorited}
                />
              )}
            </div>

            {/* Basic Info */}
            <Card>
              <CardContent className="p-6">
                <h2 className="font-semibold mb-4">基本信息</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">品种</p>
                    <p className="font-medium">{pet.breed}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">性别</p>
                    <p className="font-medium">
                      {pet.gender === "male" ? "公" : "母"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">年龄</p>
                    <p className="font-medium">{ageDisplay}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">体重</p>
                    <p className="font-medium">
                      {pet.weight ? `${pet.weight} kg` : "未知"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">是否绝育</p>
                    <p className="font-medium">
                      {pet.is_neutered ? "已绝育" : "未绝育"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">是否接种疫苗</p>
                    <p className="font-medium">
                      {pet.is_vaccinated ? "已接种" : "未接种"}
                    </p>
                  </div>
                  {pet.city && (
                    <div className="col-span-2">
                      <p className="text-sm text-muted-foreground">所在城市</p>
                      <p className="font-medium flex items-center gap-1">
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                        </svg>
                        {pet.city}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            {pet.description && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-semibold mb-4">详细介绍</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {pet.description}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Adoption Requirements */}
            {pet.adoption_requirements && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-semibold mb-4">领养要求</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {pet.adoption_requirements}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Publisher Info */}
            <Card>
              <CardContent className="p-6">
                <h2 className="font-semibold mb-4">发布者信息</h2>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    {pet.publisher?.avatar_url && (
                      <AvatarImage
                        src={pet.publisher.avatar_url}
                        alt={pet.publisher.full_name || ""}
                      />
                    )}
                    <AvatarFallback>
                      {getInitials(pet.publisher?.full_name || "用户")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">
                      {pet.publisher?.full_name || "匿名用户"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      发布于 {formatRelativeTime(pet.created_at)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4">
              {pet.status === "available" && !isOwner && (
                <>
                  {hasApplied ? (
                    <Button disabled className="flex-1">
                      已提交申请
                    </Button>
                  ) : user ? (
                    <Link href={`/pets/${pet.id}/apply`} className="flex-1">
                      <Button className="w-full" size="lg">
                        申请领养
                      </Button>
                    </Link>
                  ) : (
                    <Link
                      href={`/login?redirectTo=${encodeURIComponent(`/pets/${pet.id}`)}`}
                      className="flex-1"
                    >
                      <Button className="w-full" size="lg">
                        登录后申请领养
                      </Button>
                    </Link>
                  )}
                </>
              )}
              {isOwner && (
                <Link href={`/dashboard/my-pets/${pet.id}/edit`} className="flex-1">
                  <Button variant="outline" className="w-full" size="lg">
                    编辑宠物信息
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
