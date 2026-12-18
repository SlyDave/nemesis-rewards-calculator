import { getProduct, leavesOf, toCents } from './catalog'
import { providedBy } from './classification'

import type { Product } from './catalog'
import type { Cents, RegionId, ShippingMode } from './types'

/**
 * The campaign's shipping table, read off the "Estimated shipping" graphic on the project
 * page (it is published as an image, so there is nothing to scrape it from).
 *
 * It prices *pledges* only. The same graphic says "shipping prices for add-ons will be
 * calculated in pledge manager", so an add-on bought on its own has no shipping price yet,
 * and none is invented for it here.
 */

type Row = Readonly<Record<RegionId, Cents>>

/** In the order the table lists them, in euros. */
const row = (
  ...[eu, restOfEurope, usa, canada, anzo, asia1, asia2, restOfWorld, poland, uk]: readonly [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ]
): Row => ({
  eu: toCents(eu),
  restOfEurope: toCents(restOfEurope),
  usa: toCents(usa),
  canada: toCents(canada),
  anzo: toCents(anzo),
  asia1: toCents(asia1),
  asia2: toCents(asia2),
  restOfWorld: toCents(restOfWorld),
  poland: toCents(poland),
  uk: toCents(uk),
})

/**
 * What a pledge costs to ship. The Legacy pledges and the four-game bundle are cheaper sent
 * in one go; the three older games only ever ship once, so they have a single price.
 */
type Tier = Readonly<Record<ShippingMode, Row>>

const once = (prices: Row): Tier => ({ split: prices, single: prices })

const LEGACY_CORE: Tier = {
  split: row(38, 56, 39, 49, 49, 49, 99, 99, 18, 39),
  single: row(26, 38, 28, 35, 35, 35, 69, 69, 12, 27),
}
const LEGACY_COLLECTOR: Tier = {
  split: row(47, 69, 52, 65, 65, 65, 119, 119, 22, 49),
  single: row(32, 47, 35, 43, 43, 43, 85, 85, 15, 33),
}
const LEGACY_SALVATION: Tier = {
  split: row(55, 79, 59, 75, 75, 75, 129, 129, 25, 57),
  single: row(35, 51, 38, 47, 47, 47, 89, 89, 16, 36),
}
const FOUR_CORE: Tier = {
  split: row(93, 135, 99, 119, 119, 119, 239, 239, 39, 97),
  single: row(73, 107, 79, 99, 99, 99, 188, 188, 32, 76),
}
// Added when the table was reissued after campaign Update #15 (seen on 21 October 2026).
const LEGACY_VENGEANCE: Tier = {
  split: row(63, 89, 69, 85, 85, 85, 149, 149, 29, 65),
  single: row(47, 69, 52, 65, 65, 65, 119, 119, 22, 49),
}
const ULTIMATE: Tier = {
  split: row(165, 239, 179, 219, 219, 219, 415, 415, 75, 165),
  single: row(145, 199, 149, 189, 189, 189, 359, 359, 65, 145),
}

const CORE = once(row(23, 33, 25, 29, 29, 29, 59, 59, 9, 24))
const OG_COLLECTOR_CAPTAIN = once(row(32, 47, 35, 43, 43, 43, 85, 85, 15, 33))
const OG_INTRUDER = once(row(39, 57, 42, 52, 52, 52, 99, 99, 18, 40))
const LOCKDOWN_COLLECTOR = once(row(28, 41, 30, 38, 38, 38, 75, 75, 13, 29))
const LOCKDOWN_MARTIAN = once(row(31, 45, 33, 41, 41, 41, 79, 79, 14, 32))
const RETALIATION_COLLECTOR_MILITARY = once(row(31, 45, 33, 41, 41, 41, 79, 79, 14, 32))
const RETALIATION_VETERAN = once(row(39, 57, 42, 52, 52, 52, 99, 99, 18, 40))

/** Gamefound product id -> the table column that prices it. */
const TIERS: Readonly<Record<number, Tier>> = {
  125535: LEGACY_CORE, // Core Pledge (Standard Edition)
  120364: LEGACY_CORE, // Core Pledge (Special Edition)
  125557: LEGACY_COLLECTOR,
  125558: LEGACY_SALVATION,
  125606: FOUR_CORE,
  125604: LEGACY_VENGEANCE,
  129738: ULTIMATE,

  125507: CORE, // Nemesis OG pledge
  125510: OG_COLLECTOR_CAPTAIN, // Collector's
  125511: OG_COLLECTOR_CAPTAIN, // Captain's
  125512: OG_INTRUDER,

  125514: CORE, // Lockdown pledge
  125519: LOCKDOWN_COLLECTOR,
  125522: LOCKDOWN_MARTIAN,

  125523: CORE, // Retaliation pledge
  125527: RETALIATION_COLLECTOR_MILITARY, // Collector's
  125528: RETALIATION_COLLECTOR_MILITARY, // Military
  125529: RETALIATION_VETERAN,
}

/**
 * Pledges the table does not price. Campaign Update #15 (20 October 2026) added three after the
 * table was published; the table reissued since prices the Vengeance and ULTIMATE pledges, but
 * has no column for the Vengeance pledge with BIG BOX. Gamefound's own data has no shipping
 * price for any pledge. Such a pledge is counted at the least it can be (below).
 */
export const UNPRICED_PLEDGES: ReadonlySet<number> = new Set([
  129737, // Nemesis Legacy Vengeance pledge with BIG BOX
])

/**
 * Pledges sent in one shipment, whatever is chosen: "This pledge is available only in the
 * SINGLE shipping option", since everything in it is packed into its Big Box.
 */
export const SINGLE_SHIPPING_ONLY: ReadonlySet<number> = new Set([129737])

