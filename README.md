# Next.js 스타터 킷

Next.js 16 + React 19 + Tailwind CSS v4 + shadcn/ui 기반의 모던 웹 개발 스타터 킷입니다.

## 📋 기술 스택

- **Next.js 16** - App Router 기반의 최신 프레임워크
- **React 19** - 최신 React with Canary features
- **TypeScript 5** - 엄격한 타입 안전성
- **Tailwind CSS v4** - CSS-first 유틸리티 프레임워크
- **shadcn/ui** - Radix UI 기반의 접근성 높은 컴포넌트 라이브러리
- **lucide-react** - 깔끔한 SVG 아이콘 라이브러리
- **next-themes** - 시스템 설정 연동 다크모드
- **sonner** - 아름다운 토스트 알림

## 🚀 빠른 시작

### 필수 요구사항
- Node.js v20.9 이상

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 시작
npm run dev
```

http://localhost:3000 에서 애플리케이션이 실행됩니다.

## 📁 프로젝트 구조

```
├── app/                    # Next.js App Router
│   ├── page.tsx           # 홈페이지
│   ├── layout.tsx         # 루트 레이아웃
│   ├── globals.css        # 전역 스타일
│   ├── docs/              # 문서 페이지
│   └── login/             # 로그인 페이지
├── components/
│   ├── ui/                # shadcn/ui 컴포넌트들
│   ├── layout/            # Header, Footer 레이아웃 컴포넌트
│   └── LoginForm.tsx      # 로그인 폼 컴포넌트
├── lib/
│   ├── utils.ts           # cn() 헬퍼 함수
│   └── constants.ts       # 사이트 설정, 네비게이션 항목 등
├── types/                 # TypeScript 타입 정의
├── public/                # 정적 자산
├── package.json           # 프로젝트 의존성
├── next.config.ts         # Next.js 설정
├── tsconfig.json          # TypeScript 설정
└── components.json        # shadcn/ui 설정
```

## 📜 사용 가능한 스크립트

```bash
# 개발 서버 시작 (Turbopack with HMR)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start

# ESLint 실행
npm run lint

# ESLint 자동 수정
npm run lint:fix
```

## 🎨 주요 기능

### 1. **Tailwind CSS v4**
- CSS-first 설정 방식 (tailwind.config 파일 불필요)
- oklch 색공간 기반의 풍부한 디자인 토큰
- CSS 변수를 통한 다크모드 지원

### 2. **shadcn/ui 컴포넌트**
이미 설치된 컴포넌트:
- Button, Badge, Card, Input, Label, Separator, Avatar
- Dropdown Menu, Sheet, Dialog

새로운 컴포넌트 추가:
```bash
npx shadcn@latest add [component-name]
```

### 3. **TypeScript 지원**
- Strict 모드 활성화
- `@/*` 경로 alias 사전 설정
- Route-aware 타입 헬퍼 자동 생성

### 4. **다크모드**
- next-themes로 구현
- 시스템 설정 자동 연동
- SSR hydration 안전

## 🔧 커스터마이징

### 색상 변경
`app/globals.css`의 `:root` 섹션에서 oklch 색상값을 변경하세요.

### 폰트 변경
`app/layout.tsx`에서 Google Fonts를 변경하세요.

### 사이트 설정
`lib/constants.ts`에서 `SITE_CONFIG`를 수정하세요.

## 📚 참고 자료

- [Next.js 문서](https://nextjs.org/docs)
- [React 문서](https://react.dev)
- [Tailwind CSS 문서](https://tailwindcss.com)
- [shadcn/ui 문서](https://ui.shadcn.com)

## 📄 라이센스

MIT License
