"use client"
import { FaGithub, FaGoogle } from "react-icons/fa"
import { Button } from "../ui/button"
import { authClient } from "~/server/lib/client"

function LoginButtons() {

    const signinWithGithub = async () => await authClient.signIn.social({
        callbackURL: "/home",
        provider: "github"
    })

  return (
    <div className="grid grid-cols-2 gap-2 w-100">
        <Button variant='outline' onClick={signinWithGithub}>
            <FaGithub />
            Github
        </Button>
        <Button variant='outline' onClick={signinWithGithub}>
            <FaGoogle />
            Google
        </Button>
    </div>
  )
}

export default LoginButtons