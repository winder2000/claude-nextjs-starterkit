import Link from "next/link"
import { ArrowRight, Globe, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { FEATURES, TECH_ITEMS, SITE_CONFIG } from "@/lib/constants"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── Hero 섹션 ─────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:py-32">
        {/* 배경 그리드 패턴 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]"
        />

        <Badge variant="outline" className="mb-4 gap-1.5">
          <span className="size-1.5 rounded-full bg-green-500" />
          Next.js 16 + React 19 + Tailwind CSS v4
        </Badge>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          빠른 웹 개발을 위한{" "}
          <span className="text-muted-foreground">모던 스타터킷</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {SITE_CONFIG.description}. 필수 컴포넌트와 레이아웃이 모두 준비되어 있어
          아이디어 구현에만 집중할 수 있습니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/#features">
              시작하기
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={SITE_CONFIG.url} target="_blank" rel="noopener noreferrer">
              <Globe className="size-4" />
              GitHub 보기
            </a>
          </Button>
        </div>
      </section>

      {/* ── Features 섹션 ─────────────────────────────────────── */}
      <section id="features" className="bg-muted/30 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Badge variant="secondary" className="mb-3">기능</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              개발을 빠르게 시작하는 모든 것
            </h2>
            <p className="mt-3 text-muted-foreground">
              실무에서 검증된 기술 스택과 컴포넌트로 구성되어 있습니다.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="size-5 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack 섹션 ───────────────────────────────────── */}
      <section id="tech-stack" className="px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <Badge variant="secondary" className="mb-3">기술 스택</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            실무 검증 기술 조합
          </h2>
          <p className="mt-3 text-muted-foreground">
            신뢰할 수 있는 오픈소스 라이브러리만을 선별했습니다.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {TECH_ITEMS.map((tech) => (
              <Badge key={tech.name} variant="outline" className="h-7 px-3 text-sm">
                {tech.name}
                {tech.version && (
                  <span className="ml-1 text-muted-foreground">{tech.version}</span>
                )}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner 섹션 ───────────────────────────────────── */}
      <section className="bg-primary px-4 py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            지금 바로 시작하세요
          </h2>
          <p className="mt-4 text-primary-foreground/70">
            스타터킷을 포크하고 나만의 프로젝트를 만들어보세요.
            설정에 시간을 낭비하지 말고 아이디어 구현에 집중하세요.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" variant="secondary" asChild>
              <a href={SITE_CONFIG.url} target="_blank" rel="noopener noreferrer">
                <Globe className="size-4" />
                GitHub에서 시작하기
              </a>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">
                문서 보기
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
