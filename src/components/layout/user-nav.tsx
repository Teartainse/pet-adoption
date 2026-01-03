"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button, Avatar, AvatarImage, AvatarFallback } from "@/components/ui";
import { getInitials } from "@/lib/utils";
import type { User } from "@supabase/supabase-js";

interface UserNavProps {
  user: User | null;
  profile: {
    full_name?: string;
    avatar_url?: string;
  } | null;
}

export function UserNav({ user, profile }: UserNavProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login">
          <Button variant="ghost" size="sm">
            登录
          </Button>
        </Link>
        <Link href="/register">
          <Button size="sm">注册</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full p-1 hover:bg-accent transition-colors"
      >
        <Avatar className="h-8 w-8">
          {profile?.avatar_url && (
            <AvatarImage src={profile.avatar_url} alt={profile.full_name || ""} />
          )}
          <AvatarFallback className="text-xs">
            {getInitials(profile?.full_name || user.email || "")}
          </AvatarFallback>
        </Avatar>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-lg border bg-card shadow-lg animate-in fade-in slide-in-from-top-2 z-50">
          <div className="p-3 border-b">
            <p className="text-sm font-medium truncate">
              {profile?.full_name || "用户"}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user.email}
            </p>
          </div>
          <div className="p-2">
            <Link
              href="/dashboard"
              className="block px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              个人中心
            </Link>
            <Link
              href="/dashboard/favorites"
              className="block px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              我的收藏
            </Link>
            <Link
              href="/dashboard/applications"
              className="block px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              我的申请
            </Link>
            <Link
              href="/dashboard/my-pets"
              className="block px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              我的宠物
            </Link>
          </div>
          <div className="p-2 border-t">
            <button
              onClick={handleSignOut}
              className="w-full px-3 py-2 text-sm text-left rounded-md hover:bg-accent transition-colors text-destructive"
            >
              退出登录
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
