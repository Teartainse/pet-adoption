import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, Badge, Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "我的收藏 - 宠物领养平台",
  description: "查看您收藏的宠物",
};

export default async function FavoritesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: favorites } = await supabase
    .from("favorites")
    .select(
      `
      id,
      created_at,
      pet:pets (
        id,
        name,
        species,
        breed,
        gender,
        age_years,
        age_months,
        city,
        status,
        images
      )
    `
    )
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  const petIcons: Record<string, string> = {
    dog: "🐕",
    cat: "🐱",
    bird: "🐦",
    rabbit: "🐰",
    other: "🐾",
  };

  const statusMap: Record<string, { label: string; variant: "success" | "secondary" | "destructive" }> = {
    available: { label: "可领养", variant: "success" },
    pending: { label: "审核中", variant: "secondary" },
    adopted: { label: "已领养", variant: "destructive" },
  };

  const genderMap: Record<string, string> = {
    male: "公",
    female: "母",
    unknown: "未知",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">我的收藏</h1>

      {!favorites || favorites.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">💔</div>
            <h3 className="text-lg font-medium mb-2">暂无收藏</h3>
            <p className="text-muted-foreground mb-4">
              快去浏览可爱的宠物，收藏您喜欢的吧！
            </p>
            <Button asChild>
              <Link href="/pets">浏览宠物</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((favorite) => {
            const pet = favorite.pet as any;
            if (!pet) return null;

            const status = statusMap[pet.status] || statusMap.available;
            const age =
              pet.age_years || pet.age_months
                ? `${pet.age_years || 0}岁${pet.age_months ? pet.age_months + "月" : ""}`
                : "未知";

            return (
              <Card key={favorite.id} className="overflow-hidden">
                <Link href={`/pets/${pet.id}`}>
                  <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                    {pet.images && pet.images[0] ? (
                      <img
                        src={pet.images[0]}
                        alt={pet.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">
                        {petIcons[pet.species] || petIcons.other}
                      </div>
                    )}
                    <Badge
                      variant={status.variant}
                      className="absolute top-2 right-2"
                    >
                      {status.label}
                    </Badge>
                  </div>
                </Link>
                <CardContent className="p-4">
                  <Link href={`/pets/${pet.id}`}>
                    <h3 className="font-semibold text-lg hover:text-primary">
                      {pet.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {pet.breed} · {genderMap[pet.gender] || "未知"} · {age}
                  </p>
                  {pet.city && (
                    <p className="text-sm text-muted-foreground mt-1">
                      📍 {pet.city}
                    </p>
                  )}
                  <div className="mt-3 flex gap-2">
                    <Button asChild size="sm" className="flex-1">
                      <Link href={`/pets/${pet.id}`}>查看详情</Link>
                    </Button>
                    {pet.status === "available" && (
                      <Button asChild size="sm" variant="outline" className="flex-1">
                        <Link href={`/pets/${pet.id}/apply`}>申请领养</Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
