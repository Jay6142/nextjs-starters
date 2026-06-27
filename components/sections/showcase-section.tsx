import { Bell, Check, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Container } from "@/components/layout/container"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20 bg-muted/20">
      <Container>
        <div className="flex flex-col gap-12">
          {/* 섹션 헤더 */}
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              컴포넌트 쇼케이스
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              shadcn/ui 컴포넌트를 기반으로 즉시 사용 가능한 UI 요소들입니다.
            </p>
          </div>

          <Tabs defaultValue="buttons" className="w-full">
            <TabsList className="mb-6 flex flex-wrap h-auto gap-1">
              <TabsTrigger value="buttons">버튼</TabsTrigger>
              <TabsTrigger value="badges">배지</TabsTrigger>
              <TabsTrigger value="inputs">입력</TabsTrigger>
              <TabsTrigger value="feedback">피드백</TabsTrigger>
              <TabsTrigger value="display">표시</TabsTrigger>
            </TabsList>

            {/* 버튼 */}
            <TabsContent value="buttons">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Button Variants</CardTitle>
                  <CardDescription className="text-xs">
                    다양한 스타일의 버튼 컴포넌트
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-3">
                  <Button>Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="link">Link</Button>
                  <Button disabled>Disabled</Button>
                  <Button size="sm">Small</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">
                    <Check />
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 배지 */}
            <TabsContent value="badges">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Badge Variants</CardTitle>
                  <CardDescription className="text-xs">
                    상태와 레이블을 표시하는 배지 컴포넌트
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-3">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 입력 */}
            <TabsContent value="inputs">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Input Components</CardTitle>
                  <CardDescription className="text-xs">
                    폼 입력 요소들
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 max-w-sm">
                  <div className="grid gap-1.5">
                    <Label htmlFor="demo-email">이메일</Label>
                    <Input
                      id="demo-email"
                      type="email"
                      placeholder="hello@example.com"
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="demo-disabled">비활성화</Label>
                    <Input
                      id="demo-disabled"
                      placeholder="disabled input"
                      disabled
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="demo-error">에러 상태</Label>
                    <Input
                      id="demo-error"
                      placeholder="invalid input"
                      aria-invalid
                    />
                    <p className="text-xs text-destructive">
                      올바른 값을 입력해주세요.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 피드백 */}
            <TabsContent value="feedback">
              <div className="flex flex-col gap-4">
                <Alert>
                  <Info className="size-4" />
                  <AlertTitle>안내</AlertTitle>
                  <AlertDescription className="text-xs">
                    이것은 기본 알림 메시지입니다. 사용자에게 정보를
                    전달합니다.
                  </AlertDescription>
                </Alert>
                <Alert variant="destructive">
                  <Bell className="size-4" />
                  <AlertTitle>오류 발생</AlertTitle>
                  <AlertDescription className="text-xs">
                    요청을 처리하는 중 오류가 발생했습니다. 다시 시도해주세요.
                  </AlertDescription>
                </Alert>
              </div>
            </TabsContent>

            {/* 표시 */}
            <TabsContent value="display">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* 아바타 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Avatar</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>SC</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>JK</AvatarFallback>
                    </Avatar>
                    <Avatar className="size-8">
                      <AvatarFallback className="text-xs">SM</AvatarFallback>
                    </Avatar>
                  </CardContent>
                </Card>

                {/* 스켈레톤 */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Skeleton</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <Skeleton className="size-9 rounded-full" />
                      <div className="flex flex-col gap-1.5">
                        <Skeleton className="h-3 w-32" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </div>
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-4/5" />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </Container>
    </section>
  )
}
