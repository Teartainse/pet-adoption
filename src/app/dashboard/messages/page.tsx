import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { formatDistanceToNow } from "date-fns";
import { zhCN } from "date-fns/locale";
import { MarkAsReadButton } from "@/components/messages/mark-as-read-button";

export const metadata: Metadata = {
  title: "消息通知 - 宠物领养平台",
  description: "查看您的消息通知",
};

export default async function MessagesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirectTo=/dashboard/messages");
  }

  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("receiver_id", user.id)
    .order("created_at", { ascending: false });

  const typeMap: Record<string, { label: string; icon: string }> = {
    notification: { label: "通知", icon: "🔔" },
    application_update: { label: "申请更新", icon: "📋" },
    system: { label: "系统通知", icon: "⚙️" },
    chat: { label: "消息", icon: "💬" },
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">消息通知</h1>

      {!messages || messages.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">📭</div>
            <h3 className="text-lg font-medium mb-2">暂无消息</h3>
            <p className="text-muted-foreground">
              当有新的领养申请或审核结果时，您会在这里收到通知
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => {
            const type = typeMap[message.type || "system"] || typeMap.system;
            const createdAt = message.created_at
              ? formatDistanceToNow(new Date(message.created_at), {
                  addSuffix: true,
                  locale: zhCN,
                })
              : "";

            return (
              <Card
                key={message.id}
                className={message.is_read ? "opacity-70" : "border-primary/50"}
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="text-2xl">{type.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{message.title}</h3>
                          {!message.is_read && (
                            <Badge variant="default" className="text-xs">
                              新
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {createdAt}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {message.content}
                      </p>
                      <div className="flex gap-2 mt-3">
                        {message.related_pet_id && (
                          <Button asChild size="sm" variant="outline">
                            <Link href={`/pets/${message.related_pet_id}`}>
                              查看宠物
                            </Link>
                          </Button>
                        )}
                        {message.related_application_id && (
                          <Button asChild size="sm" variant="outline">
                            <Link href="/dashboard/applications">
                              查看申请
                            </Link>
                          </Button>
                        )}
                        {!message.is_read && (
                          <MarkAsReadButton messageId={message.id} />
                        )}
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
