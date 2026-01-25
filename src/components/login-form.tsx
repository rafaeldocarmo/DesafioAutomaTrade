'use client'

import { cn } from "~/server/lib/utils"
import { Button } from "~/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field"
import { Input } from "~/components/ui/input"
import Link from "next/link"
import LoginButtons from "./auth/login-buttons"
import z from "zod"

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
})

export type LoginInput = z.infer<typeof loginSchema>

type LoginFormProps = {
  onLogin: (data: LoginInput) => void
} & React.ComponentProps<"div">

export function LoginForm({
  onLogin,
  className,
  ...props
}: LoginFormProps) {

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault()

  const formData = new FormData(e.currentTarget)

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success) {
    console.log(parsed.error.flatten().fieldErrors)
    return
  }

  onLogin(parsed.data)
}


  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                />
              </Field>

              <Field>
                <Button type="submit">Login</Button>
                <LoginButtons />
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
