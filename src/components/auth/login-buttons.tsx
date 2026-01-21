"use client"
import { FaGithub } from "react-icons/fa"
import { Button } from "../ui/button"
import { authClient } from "~/server/lib/client"

function LoginButtons() {

    const signinWithGithub = async () => await authClient.signIn.social({
        callbackURL: "/home",
        provider: "github"
    })

  return (
    <div>
        <Button variant='outline' onClick={signinWithGithub}>
            <FaGithub />
            Github
        </Button>
    </div>
  )
}

export default LoginButtons