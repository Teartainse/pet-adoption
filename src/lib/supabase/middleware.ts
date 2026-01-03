import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 重要：不要在getUser()和返回supabaseResponse之间写任何逻辑
  // 一个简单的错误可能导致用户被随机登出
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // 如果刷新令牌失效，清除损坏的会话cookie
  if (error?.code === "refresh_token_not_found" || error?.code === "session_not_found") {
    // 清除所有 Supabase 认证相关的 cookies
    const authCookies = request.cookies.getAll().filter(
      (cookie) => cookie.name.includes("sb-") || cookie.name.includes("supabase")
    );

    authCookies.forEach((cookie) => {
      supabaseResponse.cookies.delete(cookie.name);
    });
  }

  // 保护需要登录的路由
  if (
    !user &&
    (request.nextUrl.pathname.startsWith("/dashboard") ||
      request.nextUrl.pathname.startsWith("/my-pets") ||
      request.nextUrl.pathname.startsWith("/applications"))
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirectTo", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
