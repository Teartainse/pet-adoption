import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";
import { ApplicationActions } from "@/components/applications/application-actions";

interface ReceivedApplicationsPageProps {
  searchParams: Promise<{ pet?: string }>;
}

export const metadata: Metadata = {
  title: "收到的申请 - 宠物领养平台",
  description: "审核领养申请",
};

export default async function ReceivedApplicationsPage({
  searchParams,
}: ReceivedApplicationsPageProps) {
  const { pet: petFilter } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get user's pets first
  const { data: userPets } = await supabase
    .from("pets")
    .select("id, name")
    .eq("publisher_id", user!.id);

  const petIds = userPets?.map((p) => p.id) || [];

  // Build query for applications
  let query = supabase
    .from("adoption_applications")
    .select(
      `
      id,
      status,
      created_at,
      applicant_name,
      applicant_phone,
      applicant_email,
      living_situation,
      work_schedule,
      reason_for_adoption,
      experience_with_pets,
      has_other_pets,
      other_pets_description,
      pet:pets (
        id,
        name,
        species,
        breed,
        images
      ),
      applicant:profiles!adoption_applications_applicant_id_fkey (
        id,
        full_name,
        avatar_url
      )
    `
    )
    .in("pet_id", petIds)
    .order("created_at", { ascending: false });

  if (petFilter) {
    query = query.eq("pet_id", petFilter);
  }

  const { data: applications } = await query;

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

  const livingMap: Record<string, string> = {
    own_house: "自有房产",
    rent_allowed: "租房（允许养宠）",
    rent_not_allowed: "租房（不允许养宠）",
    with_family: "与家人同住",
    other: "其他",
  };

  const workMap: Record<string, string> = {
    work_from_home: "居家办公",
    regular_hours: "固定上班时间",
    flexible: "弹性工作",
    freelance: "自由职业",
    retired: "退休",
    other: "其他",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">收到的申请</h1>
        {petFilter && userPets && userPets.length > 0 && (
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/received-applications">查看全部</Link>
          </Button>
        )}
      </div>

      {/* Pet Filter */}
      {userPets && userPets.length > 1 && (
        <div className="flex gap-2 mb-6 flex-wrap">
          <Button
            asChild
            variant={!petFilter ? "default" : "outline"}
            size="sm"
          >
            <Link href="/dashboard/received-applications">全部</Link>
          </Button>
          {userPets.map((pet) => (
            <Button
              key={pet.id}
              asChild
              variant={petFilter === pet.id ? "default" : "outline"}
              size="sm"
            >
              <Link href={`/dashboard/received-applications?pet=${pet.id}`}>
                {pet.name}
              </Link>
            </Button>
          ))}
        </div>
      )}

      {!applications || applications.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">📭</div>
            <h3 className="text-lg font-medium mb-2">暂无申请</h3>
            <p className="text-muted-foreground">
              {petIds.length === 0
                ? "您还没有发布宠物，发布后才能收到领养申请"
                : "还没有人申请领养您的宠物"}
            </p>
            {petIds.length === 0 && (
              <Button asChild className="mt-4">
                <Link href="/dashboard/my-pets/new">发布宠物</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => {
            const pet = application.pet as any;
            const applicant = application.applicant as any;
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
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4">
                      <Link
                        href={`/pets/${pet.id}`}
                        className="flex-shrink-0"
                      >
                        <div className="h-16 w-16 rounded-lg overflow-hidden bg-muted">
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
                      <div>
                        <p className="text-sm text-muted-foreground">
                          申请领养
                        </p>
                        <Link
                          href={`/pets/${pet.id}`}
                          className="font-semibold text-lg hover:text-primary"
                        >
                          {pet.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {pet.breed}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={status.variant}>{status.label}</Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {createdAt}
                      </p>
                    </div>
                  </div>

                  {/* Applicant Info */}
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">申请人信息</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">姓名：</span>
                        {application.applicant_name}
                      </div>
                      <div>
                        <span className="text-muted-foreground">电话：</span>
                        {application.applicant_phone}
                      </div>
                      <div>
                        <span className="text-muted-foreground">居住情况：</span>
                        {livingMap[application.living_situation || ""] ||
                          application.living_situation}
                      </div>
                      <div>
                        <span className="text-muted-foreground">工作时间：</span>
                        {workMap[application.work_schedule || ""] ||
                          application.work_schedule}
                      </div>
                      <div>
                        <span className="text-muted-foreground">养宠经验：</span>
                        {application.experience_with_pets || "无"}
                      </div>
                      <div>
                        <span className="text-muted-foreground">其他宠物：</span>
                        {application.has_other_pets
                          ? application.other_pets_description || "有"
                          : "无"}
                      </div>
                    </div>
                    <div className="mt-3">
                      <span className="text-muted-foreground text-sm">
                        领养原因：
                      </span>
                      <p className="mt-1 text-sm bg-muted/50 rounded p-3">
                        {application.reason_for_adoption}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  {application.status === "pending" && (
                    <div className="border-t pt-4 mt-4">
                      <ApplicationActions
                        applicationId={application.id}
                        petId={pet.id}
                        applicantId={applicant?.id}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
