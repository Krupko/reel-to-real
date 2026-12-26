import { betterAuth, BetterAuthOptions } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { nextCookies } from 'better-auth/next-js'
import { db } from '@/db'
import * as schema from '@/db/schema'

export const authOptions = {
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,

  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  // emailVerification: {
  //   sendOnSignUp: true,
  //   sendVerificationEmail: async ({ user, url }) => {
  //     // интеграция с Resend
  //     const res = await fetch('https://api.resend.com/emails', {
  //       method: 'POST',
  //
  //       headers: {
  //         Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
  //         'Content-Type': 'application/json',
  //       },
  //
  //       body: JSON.stringify({
  //         from: process.env.RESEND_FROM_EMAIL!,
  //         to: user.email,
  //         subject: 'Подтвердите ваш email',
  //         html: `<p>Нажмите на ссылку для подтверждения: <a href="${url}">${url}</a></p>`,
  //       }),
  //     });
  //
  //     if (!res.ok) {
  //       throw new Error('Не удалось отправить письмо с подтверждунием');
  //     }
  //   },
  // },

  plugins: [nextCookies()],
} satisfies BetterAuthOptions

export const auth = betterAuth(authOptions)
