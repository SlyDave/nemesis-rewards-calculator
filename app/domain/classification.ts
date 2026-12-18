import type { Edition, ExtraTag, GameLine, Tag } from './types'

/**
 * How the catalogue maps onto the switches.
 *
 * Gamefound says what each product costs and what each bundle contains, but not what any of
 * it *is*: that a playmat is a playmat, or that the Lockdown Stretch Goals sold on their own
 * are the same thing as the ones inside the Lockdown pledge. This file says so, by hand. A
 * test (tests/catalog.test.ts) fails when the catalogue gains a product this file has not
 * heard of, which is the cue to classify it here.
 */

/** Which of the games are included. */
export type LineSelection = Readonly<Record<GameLine, boolean>>

/** Something a visitor can want: one single item, identified by its Gamefound product id. */
export interface Requirement {
  readonly id: number
  readonly line: GameLine
  readonly tag: Tag
  /**
   * A second game the item is played in, by Gamefound's own description of it. With either
   * game included it goes with the order. Without this, an item goes with exactly its own game.
   */
  readonly alsoWith?: GameLine
  /** For the rare item whose usefulness depends on more than which game it is played in. */
  readonly when?: (lines: LineSelection) => boolean
  /** Said beside such an item when its switch passes it over, in place of naming its game. */
  readonly whenNote?: string
  /**
   * For an item that is sold on its own and is also in every pledge for its game. With the
   * game included it simply comes, and is shown under its switch as already there. Without
   * the game it is an extra like any other: reached by its switch, or picked out.
   *
   * Gamefound sells five such, all under "Gameplay". Classing them as part of their game and
   * nothing more once kept them out of the Expansions list altogether, where a backer of one
   * game goes looking for an expansion that is played in it.
   */
  readonly withPledge?: true
  /** A second switch that must also be on, for extras that only serve other extras. */
  readonly needs?: ExtraTag
  /** For the Legacy core, which comes with standees or with miniatures. */
  readonly edition?: Edition
}

const core = (line: GameLine, ...ids: readonly number[]): readonly Requirement[] =>
  ids.map((id) => ({ id, line, tag: 'core' }))

const extra = (line: GameLine, tag: ExtraTag, ...ids: readonly number[]): readonly Requirement[] =>
  ids.map((id) => ({ id, line, tag }))

/** An extra sold with one game that Gamefound says is played in a second one as well. */
const shared = (
  line: GameLine,
  alsoWith: GameLine,
  tag: ExtraTag,
  ...ids: readonly number[]
): readonly Requirement[] => ids.map((id) => ({ id, line, tag, alsoWith }))

/** A gameplay item that every pledge for its game holds, and that is also sold by itself. */
const pledged = (line: GameLine, ...ids: readonly number[]): readonly Requirement[] =>
  ids.map((id) => ({ id, line, tag: 'gameplay', withPledge: true }))

/** An extra for the gameplay expansions: pointless, so unwanted, without them. */
const forExpansions = (
  line: GameLine,
  tag: ExtraTag,
  ...ids: readonly number[]
): readonly Requirement[] => ids.map((id) => ({ id, line, tag, needs: 'gameplay' }))

/**
 * The Classic Crew is the twelve characters of the original game and of Lockdown, as
 * miniatures to play them in Retaliation. Whoever includes both of those games has all twelve
 * already; anyone with only one of them, or neither, is short of some.
 *
 * Not for Legacy: Gamefound calls it "compatible with Nemesis Retaliation", and the campaign's
 * FAQ says content from the earlier campaigns will not work with Nemesis: Legacy.
 */
const needsClassicCrew = (lines: LineSelection): boolean =>
  lines.retaliation && !(lines.og && lines.lockdown)

/** The standalone listing added in Update #16; pledges use an older id for the same box. */
export const LEGACY_BIG_BOX_ID = 130111

