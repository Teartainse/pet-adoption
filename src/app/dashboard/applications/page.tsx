import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";

export const metadata: Metadata = {
  title: "我的申请 - 宠物领养平台",
  description: "查看您的领养申请记录",
};

export default async function ApplicationsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: applications } = await supabase
    .from("adoption_applications")
    .select(
      `
      id,
      status,
      created_at,
      reviewed_at,
      rejection_reason,
      pet:pets (
        id,
        name,
        species,
        breed,
        images
      )
    `
    )
    .eq("applicant_id", user!.id)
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
    { label: string; variant: "default" | "secondary" | "success" | "destructive" }
  > = {
    pending: { label: "待审核", variant: "secondary" },
    approved: { label: "已通过", variant: "success" },
    rejected: { label: "已拒绝", variant: "destructive" },
    cancelled: { label: "已取消", variant: "default" },
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">我的申请</h1>

      {!applications || applications.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-lg font-medium mb-2">暂无申请记录</h3>
            <p className="text-muted-foreground mb-4">
              浏览可爱的宠物，找到心仪的伙伴提交领养申请吧！
            </p>
            <Button asChild>
              <Link href="/pets">浏览宠物</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => {
            const pet = application.pet as any;
            if (!pet) return null;

            const status = statusMap[application.status || "pending"];
            const createdAt = application.created_at
              ? formatDistanceToNow(new Date(application.created_at), {
                  addSuffix: true,
                  locale: zhCN,
                })
              : "";

            return (
              <Card key={application.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Link
                      href={`/pets/${pet.id}`}
                      className="flex-shrink-0"
                    >
                      <div className="h-20 w-20 rounded-lg overflow-hidden bg-muted">
                        {pet.images && pet.images[0] ? (
                          <img
                            src={pet.images[0]}
                            alt={pet.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl">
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
                            className="font-semibold hover:text-primary"
                          >
                            {pet.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">
                            {pet.breed}
                          </p>
                        </div>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        申请时间：{createdAt}
                      </p>
                      {application.status === "rejected" &&
                        application.rejection_reason && (
                          <div className="mt-2 p-2 bg-destructive/10 rounded text-sm text-destructive">
                            拒绝原因：{application.rejection_reason}
                          </div>
                        )}
                      {application.status === "approved" && (
                        <div className="mt-2 p-2 bg-green-100 dark:bg-green-900/20 rounded text-sm text-green-600 dark:text-green-400">
                          恭喜！您的申请已通过，请等待发布者与您联系。
                        </div>
                      )}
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
