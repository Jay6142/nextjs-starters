import Link from "next/link"
import { Zap, GitBranch, X } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Separator } from "@/components/ui/separator"

const resources = [
  { label: "문서", href: "#" },
  { label: "컴포넌트", href: "#showcase" },
  { label: "기술 스택", href: "#tech-stack" },
  { label: "시작하기", href: "#cta" },
]

const community = [
  { label: "GitHub", href: "https://github.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Discord", href: "#" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <Container>
        <div className="py-12">
          <div className="grid gap-8 sm:grid-cols-3">
            {/* 브랜드 */}
            <div className="flex flex-col gap-3">
              <Link href="/" className="flex items-center gap-2 font-bold">
                <Zap className="size-5 text-primary" />
                <span className="text-sm">Starter Kit</span>
              </Link>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Next.js, TypeScript, TailwindCSS, shadcn/ui로 구성된 모던 웹 스타터 킷입니다.
              </p>
            </div>

            {/* 리소스 */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Resources
              </p>
              <ul className="flex flex-col gap-2">
                {resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 커뮤니티 */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Community
              </p>
              <ul className="flex flex-col gap-2">
                {community.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © 2026 Starter Kit. MIT License.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="GitHub"
            >
              <GitBranch className="size-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Twitter"
            >
              <X className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
