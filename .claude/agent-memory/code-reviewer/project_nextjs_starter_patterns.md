---
name: project-nextjs-starter-patterns
description: Next.js starter kit 프로젝트 코딩 패턴, 주요 발견 이슈, 아키텍처 결정 사항
metadata:
  type: project
---

Next.js 16 기반 스타터 킷 프로젝트 (claude-nextjs-starters). 주요 특징:

- Tailwind CSS v4 (CSS-first, `@theme inline` 방식으로 디자인 토큰 선언)
- shadcn/ui 컴포넌트 (`radix-ui` 패키지 직접 사용, `@radix-ui/*` 분리 패키지가 아님)
- next-themes로 SSR-safe 다크모드 관리 (`defaultTheme="system"`, `enableSystem`)
- react-hook-form + @hookform/resolvers(v5) + Zod v4 조합 (중요: resolvers v5는 Zod v4와 호환)
- lucide-react로 아이콘 통일 (lucide 패키지도 설치되어 있으나 미사용 — 제거 권장)
- Geist 폰트가 layout.tsx에서 로드되지만 globals.css에서 `--font-geist-sans` 변수가 소비되지 않음 (비효율)

**Why:** 스타터 킷 용도로 빠른 개발 환경 구성이 목적
**How to apply:** 코드 리뷰 시 위 스택 버전 특성(Tailwind v4 CSS-first, resolvers v5 API 변경 등) 고려할 것
