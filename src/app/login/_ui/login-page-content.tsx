'use client'

import { redirect } from "next/navigation"
import { useTransition } from "react"
import { toast } from "sonner"
import { Loading } from "~/components/loading"
import { LoginForm, type LoginInput } from "~/components/login-form"
import { authClient } from "~/server/lib/client"

export const LoginPageContent = () => {
  const [isPending, startTransition] = useTransition()

  function handleLogin(data: LoginInput) {
    startTransition(async () => {
      const { error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
        callbackURL: "/dashboard/home",
        rememberMe: false,
      })

      if (error) {
        toast.error(`Erro '${error.code}' ao logar.`, {
          position: "top-right",
        })
        return
      }

      toast.success("Usuário logado com sucesso.", {
        position: "top-right",
      })
      
    })
  }

  return (
    <>
      {isPending && <Loading />}

      <main className="flex min-h-screen items-center justify-center bg-linear-to-r from-cyan-500 to-cyan-100">
        <LoginForm onLogin={handleLogin} className="w-100" />
      </main>
    </>
  )
}
