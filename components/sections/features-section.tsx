import {
  Zap,
  Shield,
  Palette,
  Moon,
  Monitor,
  CheckCircle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/layout/container"

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description:
      "App Router와 서버 컴포넌트로 최적화된 빌드. 핫 리로드와 빠른 Turbopack으로 개발 속도를 극대화합니다.",
  },
  {
    icon: Shield,
    title: "타입 안전성",
    description:
      "TypeScript strict 모드와 Zod 스키마 검증으로 런타임 에러를 컴파일 타임에 잡아냅니다.",
  },
  {
    icon: Palette,
    title: "아름다운 UI",
    description:
      "shadcn/ui와 Tailwind CSS v4로 일관된 디자인 시스템. CSS 변수 기반으로 쉽게 커스터마이즈할 수 있습니다.",
  },
  {
    icon: Moon,
    title: "다크 모드",
    description:
      "next-themes를 활용한 SSR-safe 다크/라이트 모드. 시스템 설정을 자동으로 감지합니다.",
  },
  {
    icon: Monitor,
    title: "반응형 디자인",
    description:
      "모바일 퍼스트 접근 방식. 모든 화면 크기에서 완벽하게 작동하는 레이아웃을 제공합니다.",
  },
  {
    icon: CheckCircle,
    title: "폼 & 검증",
    description:
      "react-hook-form과 Zod의 조합으로 성능 최적화된 폼 처리. 실시간 유효성 검사를 지원합니다.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <Container>
        <div className="flex flex-col gap-12">
          {/* 섹션 헤더 */}
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              왜 이 스타터 킷을 사용해야 할까요?
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              프로덕션 환경에서 검증된 기술 스택과 베스트 프랙티스를 기반으로
              구성되었습니다.
            </p>
          </div>

          {/* 피처 그리드 */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.title}
                  className="border-border/60 transition-shadow hover:shadow-md"
                >
                  <CardHeader className="pb-3">
                    <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="size-4 text-primary" />
                    </div>
                    <CardTitle className="text-sm font-semibold">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
