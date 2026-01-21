import { redirect } from 'next/navigation';
import React from 'react'
import LoginButtons from '~/components/auth/login-buttons';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import { getSession } from '~/server/lib/auth';

const LoginPage = async () => {

    const session = await getSession();

    if(session) redirect('/home')

  return (
    <div>
        <Card>
            <CardHeader>
                <CardTitle>Crie uma conta</CardTitle>
                <CardDescription>Usando o método de login que preferir.</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Card Content</p>
            </CardContent>
            <CardFooter>
                <LoginButtons />
            </CardFooter>
        </Card>
    </div>
  )
}

export default LoginPage;