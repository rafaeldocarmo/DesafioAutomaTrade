import { redirect } from 'next/navigation';
import React from 'react'
import { getSession } from '~/server/lib/auth';
import UsersPageContent from './_ui/users-page-content';


const Home = async () => {

    const session = await getSession()

    if(!session) redirect('/login')

  return <UsersPageContent />
}

export default Home;