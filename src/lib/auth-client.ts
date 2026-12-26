import { createAuthClient } from 'better-auth/react'
import type { auth } from '@/lib/auth'

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
})

export const { signIn, signOut, signUp, useSession } = authClient

export type Sessionn = typeof auth.$Infer.Session
export type User = typeof auth.$Infer.Session.user
