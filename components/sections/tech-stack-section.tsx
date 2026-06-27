import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/layout/container"

const stack = [
  {
    name: "Next.js",
    version: "16.x",
    description: "App Router, Server Components, Streaming을 지원하는 React 프레임워크.",
    tags: ["Framework", "SSR", "RSC"],
  },
  {
    name: "TypeScript",
    version: "5.x",
    description: "정적 타입 시스템으로 버그를 컴파일 타임에 잡고 IDE 자동완성을 강화합니다.",
    tags: ["언어", "타입 안전성"],
  },
  {
    name: "Tailwind CSS",
    version: "4.x",
    description: "CSS-first 설정, PostCSS 기반. @theme 인라인으로 디자인 토큰을 직접 선언합니다.",
    tags: ["스타일링", "유틸리티"],
  },
  {
    name: "shadcn/ui",
    version: "4.10",
    description: "복사 붙여넣기 방식의 접근성 높은 컴포넌트. Radix UI 기반으로 커스터마이즈가 쉽습니다.",
    tags: ["UI 컴포넌트", "Radix UI"],
  },
  {
    name: "lucide-react",
    version: "최신",
    description: "React를 위한 600개 이상의 일관된 SVG 아이콘 라이브러리.",
    tags: ["아이콘", "SVG"],
  },
  {
    name: "react-hook-form",
    version: "7.x",
    description: "비제어 컴포넌트 방식으로 리렌더를 최소화한 고성능 폼 관리 라이브러리.",
    tags: ["폼", "성능"],
  },
  {
    name: "Zod",
    version: "3.x",
    description: "TypeScript-first 스키마 선언 및 검증 라이브러리. 런타임 타입 안전성을 보장합니다.",
    tags: ["검증", "스키마"],
  },
  {
    name: "sonner",
    version: "최신",
    description: "shadcn 창작자가 만든 경량 Toast 알림 라이브러리. 애니메이션과 스타일이 세련됩니다.",
    tags: ["알림", "Toast"],
  },
  {
    name: "next-themes",
    version: "최신",
    description: "SSR-safe 다크/라이트 모드 관리. 시스템 테마 자동 감지를 지원합니다.",
    tags: ["테마", "다크 모드"],
  },
]

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-20 bg-muted/20">
      <Container>
        <div className="flex flex-col gap-12">
          {/* 섹션 헤더 */}
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              기술 스택
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              검증된 라이브러리만을 선별하여 구성했습니다. 바퀴를 재발명하지 않습니다.
            </p>
          </div>

          {/* 스택 그리드 */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map((item) => (
              <Card key={item.name} className="border-border/60">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-sm font-semibold">
                      {item.name}
                    </CardTitle>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {item.version}
                    </span>
                  </div>
                  <CardDescription className="text-xs leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-[10px] px-1.5 py-0"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
