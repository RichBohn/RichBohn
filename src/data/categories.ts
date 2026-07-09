import type { Category } from './types'
import { getSnapshot, snapshots } from './snapshots'

export const categories: Category[] = [
  {
    slug: 'crm-core',
    name: 'CRM Core',
    problem:
      'Sales teams need one trusted record of every account, contact, and deal—not scattered notes, inboxes, and spreadsheets.',
    whoFeelsThis:
      'VPs of Sales who cannot answer "where is this deal?" without three Slack messages.',
    solutions: [
      { snapshotSlug: 'hubspot-crm', developerUrl: 'https://www.hubspot.com/products/crm' },
      { snapshotSlug: 'salesforce-sales-cloud', developerUrl: 'https://www.salesforce.com/products/sales-cloud/overview/' },
    ],
  },
  {
    slug: 'sales-engagement',
    name: 'Sales Engagement',
    problem:
      'Outbound reps need a system that tells them who to work next and proves to managers that outreach is happening.',
    whoFeelsThis:
      'Sales managers watching quota slip while reps say they are "busy" but activity is invisible.',
    solutions: [
      { snapshotSlug: 'outreach', developerUrl: 'https://www.outreach.io/' },
      { snapshotSlug: 'salesforce-sales-cloud', developerUrl: 'https://www.salesforce.com/products/sales-cloud/overview/' },
    ],
  },
  {
    slug: 'marketing-automation',
    name: 'Marketing Automation',
    problem:
      'Marketing generates leads but sales cannot see what those prospects did before the first call.',
    whoFeelsThis:
      'Marketing leaders tired of hearing "these leads are garbage" when sales never saw the nurture history.',
    solutions: [
      { snapshotSlug: 'hubspot-crm', developerUrl: 'https://www.hubspot.com/products/crm' },
    ],
  },
  {
    slug: 'customer-service',
    name: 'Customer Service',
    problem:
      'Support agents answer the same question twice because they cannot see what sales promised or what marketing sent.',
    whoFeelsThis:
      'Customer success leaders watching churn rise when handoffs between teams break down.',
    solutions: [],
  },
]

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getSnapshotName(slug: string): string {
  return getSnapshot(slug)?.name ?? slug
}

export function reviewStatusLabel(status: string): string {
  switch (status) {
    case 'published':
      return 'Review published'
    case 'in-progress':
      return 'Review in progress'
    default:
      return 'Review planned'
  }
}

export const topCategories = categories.slice(0, 3)

export { snapshots }
