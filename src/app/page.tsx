import { getSession } from "~/server/lib/auth";
import { redirect } from "next/navigation";
import { LadingPageContext } from './_ui/lading-page-contents';

export default async function LoginPage() {

  const session = await getSession();

  if(session) redirect('/dashboard/home')

  return <LadingPageContext />
}
