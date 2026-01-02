import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";

export const metadata: Metadata = {
  title: "我的宠物 - 宠物领养平台",
  description: "管理您发布的宠物信息",
};

export default async function MyPetsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: pets } = await supabase
    .from("pets")
    .select("*")
    .eq("publisher_id", user!.id)
    .order("created_at", { ascending: false });

  const petIcons: Record<string, string> = {
    dog: "🐕",
    cat: "🐱",
    bird: "🐦",
    rabbit: "🐰",
    other: "🐾",
  };

  const statusMap: Record<
    string,
    { label: string; variant: "success" | "secondary" | "destructive" }
  > = {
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
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">我的宠物</h1>
        <Button asChild>
          <Link href="/dashboard/my-pets/new">发布新宠物</Link>
        </Button>
      </div>

      {!pets || pets.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">🐾</div>
            <h3 className="text-lg font-medium mb-2">暂无发布的宠物</h3>
            <p className="text-muted-foreground mb-4">
              发布您的第一只待领养宠物，帮助它们找到新家
            </p>
            <Button asChild>
              <Link href="/dashboard/my-pets/new">发布宠物</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {pets.map((pet) => {
            const status = statusMap[pet.status || "available"];
            const age =
              pet.age_years || pet.age_months
                ? `${pet.age_years || 0}岁${pet.age_months ? pet.age_months + "月" : ""}`
                : "未知";
            const createdAt = pet.created_at
              ? formatDistanceToNow(new Date(pet.created_at), {
                  addSuffix: true,
                  locale: zhCN,
                })
              : "";

            return (
              <Card key={pet.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Link
                      href={`/pets/${pet.id}`}
                      className="flex-shrink-0"
                    >
                      <div className="h-24 w-24 rounded-lg overflow-hidden bg-muted">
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
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/pets/${pet.id}`}
                            className="font-semibold text-lg hover:text-primary"
                          >
                            {pet.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">
                            {pet.breed} · {genderMap[pet.gender || "unknown"]} · {age}
                          </p>
                        </div>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span>浏览 {pet.view_count || 0} 次</span>
                        <span>发布于 {createdAt}</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/dashboard/my-pets/${pet.id}/edit`}>
                            编辑
                          </Link>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/pets/${pet.id}`}>查看详情</Link>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                          <Link
                            href={`/dashboard/received-applications?pet=${pet.id}`}
                          >
                            查看申请
                          </Link>
                        </Button>
                      </div>
                    </div>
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
