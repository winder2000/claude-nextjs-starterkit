import {
  Layers,
  Zap,
  Palette,
  Moon,
  Code2,
  Package,
} from "lucide-react"
import type { NavItem, SiteConfig, FeatureItem, TechItem } from "@/types"

export const SITE_CONFIG: SiteConfig = {
  name: "NextStarter",
  description: "Next.js 16 + React 19 + Tailwind CSS v4 + shadcn/ui 기반의 모던 웹 스타터킷",
  url: "https://github.com/winder2000/claude-nextjs-starterkit",
}

export const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "기능", href: "/#features" },
  { label: "기술 스택", href: "/#tech-stack" },
  { label: "문서", href: "/docs" },
  { label: "로그인", href: "/login" },
]

export const FEATURES: FeatureItem[] = [
  {
    icon: Zap,
    title: "Next.js 16 App Router",
    description: "최신 App Router 기반의 파일 시스템 라우팅. 서버 컴포넌트와 스트리밍을 기본 지원합니다.",
  },
  {
    icon: Code2,
    title: "TypeScript",
    description: "엄격한 타입 안전성으로 런타임 오류를 사전에 방지하고 개발 생산성을 높입니다.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "CSS-first 설정 방식의 최신 Tailwind. oklch 색공간 기반의 풍부한 디자인 토큰을 제공합니다.",
  },
  {
    icon: Layers,
    title: "shadcn/ui",
    description: "Radix UI 기반의 접근성 높은 컴포넌트. 코드를 직접 소유하여 자유롭게 커스터마이징하세요.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description: "next-themes로 구현된 시스템 설정 연동 다크모드. SSR hydration 문제 없이 즉시 동작합니다.",
  },
  {
    icon: Package,
    title: "검증된 라이브러리",
    description: "sonner 토스트, lucide-react 아이콘 등 실무에서 검증된 라이브러리들을 사전 통합했습니다.",
  },
]

export const TECH_ITEMS: TechItem[] = [
  { name: "Next.js", version: "v16" },
  { name: "React", version: "v19" },
  { name: "TypeScript", version: "v5" },
  { name: "Tailwind CSS", version: "v4" },
  { name: "shadcn/ui" },
  { name: "Radix UI" },
  { name: "lucide-react" },
  { name: "next-themes" },
  { name: "sonner" },
]
