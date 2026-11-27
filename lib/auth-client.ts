import { createAuthClient } from "better-auth/react"

// Same-origin by default: Next.js proxies /api/auth to the BetterAuth handler.
// Set NEXT_PUBLIC_BETTER_AUTH_URL when the auth server lives on another origin.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
})

export const { signIn, signUp, signOut, useSession } = authClient
