import { db } from '@yumio/database';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { twoFactor } from 'better-auth/plugins';

type AuthConfig = Parameters<typeof betterAuth>[0];

const authConfig: AuthConfig = {
  appName: 'Personal Agent',
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  plugins: [twoFactor({})],
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
};
export const auth = betterAuth(authConfig);

export type Auth = typeof auth;