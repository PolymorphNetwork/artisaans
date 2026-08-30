/** Server-side environment access with dev-friendly fallbacks. */
export const env = {
  API_URL: process.env.API_URL ?? 'http://localhost:4000',
  AUTH_JWT_SECRET: process.env.AUTH_JWT_SECRET ?? 'devsecret_change_me',
  SESSION_COOKIE: process.env.SESSION_COOKIE ?? 'artisaans_session',
  REFRESH_COOKIE: process.env.REFRESH_COOKIE ?? 'artisaans_refresh',
}

export const ACCESS_MAX_AGE = 60 * 15 // 15 minutes
export const REFRESH_MAX_AGE = 60 * 60 * 24 * 7 // 7 days
