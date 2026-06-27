import Link from "next/link"
import { ArrowRight, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/container"

const steps = [
  {
    step: "1",
    command: "git clone https://github.com/your-repo/nextjs-starter-kit",
    comment: "# 저장소 클론",
  },
  {
    step: "2",
    command: "npm install",
    comment: "# 의존성 설치",
  },
  {
    step: "3",
    command: "npm run dev",
    comment: "# 개발 서버 시작",
  },
]

export function CtaSection() {
  return (
    <section id="cta" className="py-20">
      <Container>
        <div className="flex flex-col items-center gap-12">
          {/* 헤드라인 */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              지금 바로 시작하세요
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              3단계만으로 모던 웹 개발 환경을 구성할 수 있습니다.
              설정에 시간을 낭비하지 말고 바로 개발을 시작하세요.
            </p>
          </div>

          {/* 터미널 코드 블록 */}
          <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-zinc-950 shadow-xl dark:border-zinc-800">
            {/* 터미널 헤더 */}
            <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="size-3 rounded-full bg-red-500/80" />
                <div className="size-3 rounded-full bg-yellow-500/80" />
                <div className="size-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <Terminal className="size-3 text-zinc-400" />
                <span className="text-xs text-zinc-400">bash</span>
              </div>
            </div>

            {/* 터미널 본문 */}
            <div className="flex flex-col gap-4 p-6 font-mono text-sm">
              {steps.map((item) => (
                <div key={item.step} className="flex flex-col gap-1">
                  <span className="text-xs text-zinc-500">{item.comment}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400 select-none">$</span>
                    <span className="text-zinc-100">{item.command}</span>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2 mt-1">
                <span className="text-green-400 select-none">✓</span>
                <span className="text-zinc-400 text-xs">
                  Ready on http://localhost:3000
                </span>
              </div>
            </div>
          </div>

          {/* CTA 버튼 */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild className="h-10 px-6">
              <Link href="/">
                시작하기
                <ArrowRight className="ml-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-10 px-6">
              <a href="#features">기능 살펴보기</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