export const REQUIREMENTS: readonly Requirement[] = [
  // --- Nemesis Legacy ---------------------------------------------------------------------
  { id: 120365, line: 'legacy', tag: 'core', edition: 'special' }, // Core Box, miniatures
  { id: 125532, line: 'legacy', tag: 'core', edition: 'special' }, // Stretch Goals, miniatures
  { id: 125533, line: 'legacy', tag: 'core', edition: 'standard' }, // Core Box, standees
  { id: 125534, line: 'legacy', tag: 'core', edition: 'standard' }, // Stretch Goals, standees
  ...core('legacy', 127879), // Infinity Mode
  ...pledged('legacy', 125536), // Recharge Pack
  // Zenith of Ruin and its Recharge Pack, Crew Logs, SAM
  ...extra('legacy', 'gameplay', 125546, 125537, 125547, 128018),
  // Evolved Void Seeders — the "Secret Add-on" until campaign Update #9 — which has "content
  // for both the Infinity Mode and Nemesis: Retaliation".
  ...shared('legacy', 'retaliation', 'gameplay', 125545),
  ...extra('legacy', 'acrylic', 125550, 125551), // Core Box, Stretch Goals
  ...forExpansions('legacy', 'acrylic', 125552), // Add-ons
  ...extra('legacy', 'terrain', 125548),
  ...extra('legacy', 'playmat', 125555),
  ...extra('legacy', 'artbook', 125540),
  ...extra('legacy', 'sleeves', 128436), // Core Box + Stretch Goals
  ...forExpansions('legacy', 'sleeves', 128437), // … + Add-ons
  // Added in campaign Update #15.
  ...extra('legacy', 'sculpts', 125549, 125553), // Alternative Character Sculpts, New Kings
  ...extra('legacy', 'cats', 125554),
  // Metal Malfunction Markers, "instead of the classic plastic ones": a switch of their own.
  ...extra('legacy', 'markers', 129736),
  // Added as a separate €89 add-on in campaign Update #16.
  ...extra('legacy', 'bigbox', LEGACY_BIG_BOX_ID),
  ...extra('legacy', 'plush', 129734), // Space Bober Plushie
  ...extra('legacy', 'hoodie', 129735), // Space Bober Hoodie
  // Three T-shirts, versions #1 to #3, added to the Merchandise with the pledge manager in
  // campaign Update #30. They share the Hoodies switch, renamed "Hoodies & T-shirts".
  ...extra('legacy', 'hoodie', 132373, 132374, 132375),
  // The Xyrian Collector, the Endgame add-on put on sale with campaign Update #20: "created
  // specifically for Infinity Mode", and in no pledge.
  ...extra('legacy', 'gameplay', 130479),

  // --- Nemesis (the original) -------------------------------------------------------------
  ...core('og', 125508), // Core Box
  // Aftermath and Void Seeders: the two expansions in the Stretch Goals box of every pledge
  // for the original game, and each sold by itself too. Aftermath "also works with Nemesis
  // Lockdown"; Void Seeders "will work with classic Nemesis, Aftermath, and Lockdown".
  { id: 125198, line: 'og', tag: 'gameplay', alsoWith: 'lockdown', withPledge: true },
  { id: 125203, line: 'og', tag: 'gameplay', alsoWith: 'lockdown', withPledge: true },
  // Carnomorphs "will work with classic Nemesis, Aftermath, and Lockdown"; the Medic can be
  // "one of the Mars survivors".
  ...shared('og', 'lockdown', 'gameplay', 125204, 125205),
  ...extra('og', 'untold', 125215, 125216),
  ...extra('og', 'promo', 125224, 125225, 125226, 125227),
  ...extra('og', 'terrain', 125206), // Terrain Expansion: "for the original Nemesis game"
  ...shared('og', 'lockdown', 'terrain', 125233), // Constructs Pack: "for Nemesis and Lockdown"
  ...extra('og', 'cats', 125213),
  ...extra('og', 'sculpts', 125214), // Alien Kings
  ...extra('og', 'playmat', 125217),
  ...extra('og', 'dicetray', 125218),
  ...extra('og', 'artbook', 125220),
  // The add-on sleeves cover Aftermath and Void Seeders, which the core pledge includes.
  ...extra('og', 'sleeves', 125221, 125222),
  ...extra('og', 'acrylic', 125232),
  ...extra('og', 'bigbox', 125235),
  ...extra('og', 'synthetic', 128007),
  ...extra('og', 'plush', 125230),
  ...extra('og', 'hoodie', 125234),

  // --- Nemesis Lockdown -------------------------------------------------------------------
  ...core('lockdown', 125515), // Core Box
  ...pledged('lockdown', 125236), // Stretch Goals
  ...extra('lockdown', 'playmat', 125239),
  ...extra('lockdown', 'acrylic', 125244),
  ...extra('lockdown', 'cats', 125237),
  ...extra('lockdown', 'sculpts', 125238), // Kings
  ...extra('lockdown', 'artbook', 125240),
  ...extra('lockdown', 'promo', 125241),
  ...extra('lockdown', 'sleeves', 125242),
  ...extra('lockdown', 'synthetic', 128008),
  ...extra('lockdown', 'bigbox', 125246),
  ...extra('lockdown', 'hoodie', 125245),

  // --- Nemesis Retaliation ----------------------------------------------------------------
  ...core('retaliation', 125525), // Core Box
  ...pledged('retaliation', 125526), // Stretch Goals
  ...extra('retaliation', 'gameplay', 125249, 125250, 125251), // Sangrevores, Xyrians, Squad
  ...extra('retaliation', 'untold', 125260),
  ...extra('retaliation', 'promo', 125267),
  ...extra('retaliation', 'terrain', 125252),
  ...extra('retaliation', 'sculpts', 125253, 125255), // Alternative Queen, Kings & Queen
  {
    id: 125256, // Classic Crew
    line: 'retaliation',
    tag: 'sculpts',
    when: needsClassicCrew,
    whenNote: 'Only needed for Retaliation without both Nemesis OG and Lockdown',
  },
  ...extra('retaliation', 'cats', 125254),
  ...extra('retaliation', 'acrylic', 125257, 125258), // Core Box, Stretch Goals
  ...forExpansions('retaliation', 'acrylic', 125259), // Add-ons
  ...extra('retaliation', 'playmat', 125263),
  ...extra('retaliation', 'artbook', 125264),
  ...extra('retaliation', 'sleeves', 125261),
  ...forExpansions('retaliation', 'sleeves', 125262), // Add-ons
  ...extra('retaliation', 'synthetic', 128009),
  ...extra('retaliation', 'bigbox', 125268),
  ...extra('retaliation', 'plush', 125265),
  ...extra('retaliation', 'hoodie', 125266),
]

