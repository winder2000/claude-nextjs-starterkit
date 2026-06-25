import { ArrowLeft, Book, Code2, Layers, Zap } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

export default function DocsPage() {
  return (
    <div className="flex flex-col">
      {/* ── 헤더 섹션 ─────────────────────────────────────────── */}
      <section className="border-b bg-muted/30 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <Button variant="ghost" size="sm" className="mb-6" asChild>
            <Link href="/">
              <ArrowLeft className="size-4" />
              홈으로 돌아가기
            </Link>
          </Button>
          <h1 className="text-4xl font-bold tracking-tight">문서</h1>
          <p className="mt-2 text-muted-foreground">
            프로젝트 시작하기 및 기술 가이드
          </p>
        </div>
      </section>

      {/* ── 주요 섹션 ─────────────────────────────────────────── */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* 시작하기 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Zap className="size-5 text-primary" />
                <div>
                  <CardTitle>시작하기</CardTitle>
                  <CardDescription>
                    프로젝트를 로컬 환경에서 실행하기
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">설치</h3>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>npm install</code>
                </pre>
              </div>
              <div>
                <h3 className="font-semibold mb-2">개발 서버 시작</h3>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>npm run dev</code>
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  http://localhost:3000 에서 서버가 실행됩니다.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">프로덕션 빌드</h3>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>npm run build && npm run start</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          {/* 기술 스택 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Layers className="size-5 text-primary" />
                <div>
                  <CardTitle>기술 스택</CardTitle>
                  <CardDescription>
                    프로젝트에 사용된 주요 기술들
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">프론트엔드</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Next.js 16</li>
                    <li>• React 19</li>
                    <li>• TypeScript 5</li>
                    <li>• Tailwind CSS v4</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">UI & 도구</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• shadcn/ui</li>
                    <li>• Radix UI</li>
                    <li>• lucide-react</li>
                    <li>• next-themes</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 폴더 구조 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Code2 className="size-5 text-primary" />
                <div>
                  <CardTitle>폴더 구조</CardTitle>
                  <CardDescription>
                    프로젝트의 디렉토리 레이아웃
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-xs">
                <code>{`project/
├── app/                    # App Router (파일 기반 라우팅)
│   ├── page.tsx           # 홈페이지
│   ├── layout.tsx         # 루트 레이아웃
│   ├── globals.css        # 전역 스타일
│   └── docs/              # 문서 페이지
├── components/
│   ├── ui/                # shadcn/ui 컴포넌트
│   ├── layout/            # Header, Footer 등
│   └── ...
├── lib/
│   ├── utils.ts           # cn() 헬퍼 함수
│   ├── constants.ts       # 상수 정의
│   └── ...
├── types/                 # TypeScript 타입 정의
├── public/                # 정적 자산
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts`}</code>
              </pre>
            </CardContent>
          </Card>

          {/* TypeScript 설정 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Book className="size-5 text-primary" />
                <div>
                  <CardTitle>TypeScript</CardTitle>
                  <CardDescription>
                    타입 안전성과 개발 경험
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                이 프로젝트는 TypeScript strict 모드를 사용합니다. 모든 타입을 명시적으로 지정해야 합니다.
              </p>
              <div>
                <h4 className="font-semibold text-sm mb-2">주요 설정</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Strict mode 활성화</li>
                  <li>• 명시적 타입 지정 필수</li>
                  <li>• JSX preserveValueImports 활성화</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* 스타일링 */}
          <Card>
            <CardHeader>
              <CardTitle>스타일링</CardTitle>
              <CardDescription>
                Tailwind CSS와 shadcn/ui 사용 방법
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2">Tailwind CSS v4</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  PostCSS 기반의 최신 설정으로 CSS 변수를 통한 다크모드를 지원합니다.
                </p>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{'<div className="flex items-center gap-2">'}</code>
                </pre>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">클래스 병합</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  <code className="bg-muted px-2 py-1 rounded">cn()</code> 헬퍼 함수를 사용하여 클래스를 병합합니다.
                </p>
                <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                  <code>{'cn("px-2", "py-1", className)'}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          {/* 외부 리소스 */}
          <Card>
            <CardHeader>
              <CardTitle>외부 리소스</CardTitle>
              <CardDescription>
                더 많은 정보를 얻을 수 있는 링크
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-primary hover:underline"
                >
                  → Next.js 공식 문서
                </a>
                <a
                  href="https://react.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-primary hover:underline"
                >
                  → React 공식 문서
                </a>
                <a
                  href="https://ui.shadcn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-primary hover:underline"
                >
                  → shadcn/ui 컴포넌트
                </a>
                <a
                  href="https://tailwindcss.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-primary hover:underline"
                >
                  → Tailwind CSS 공식 문서
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
