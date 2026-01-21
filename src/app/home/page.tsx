import { redirect } from 'next/navigation';
import React from 'react'
import { SignoutButton } from '~/components/auth/signout-button';
import { getSession } from '~/server/lib/auth';

const Home = async () => {

    const session = await getSession()

    if(!session) redirect('/login')
  return (
    <div>
        Home

        <SignoutButton />
    </div>
  )
}

export default Home;