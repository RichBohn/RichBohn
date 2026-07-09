export type ReviewStatus = 'published' | 'in-progress' | 'planned'

export interface Snapshot {
  slug: string
  name: string
  developer: string
  developerUrl: string
  reviewStatus: ReviewStatus
  amazonUrl?: string
  summary: string
  problem: string
  forAudience: string
  notFor: string
  practitionerTake: string
  categorySlugs: string[]
}

export interface Solution {
  snapshotSlug: string
  developerUrl: string
}

export interface Category {
  slug: string
  name: string
  problem: string
  whoFeelsThis: string
  solutions: Solution[]
}
