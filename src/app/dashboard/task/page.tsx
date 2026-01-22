import { redirect } from 'next/navigation';
import React from 'react'
import { getSession } from '~/server/lib/auth';
import TaskPageContent from './_ui/task-page-content';


const Home = async () => {

    const session = await getSession()

    if(!session) redirect('/login')

  return <TaskPageContent />
}

export default Home;