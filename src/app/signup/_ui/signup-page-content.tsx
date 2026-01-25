'use client'

import { redirect } from "next/navigation"
import { useTransition } from "react"
import { toast } from "sonner"
import { Loading } from "~/components/loading"
import { SignupForm, type SignupInput } from "~/components/signup-form"
import { authClient } from "~/server/lib/client"

export default function SignupPageContent() {
  const [isPending, startTransition] = useTransition()

  function handleSignup(data: SignupInput) {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    startTransition(async () => {
      const { error } = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: data.name,
        callbackURL: "/login",
      })

      if (error) {
        toast.error(`Erro '${error.code}' ao criar usuário.`, {
          position: "top-right",
        })
        return
      }

      toast.success("Usuário criado com sucesso.", {
        position: "top-right",
      })
      redirect('/login')
    })
  }

  return (
    <>
      {isPending && <Loading />}

      <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm">
          <SignupForm onSignup={handleSignup} />
        </div>
      </div>
    </>
  )
}
