import type { Snapshot } from './types'

export const snapshots: Snapshot[] = [
  {
    slug: 'hubspot-crm',
    name: 'HubSpot CRM',
    developer: 'HubSpot',
    developerUrl: 'https://www.hubspot.com/products/crm',
    reviewStatus: 'published',
    amazonUrl: 'https://www.amazon.com',
    summary:
      'A free-to-start CRM that ties contacts, deals, and email into one pipeline view. Marketing and sales share one record of the customer.',
    problem:
      'Teams outgrow spreadsheets but cannot justify enterprise CRM cost or complexity.',
    forAudience:
      'SMB sales and marketing teams that want one shared customer view without a six-month implementation.',
    notFor:
      'Large enterprises with complex territory rules, heavy customization needs, or strict data residency requirements.',
    practitionerTake:
      'On Monday morning, a rep opens one screen, sees every touchpoint, and knows the next step without asking marketing for a lead history export.',
    categorySlugs: ['crm-core', 'marketing-automation'],
  },
  {
    slug: 'salesforce-sales-cloud',
    name: 'Salesforce Sales Cloud',
    developer: 'Salesforce',
    developerUrl: 'https://www.salesforce.com/products/sales-cloud/overview/',
    reviewStatus: 'in-progress',
    summary:
      'The category-defining sales CRM with deep customization, forecasting, and an enormous partner ecosystem.',
    problem:
      'Growing sales organizations need pipeline discipline, forecasting, and integrations that smaller tools cannot support.',
    forAudience:
      'Mid-market and enterprise sales teams with dedicated admins and budget for configuration.',
    notFor:
      'Teams that need something running in a week with no admin headcount.',
    practitionerTake:
      'Powerful when configured for how your team actually sells—not when deployed as a generic template everyone works around.',
    categorySlugs: ['crm-core', 'sales-engagement'],
  },
  {
    slug: 'outreach',
    name: 'Outreach',
    developer: 'Outreach',
    developerUrl: 'https://www.outreach.io/',
    reviewStatus: 'planned',
    summary:
      'Sales engagement platform for sequencing emails, calls, and tasks across a team with manager visibility.',
    problem:
      'Reps waste time deciding who to contact next and managers cannot see whether outreach is happening consistently.',
    forAudience:
      'B2B sales teams running structured outbound with multiple reps on shared playbooks.',
    notFor:
      'Inbound-only teams or organizations without a defined outreach motion.',
    practitionerTake:
      'The value is not more emails—it is making sure the right accounts get touched on schedule and managers can coach from real activity.',
    categorySlugs: ['sales-engagement'],
  },
]

export function getSnapshot(slug: string): Snapshot | undefined {
  return snapshots.find((s) => s.slug === slug)
}
