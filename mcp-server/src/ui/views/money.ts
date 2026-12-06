/**
 * Money labels for the MCP App views: "$160", "$7,500 MXN", "£500".
 *
 * A COPY of the web app's rule (`src/lib/utils/currency.ts` + `formatMoney` in
 * `src/lib/utils/format.ts`), not an import of it. These views are bundled on
 * their own and mirrored to the public clearlist-mcp repo, which has no `src/lib`.
 * `src/__tests__/agent-discovery/widget-money-parity.test.ts` fails if the two disagree, so
 * a change to one side has to be made on both.
 *
 * No imports, on purpose: that keeps the parity test free to load this file
 * from the web app's test run without the widget runtime.
 */

const AFFIXES: Record<string, { prefix: string; suffix: string }> = {
  USD: { prefix: '$', suffix: '' },
  CAD: { prefix: '$', suffix: 'CAD' },
  MXN: { prefix: '$', suffix: 'MXN' },
  AUD: { prefix: '$', suffix: 'AUD' },
  GBP: { prefix: '£', suffix: '' },
  EUR: { prefix: '€', suffix: '' },
}

/**
 * Fixed to en-US grouping ("7,500"), like the web app. A bare
 * `toLocaleString()` follows the browser, so the same card printed "7.500" in a
 * German one.
 */
const WHOLE = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const CENTS = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/**
 * The currency code a value names. Anything unreadable, including an absent
 * field from a server that predates currency, is US dollars: that is how every
 * price looked before the field existed. Mirrors `readCurrency`.
 */
export function currencyCodeOf(currency: unknown): string {
  const code = typeof currency === 'string' ? currency.trim().toUpperCase() : ''
  return Object.prototype.hasOwnProperty.call(AFFIXES, code) ? code : 'USD'
}

/** The prefix and suffix for a currency code. */
export function moneyAffixesFor(currency: unknown): { prefix: string; suffix: string } {
  return AFFIXES[currencyCodeOf(currency)]
}

/**
 * The currency of one sale's items: the first item that NAMES a currency speaks
 * for all of them, and a group where none does is US dollars. Mirrors
 * `saleCurrency`, which explains why "names" matters.
 */
export function groupCurrency(items: ReadonlyArray<{ currency?: unknown }>): string {
  const named = items.find((item) => item.currency !== undefined && item.currency !== null)
  return currencyCodeOf(named?.currency)
}

/** An amount in its currency. Cents only when there are some ("$250", "$250.50"). */
export function formatMoney(amount: number, currency?: unknown): string {
  const { prefix, suffix } = moneyAffixesFor(currency)
  const digits = Number.isInteger(amount) ? WHOLE.format(amount) : CENTS.format(amount)
  return suffix ? `${prefix}${digits} ${suffix}` : `${prefix}${digits}`
}
