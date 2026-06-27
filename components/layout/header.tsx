"use client"

import Link from "next/link"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Zap, Moon, Sun, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/container"
import { MobileMenu } from "@/components/layout/mobile-menu"

const navLinks = [
  { label: "홈", href: "/" },
  { label: "컴포넌트", href: "#showcase" },
  { label: "기술 스택", href: "#tech-stack" },
  { label: "시작하기", href: "#cta" },
]

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <Container>
        <div className="flex h-14 items-center justify-between">
          {/* 로고 */}
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Zap className="size-5 text-primary" />
            <span className="text-sm">Starter Kit</span>
          </Link>

          {/* 데스크탑 내비게이션 */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* 우측 액션 */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <GitBranch />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="테마 전환"
            >
              {mounted ? (
                theme === "dark" ? <Sun /> : <Moon />
              ) : (
                <Moon />
              )}
            </Button>
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  )
}