/**
 * Items that stand in for others. An item not listed here satisfies only the requirement
 * with its own id.
 */
export const PROVIDES: Readonly<Record<number, readonly number[]>> = {
  // Miniatures do everything standees do, so the Special Edition satisfies a wish for the
  // Standard one. It is what makes the four-game bundle a candidate for a Standard backer.
  120365: [120365, 125533],
  125532: [125532, 125534],
  // The Vengeance pledge has the same Legacy Big Box under its older, pledge-only product id.
  125556: [LEGACY_BIG_BOX_ID],
  // "Nemesis Stretch Goals (Special Edition)", sold only inside pledges, is the two
  // expansions that are also sold separately.
  125509: [125198, 125203],
  // The Lockdown Stretch Goals inside the pledges are a separate product from the same box
  // sold on its own.
  125516: [125236],
  // The All Promos Bundle is the four promo packs.
  125513: [125224, 125225, 125226, 125227],
  // The larger sleeve set covers what the smaller one does.
  128437: [128436, 128437],
  // "ADDITIONAL Recharge Pack for FREE", in the Vengeance and Ultimate pledges: a second copy
  // of the Legacy Recharge Pack, which those pledges hold as well.
  125605: [125536],
}

/**
 * Requirements whose Gamefound product id was replaced while the campaign was live.
 * Old shared links use the key; new selections and the catalogue use the value.
 */
