"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { markMessageAsRead } from "./actions";

interface MarkAsReadButtonProps {
  messageId: string;
}

export function MarkAsReadButton({ messageId }: MarkAsReadButtonProps) {
  const router = useRouter();

  async function handleClick() {
    await markMessageAsRead(messageId);
    router.refresh();
  }

  return (
    <Button size="sm" variant="ghost" onClick={handleClick}>
      标为已读
    </Button>
  );
}
