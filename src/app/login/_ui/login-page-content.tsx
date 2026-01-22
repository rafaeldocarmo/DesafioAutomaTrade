'use client'

import LoginButtons from '~/components/auth/login-buttons';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"

export const LoginPageContent = () => {
  return (
    
    <main className="flex min-h-screen items-center justify-center 
        bg-linear-to-r from-cyan-500 to-cyan-100">
        <Card className='w-100'>
            <CardHeader>
                <CardTitle>Crie uma conta</CardTitle>
                <CardDescription>Usando o método de login que preferir.</CardDescription>
            </CardHeader>
            
            <CardFooter>
                <LoginButtons />
            </CardFooter>
        </Card>
    </main>
  )
}
