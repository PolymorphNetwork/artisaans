export const ROLES = ['admin', 'business', 'artisan'] as const

export type Role = (typeof ROLES)[number]

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' && (ROLES as readonly string[]).includes(value)
}

/** Landing route for each role after login. */
export const ROLE_HOME: Record<Role, string> = {
  admin: '/admin',
  business: '/dashboard',
  artisan: '/home',
}
