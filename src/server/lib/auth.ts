import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "~/server/db"; // your drizzle instance
import { env } from "~/env"
import { headers } from "next/headers";
import { sendEmail } from "~/email/send-email";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "mysql", // or "mysql", "sqlite"
    }),
    pages:{
        signIn: '/login'
    },
    // emailVerification: {
    //     sendVerificationEmail: async ({ url, user }) => {
    //         await sendEmail(url, user)
    //     },
    // },
    emailAndPassword: {
    	enabled: true,
        autoSignIn: false,
        requireEmailVerification: false,
    },
    socialProviders: { 
        github: { 
            clientId: env.BETTER_AUTH_GITHUB_CLIENT_ID, 
            clientSecret: env.BETTER_AUTH_GITHUB_CLIENT_SECRET, 
        }, 
    }, 
});

export const getSession = async () => auth.api.getSession({
    headers: await headers(),
})