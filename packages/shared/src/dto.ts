import type { Role } from './roles'

/** Every successful REST response is wrapped in this shape by the API. */
export interface Envelope<T> {
  data: T
  meta?: Record<string, unknown>
}

export interface ErrorEnvelope {
  error: {
    statusCode: number
    message: string | string[]
    error?: string
  }
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface MeDto {
  id: string
  email: string
  name: string
  role: Role
}

export interface LoginResponse extends AuthTokens {
  user: MeDto
}

export interface JwtClaims {
  sub: string
  email: string
  name: string
  role: Role
  iat?: number
  exp?: number
}

export type RequisitionStatus = 'active' | 'paused'

export interface RequisitionDto {
  id: string
  title: string
  description: string
  status: RequisitionStatus
  shortlisted: number
  ownerName: string
  iconKey: string
  tintKey: string
  createdAt: string
}

export interface CandidateDto {
  id: string
  name: string
  title: string
  tintKey: string
  createdAt: string
}

export interface ArtisanExperienceItem {
  period: string
  title: string
  body: string
}

export interface ArtisanDto {
  id: string
  slug: string
  name: string
  /** Professional headline, e.g. "Frontend Architect", "Furniture Maker". */
  title: string
  /** Broad discipline, e.g. "Engineering", "Design", "Craft". */
  discipline: string
  location: string
  bio: string
  photoUrl: string
  badgeId: string
  available: boolean
  skills: string[]
  experience: ArtisanExperienceItem[]
}

export interface DashboardStatsDto {
  activeTalentPools: number
  candidatesTracked: number
  searchQueriesRun: number
  outreachInitiated: number
  candidateGrowthTotal: number
  candidateGrowthChangePct: number
  /** Weekly profile-count series for the growth chart. */
  candidateGrowthSeries: number[]
}
