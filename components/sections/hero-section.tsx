import Link from "next/link"
import { ArrowRight, GitBranch, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/layout/container"

const techBadges = [
  "Next.js 16",
  "TypeScript",
  "Tailwind v4",
  "shadcn/ui",
  "lucide-react",
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* 배경 그라디언트 */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <Container>
        <div className="flex flex-col items-center gap-8 text-center">
          {/* 공지 배지 */}
          <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs">
            <Sparkles className="size-3" />
            v1.0 출시 — 지금 바로 시작하세요
          </Badge>

          {/* 타이틀 */}
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              모던 웹 개발을 위한{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                완벽한 스타터 킷
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
              Next.js App Router, TypeScript, TailwindCSS, shadcn/ui를 결합한
              프로덕션 레디 스타터 킷입니다.
              <br className="hidden sm:block" />
              바로 복사하고 즉시 개발을 시작하세요.
            </p>
          </div>

          {/* 기술 스택 배지 */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {techBadges.map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          {/* CTA 버튼 */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild className="h-10 px-6">
              <Link href="#cta">
                시작하기
                <ArrowRight className="ml-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-10 px-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitBranch className="mr-1" />
                GitHub 보기
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
