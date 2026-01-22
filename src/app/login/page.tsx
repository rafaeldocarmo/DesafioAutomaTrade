import { redirect } from 'next/navigation';

import { getSession } from '~/server/lib/auth';
import { LoginPageContent } from './_ui/login-page-content';

const LoginPage = async () => {

    const session = await getSession();

    if(session) redirect('/dashboard/home')

  return <LoginPageContent />
}

export default LoginPage;