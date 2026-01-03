# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 常用命令

```bash
pnpm dev          # 启动开发服务器 (localhost:3000)
pnpm build        # 生产构建
pnpm lint         # ESLint 检查
```

## 技术栈

- **Next.js 16** + App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** - 认证 + PostgreSQL 数据库
- **pnpm** - 包管理器

## 项目架构

### 路由结构 (src/app/)
- `(auth)/` - 认证页面 (login, register)，无 Header/Footer
- `(main)/` - 公共页面 (首页, 宠物列表/详情)，包含 Header + Footer
- `dashboard/` - 用户中心 (需登录)，包含侧边栏导航
- `auth/callback/` 和 `auth/confirm/` - Supabase OAuth 回调处理

### Supabase 客户端

```typescript
// 浏览器端（Client Components）
import { createClient } from "@/lib/supabase/client";

// 服务端（Server Components, Server Actions, Route Handlers）
import { createClient } from "@/lib/supabase/server";
```

### Server Actions 模式
每个需要数据变更的路由或组件目录下有 `actions.ts` 文件，使用 `"use server"` 指令：
- `src/app/(auth)/login/actions.ts`
- `src/app/dashboard/actions.ts`
- `src/components/applications/actions.ts`

### 认证 & 路由保护
- Middleware (`middleware.ts`) 自动刷新 Supabase 会话
- `/dashboard`, `/my-pets`, `/applications` 路由受保护，未登录自动跳转 `/login`

## 数据库结构 (Supabase)

| 表名 | 说明 |
|------|------|
| profiles | 用户资料 |
| pets | 宠物信息 |
| adoption_applications | 领养申请 |
| favorites | 用户收藏 |
| messages | 系统消息 |
| success_stories | 成功领养故事 |

类型定义：`src/types/database.ts`

## 组件组织

- `src/components/ui/` - 基础 UI 组件 (shadcn/ui 风格)
- `src/components/layout/` - 布局组件 (Header, Footer, Sidebar)
- `src/components/auth/` - 认证表单组件
- `src/components/pets/` - 宠物相关组件 (卡片, 表单, 筛选器)
- `src/components/applications/` - 领养申请组件

## 环境变量

需要在 `.env.local` 中配置：
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
