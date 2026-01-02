"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Label } from "@/components/ui";
import { approveApplication, rejectApplication } from "./actions";

interface ApplicationActionsProps {
  applicationId: string;
  petId: string;
  applicantId?: string;
}

export function ApplicationActions({
  applicationId,
  petId,
  applicantId,
}: ApplicationActionsProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [showRejectForm, setShowRejectForm] = React.useState(false);
  const [rejectReason, setRejectReason] = React.useState("");

  async function handleApprove() {
    if (!confirm("确定通过此申请吗？通过后宠物将标记为已领养状态。")) {
      return;
    }

    setIsLoading(true);
    const result = await approveApplication(applicationId, petId, applicantId);
    setIsLoading(false);

    if (result.error) {
      alert(result.error);
    } else {
      router.refresh();
    }
  }

  async function handleReject() {
    if (!rejectReason.trim()) {
      alert("请填写拒绝原因");
      return;
    }

    setIsLoading(true);
    const result = await rejectApplication(
      applicationId,
      rejectReason,
      applicantId
    );
    setIsLoading(false);

    if (result.error) {
      alert(result.error);
    } else {
      setShowRejectForm(false);
      router.refresh();
    }
  }

  if (showRejectForm) {
    return (
      <div className="space-y-3">
        <Label htmlFor="reject_reason">拒绝原因</Label>
        <textarea
          id="reject_reason"
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
          placeholder="请说明拒绝原因，让申请人了解情况..."
          rows={3}
          className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
        <div className="flex gap-2">
          <Button
            variant="destructive"
            onClick={handleReject}
            loading={isLoading}
          >
            确认拒绝
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowRejectForm(false)}
            disabled={isLoading}
          >
            取消
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Button onClick={handleApprove} loading={isLoading}>
        通过申请
      </Button>
      <Button
        variant="outline"
        onClick={() => setShowRejectForm(true)}
        disabled={isLoading}
      >
        拒绝申请
      </Button>
    </div>
  );
}