export const REPLACED_REQUIREMENTS: Readonly<Record<number, number>> = {
  125556: LEGACY_BIG_BOX_ID, // Pledge-only listing -> standalone add-on from Update #16
}

/** The Legacy Core Box, with miniatures and with standees. */
export const LEGACY_CORE_BOXES: ReadonlySet<number> = new Set([120365, 125533])

/**
 * Which of the campaign's two shipments each Legacy item goes out in, as campaign Update #30
 * lists them, item by item. Everything of the older games goes in the first. A test holds
 * that every Legacy item in the catalogue is in exactly one of these.
 */
export const LEGACY_FIRST_WAVE: ReadonlySet<number> = new Set([
  ...LEGACY_CORE_BOXES,
  127879, // Infinity Mode
  125536, // Recharge Pack
  125605, // ADDITIONAL Recharge Pack for FREE
  125547, // Crew Logs
  128018, // SAM, the add-on and the returning backer's gift
  130479, // Xyrian Collector
  125548, // Terrain Pack
  125550, // Acrylic Pack (Core Box)
  125555, // Playmats Set
  128436, // Sleeves (Core Box + Stretch Goals)
  128437, // Sleeves (… + Add-ons)
  129736, // Metal Malfunction Markers
])

export const LEGACY_SECOND_WAVE: ReadonlySet<number> = new Set([
  125532, // Stretch Goals, miniatures
  125534, // Stretch Goals, standees
  125546, // Zenith of Ruin
  125537, // Zenith of Ruin Recharge Pack
  125545, // Evolved Void Seeders
  125551, // Acrylic Pack (Stretch Goals)
  125552, // Acrylic Pack (Add-ons)
  125540, // Artbook
  125549, // Alternative Character Sculpts
  125553, // New Kings
  125554, // New Cats
  LEGACY_BIG_BOX_ID,
  125556, // BIG BOX, the Vengeance pledge's
  129734, // Space Bober Plushie
  129735, // Space Bober Hoodie
  132373, // T-shirt, version #1
  132374, // T-shirt, version #2
  132375, // T-shirt, version #3
])

const requirementsById: ReadonlyMap<number, Requirement> = new Map(
  REQUIREMENTS.map((requirement) => [requirement.id, requirement]),
)

export const findRequirement = (id: number): Requirement | undefined => requirementsById.get(id)

/**
 * Whether an item goes with the games that are included. For a game's own contents that
 * decides whether they are wanted at all; for an extra it is only what its switch reaches
 * for by default, since any extra can be bought without its game.
 */
export const goesWith = (requirement: Requirement, lines: LineSelection): boolean =>
  requirement.when?.(lines) ??
  (lines[requirement.line] || (requirement.alsoWith !== undefined && lines[requirement.alsoWith]))

/**
 * The part of a pledge that holds an item along with others, for an item that is one of
 * several in a box: the original game's Stretch Goals, for Aftermath. Undefined for the rest.
 */
export const boxOf = (id: number): number | undefined => {
  const found = Object.entries(PROVIDES).find(
    ([box, contents]) => Number(box) !== id && contents.length > 1 && contents.includes(id),
  )
  return found === undefined ? undefined : Number(found[0])
}

/** The requirements one single item satisfies. */
export const providedBy = (leafId: number): readonly number[] => PROVIDES[leafId] ?? [leafId]

/** The game a single item belongs to, whether it is a requirement itself or stands in for some. */
export const lineOf = (leafId: number): GameLine | undefined =>
  providedBy(leafId)
    .map((id) => requirementsById.get(id)?.line)
    .find((line) => line !== undefined)
