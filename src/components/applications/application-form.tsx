"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Label } from "@/components/ui";
import { submitApplication } from "@/app/(main)/pets/[id]/apply/actions";

interface ApplicationFormProps {
  petId: string;
  petName: string;
}

export function ApplicationForm({ petId, petName }: ApplicationFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    formData.set("petId", petId);

    const result = await submitApplication(formData);

    if (result.error) {
      setError(result.error);
      setIsLoading(false);
    } else {
      setSuccess(true);
      setIsLoading(false);
    }
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900 mb-4">
          <svg
            className="h-8 w-8 text-green-600 dark:text-green-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2">申请已提交！</h3>
        <p className="text-muted-foreground mb-6">
          我们已将您的领养申请发送给 {petName} 的发布者，请耐心等待审核结果。
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => router.push("/pets")}>
            继续浏览
          </Button>
          <Button onClick={() => router.push("/dashboard/applications")}>
            查看我的申请
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Living Situation */}
      <div className="space-y-2">
        <Label htmlFor="living_situation">您的居住情况 *</Label>
        <select
          id="living_situation"
          name="living_situation"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">请选择</option>
          <option value="own_house">自有房产</option>
          <option value="rent_allowed">租房（房东允许养宠物）</option>
          <option value="rent_not_allowed">租房（房东不允许养宠物）</option>
          <option value="with_family">与家人同住</option>
          <option value="other">其他</option>
        </select>
      </div>

      {/* Experience */}
      <div className="space-y-2">
        <Label>您是否有养宠物的经验？ *</Label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="has_experience"
              value="true"
              required
              className="h-4 w-4"
            />
            <span>是</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="has_experience"
              value="false"
              required
              className="h-4 w-4"
            />
            <span>否</span>
          </label>
        </div>
      </div>

      {/* Other Pets */}
      <div className="space-y-2">
        <Label htmlFor="other_pets">您目前是否养有其他宠物？</Label>
        <Input
          id="other_pets"
          name="other_pets"
          placeholder="请描述您目前养的宠物情况，没有请填无"
        />
      </div>

      {/* Work Schedule */}
      <div className="space-y-2">
        <Label htmlFor="work_schedule">您的工作时间安排 *</Label>
        <select
          id="work_schedule"
          name="work_schedule"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">请选择</option>
          <option value="work_from_home">居家办公</option>
          <option value="regular_hours">固定上班时间（9-6）</option>
          <option value="flexible">弹性工作</option>
          <option value="freelance">自由职业</option>
          <option value="retired">退休</option>
          <option value="other">其他</option>
        </select>
      </div>

      {/* Reason */}
      <div className="space-y-2">
        <Label htmlFor="reason">您为什么想领养这只宠物？ *</Label>
        <textarea
          id="reason"
          name="reason"
          required
          rows={4}
          placeholder="请详细描述您想领养的原因，以及您将如何照顾它..."
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="contact_phone">联系电话 *</Label>
          <Input
            id="contact_phone"
            name="contact_phone"
            type="tel"
            required
            placeholder="请输入您的联系电话"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact_wechat">微信号</Label>
          <Input
            id="contact_wechat"
            name="contact_wechat"
            placeholder="请输入您的微信号（可选）"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Button type="submit" loading={isLoading} className="w-full" size="lg">
        提交申请
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        提交申请即表示您同意我们将您的信息发送给宠物发布者
      </p>
    </form>
  );
}
