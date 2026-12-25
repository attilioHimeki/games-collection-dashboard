export type ListingKind = 'game' | 'console'

export type ListingRow = {
  id: string
  title: string
  price: string
  condition: string
  delivery: string
  purchaseDate: string
  region: string
  tags: string
  location: string
  lastSeen: string
  source: string
  platform: string
  kind: ListingKind
  /** PriceCharting.com value in USD (optional column "PC Value"; empty when absent). */
  pcValue: string
  /** Date the PriceCharting value was last checked (optional column "PC Last Checked"). */
  pcLastChecked: string
}

export const REQUIRED_COLUMNS = [
  'ID',
  'Title',
  'Price',
  'New/Used',
  'Shipped/Local',
  'Purchase Date',
  'Region',
  'Tags',
  'Location',
  'Last Seen',
] as const

/** Columns read when present; sheets without them still load. */
export const OPTIONAL_COLUMNS = ['PC Value', 'PC Last Checked'] as const

export type OptionalColumn = (typeof OPTIONAL_COLUMNS)[number]

export type RequiredColumn = (typeof REQUIRED_COLUMNS)[number]

