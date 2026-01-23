import { redirect } from 'next/navigation';
import React from 'react'
import { getSession } from '~/server/lib/auth';
import DashboardContent from './_ui/home-page-content'
import { UserProfileCard } from './_ui/user-profile-card';


const Home = async () => {

    const session = await getSession()

    if(!session) redirect('/login')
  return (
    <div>
        
        <DashboardContent />

    </div>
  )
}

export default Home;