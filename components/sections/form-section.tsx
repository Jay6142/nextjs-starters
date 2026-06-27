"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Container } from "@/components/layout/container"
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact"

export function FormSection() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  })

  function onSubmit(values: ContactFormValues) {
    toast.success("메시지가 전송되었습니다!", {
      description: `${values.name}님, 감사합니다. 빠른 시일 내에 연락드리겠습니다.`,
    })
    form.reset()
  }

  return (
    <section id="form" className="py-20">
      <Container>
        <div className="flex flex-col gap-12">
          {/* 섹션 헤더 */}
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              폼 & 유효성 검사
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground">
              react-hook-form + Zod 조합으로 성능 최적화된 폼 예제입니다.
              실시간 유효성 검사를 확인해보세요.
            </p>
          </div>

          {/* 폼 카드 */}
          <div className="mx-auto w-full max-w-lg">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">문의 폼 예제</CardTitle>
                <CardDescription className="text-xs">
                  빈 폼을 제출하면 에러 메시지를, 올바른 값으로 제출하면
                  성공 토스트를 확인할 수 있습니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-4"
                  >
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>이름</FormLabel>
                          <FormControl>
                            <Input placeholder="홍길동" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>이메일</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="hello@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            답변을 받으실 이메일 주소를 입력해주세요.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>메시지</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="문의 내용을 입력해주세요. (최소 10자)"
                              className="min-h-24 resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={form.formState.isSubmitting}
                    >
                      <Send className="mr-1" />
                      메시지 전송
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  )
}