/**
 * A pledge's shipping price, or null for anything the table does not price: the add-ons, and
 * the pledges that came after it.
 */
export const shippingOf = (product: Product, region: RegionId, mode: ShippingMode): Cents | null =>
  TIERS[product.id]?.[mode][region] ?? null

/** The least a pledge's shipping can be, where the table has no price for it. */
export interface ShippingFloor {
  readonly cents: Cents
  /** The priced pledge it holds the whole of, whose shipping this is. */
  readonly from: Product
}

/** The requirement ids a product's contents provide. */
const providing = (product: Product): ReadonlySet<number> =>
  new Set(leavesOf(product).flatMap((leaf) => providedBy(leaf.id)))

/** For each unpriced pledge, the priced pledges it holds everything of. */
const heldPledges: ReadonlyMap<number, readonly Product[]> = new Map(
  [...UNPRICED_PLEDGES].map((id) => {
    const held = providing(getProduct(id))
    const pledges = Object.keys(TIERS)
      .map((pledge) => getProduct(Number(pledge)))
      .filter((pledge) => [...providing(pledge)].every((item) => held.has(item)))
    return [id, pledges]
  }),
)

/**
 * For a pledge the table does not price: the dearest published shipping of the pledges it holds
 * the whole of. Sending more cannot cost less — the ULTIMATE Pledge holds everything in the
 * 4 x Core Pledge and a great deal besides — so this is the least its shipping can be. It is not
 * its price, which is unknown, but counting nothing made such a pledge look cheaper to have than
 * the pledges it holds. Null for a pledge that is priced, or that holds no priced pledge whole.
 */
export const shippingFloorOf = (
  product: Product,
  region: RegionId,
  mode: ShippingMode,
): ShippingFloor | null =>
  (heldPledges.get(product.id) ?? []).reduce<ShippingFloor | null>((floor, pledge) => {
    const cents = TIERS[pledge.id]?.[mode][region] ?? 0
    return floor === null || cents > floor.cents ? { cents, from: pledge } : floor
  }, null)

/** Whether a set is one of the pledges the shipping table names. */
export const hasShippingTier = (productId: number): boolean => productId in TIERS

/** The English edition's two shipments, by campaign Update #30's timeline. */
export const WAVE_ONE = 'Q4 2027'
export const WAVE_TWO = 'Q3 2028'
/** The same two shipments for the other language editions. */
export const WAVE_ONE_OTHER_LANGUAGES = 'Q2 2028'
export const WAVE_TWO_OTHER_LANGUAGES = 'Q4 2028'

/** What an order has in each of the two shipments, as the wording below needs it. */
export interface WaveContent {
  /** Anything of the older games, all of which go in the 1st. */
  readonly older: boolean
  /** The Legacy Core Box, in the 1st; its pledge's stretch goals go in the 2nd. */
  readonly legacyCore: boolean
  readonly legacyStretchGoals: boolean
  /** Legacy items besides the pledge's own, in the 1st wave and in the 2nd. */
  readonly earlyAddOns: boolean
  readonly lateAddOns: boolean
}

const joinWithAnd = (parts: readonly string[]): string =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1) ?? ''}`

const capitalise = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1)

/** Whether an order has anything in the 1st wave and anything in the 2nd. */
export const wavesOf = (
  content: WaveContent,
): { readonly first: boolean; readonly second: boolean } => ({
  first: content.older || content.legacyCore || content.earlyAddOns,
  second: content.legacyStretchGoals || content.lateAddOns,
})

/** When things arrive, which depends on what is ordered as well as on the mode chosen. */
export const describeWaves = (mode: ShippingMode, content: WaveContent): string => {
  const waves = wavesOf(content)
  if (!waves.second) {
    return `Everything ships together in the 1st wave (${WAVE_ONE}).`
  }
  // Single waits for the 2nd, and an order with nothing to go ahead is one shipment anyway.
  if (mode === 'single' || !waves.first) {
    return `Everything ships together in the 2nd wave (${WAVE_TWO}).`
  }
  const addOnsSplit = content.earlyAddOns && content.lateAddOns
  const first = [
    ...(content.older ? ['the older games'] : []),
    ...(content.legacyCore ? ['the Legacy Core Box'] : []),
    ...(content.earlyAddOns
      ? [addOnsSplit ? 'some of the Legacy add-ons' : 'the Legacy add-ons']
      : []),
  ]
  const lateAddOns = content.legacyStretchGoals ? 'add-ons' : 'the Legacy add-ons'
  const second = [
    ...(content.legacyStretchGoals ? ['the Legacy stretch goals'] : []),
    ...(content.lateAddOns ? [addOnsSplit ? 'the other Legacy add-ons' : lateAddOns] : []),
  ]
  const ships = first.length === 1 && content.legacyCore ? 'ships' : 'ship'
  return `${capitalise(joinWithAnd(first))} ${ships} in the 1st wave (${WAVE_ONE}); ${joinWithAnd(second)} follow in the 2nd (${WAVE_TWO}).`
}

/** When the same order would arrive in a language other than English. */
export const describeOtherLanguages = (mode: ShippingMode, content: WaveContent): string => {
  const waves = wavesOf(content)
  if (!waves.second) {
    return `Language editions other than English ship in ${WAVE_ONE_OTHER_LANGUAGES}.`
  }
  if (mode === 'single' || !waves.first) {
    return `Language editions other than English ship in ${WAVE_TWO_OTHER_LANGUAGES}.`
  }
  return `Language editions other than English ship in ${WAVE_ONE_OTHER_LANGUAGES} and ${WAVE_TWO_OTHER_LANGUAGES}.`
}
