import { redirect } from 'next/navigation';
import React from 'react'
import { SignoutButton } from '~/components/auth/signout-button';
import { getSession } from '~/server/lib/auth';
import PostsPage from '../_components/post';
import DashboardContent from './_ui/home-page-content'


const Home = async () => {

    const session = await getSession()

    if(!session) redirect('/login')
  return (
    <div>
        <DashboardContent />
        {/* Home
        <PostsPage />
        <SignoutButton /> */}

    </div>
  )
}

export default Home;