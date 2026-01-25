'use client'

import Link from "next/link";
import { Button } from "~/components/ui/button";
import SignupPage from "../signup/page";



export const LadingPageContext = () => {

  
  return (
    <main className="flex min-h-screen items-center justify-center 
        bg-linear-to-r from-cyan-500 to-cyan-100">

      <SignupPage />
      {/* <div className="flex flex-col items-center gap-6 rounded-2xl border bg-card p-10 shadow-lg">
        <h1 className="text-3xl font-bold">Bem-vindo 👋</h1>

        <p className="text-center text-muted-foreground">
          Faça login para continuar e acessar a aplicação.
        </p>

        <Link href="/login">
          <Button size="lg" className="w-full">
            Login
          </Button>
        </Link>
      </div> */}
    </main>
  )
}
