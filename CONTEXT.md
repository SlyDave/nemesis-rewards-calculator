# CONTEXT — Nemesis Rewards Calculator

A handover document. It records what was asked for, what was decided and why, and the things
that broke along the way, so that someone picking this up — a person or an agent — can carry on
without guessing at decisions already made.

It is a companion to three shorter files: [README.md](README.md) is the developer's how-to,
[SECURITY.md](SECURITY.md) is the security posture, and [CHANGELOG.md](CHANGELOG.md) is what
changed and when. Where they overlap, this file has the
reasoning and they have the summary.

State described: 18 December 2026, two days after the pledge manager opened. The campaign
closed on 5 November, when the Endgame's ten-minute countdown ran out at 07:49 UTC; 34,789
backers raised €13,229,316.31, and the Endgame itself lasted 8 days, 12 hours and 49 minutes
from the main campaign's 19:00 UTC close on 27 October. Updates #21 to #29 unlocked its 174 free
Infinity Mode cards, the last it would. Update #30, of 17 December, announced the pledge
manager and late pledges, added three T-shirts, listed which Legacy items ship in which wave,
and raised pledge shipping by a euro or few. Update #19 added a €10 million stretch goal and
revealed the Xyrian Collector, an optional Endgame add-on; Update #20 put it on sale as the
Endgame began. Update #16 made the Legacy Big Box a separate add-on. Since 29 October the site
counts visits with Cloudflare Web Analytics (section 11). Everything below is built and tested,
but the 18 December work is not pushed unless the git history says otherwise.

## 1. Snapshot

|                  |                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------ |
| What it is       | A static site that works out the cheapest way to back Nemesis Legacy on Gamefound          |
| Live at          | <https://nemesis.slydave.com/>                                                             |
| Repository       | <https://github.com/SlyDave/nemesis-rewards-calculator> — public, default branch `main`    |
| Hosting          | GitHub Pages, built by GitHub Actions, custom domain (DNS through Cloudflare)              |
| Stack            | Nuxt 4.5 + Nuxt UI 4 (Tailwind 4), TypeScript, Bun; pre-rendered, no server                |
| Analytics        | Cloudflare Web Analytics: no cookies, nothing in the browser, built site only (section 11) |
| Campaign         | <https://gamefound.com/en/projects/awaken-realms/nemesis-legacy/rewards>                   |
| Catalogue        | Captured 18 December 2026, 10:04 UTC, with the pledge manager open                         |
| Catalogue size   | 114 products: 19 pledges (sets), 83 sold singly, 12 parts sold only inside pledges         |
| Classified items | 90 requirements in `app/domain/classification.ts`                                          |
| Tests            | 190, all passing (`bun test`)                                                              |

## 2. The brief

### The original request

Build a static, client-side-only website, hosted on GitHub Pages from a public repository
called `nemesis-rewards-calculator`:

- **Nuxt and Nuxt UI**, fully pre-rendered, all logic running in the browser.
- Iconography is **Font Awesome Pro**.
- **TypeScript, ESLint and Prettier each set to their strictest.**
- Themed to match <https://www.nemesisgames.eu/>, with a toggle between styles.
- A set of switches: Standard or Special Edition; Nemesis Retaliation; Nemesis Lockdown; Nemesis
  OG; Acrylic Packs; Playmat(s); Artbook(s); Synthetic Cards; Sleeves; Terrain Pack(s); Untold
  Stories; Promo Cards; BIG BOX(es); Alternative Sculpts; Cats; Hoodies; Dice Tray; Plushes.
- Take every product, price and bundle from the Gamefound rewards page, and for any combination
  of the switches work out the **best combination** of pledges, bundles and add-ons — including
  a bundle that contains switched-off things, when that is still cheaper.
- A toggle for **Split or Single shipping**, and a toggle for **Tax/VAT**.
- A **currency** choice: everything is based on euros, with current exchange rates for $ and £.
- Show the **total value of the rewards**, and the **items to add to the Gamefound cart**, with
  images that are stored locally.

### What was asked for afterwards, in order

1. Publish at `nemesis.slydave.com`.
2. Two more themes, Retaliation and Legacy, coloured from their box art as Gamefound shows it.
3. Fix the "Deliver to" menu, which opened with nothing in it.
4. Choosing £ switches VAT on and sets it to 20%.
5. The Classic Crew rule (section 7.3).
6. A full security sweep: nothing exposed in the public repository, `.env` never uploaded,
   tokens held as GitHub secrets.
7. Each extras switch opens to show its items, any of which can be picked or left; the switch
   gains a third, "some selected" state.
8. The cart is ordered Legacy, Retaliation, Lockdown, OG, everything else — and within each
   game by category, alphabetically within the category.
9. The extras cards are all the same height, with icon, switch and arrow aligned along the top.
10. Add-ons are not restricted by which games are selected: "you can get the dice tray without
    getting Nemesis OG".
11. The word "Include" is removed from the Games and Extras labels.
12. A returning-backer section at the top of the page (section 7.4).
13. Exact wording for the returning-backer paragraph and the cart badge (section 8.3).
14. Campaign Update #9: the "Secret Add-on" became Evolved Void Seeders. Capture the catalogue
    again, and double-check the existing items, prices, groups and conditions (sections 6 and
    7.1).
15. Every currency the campaign supports — those it lists, and those of the places it ships to
    — in a searchable menu, with EUR, USD and GBP at the top, EUR the default, and the correct
    symbol for each, looked up (section 7.8).
16. "MSRP" and "Saving vs MSRP" beside "Reward value" and "Saving": the MSRP read from the
    campaign's project page, which holds it in images; failing that from the earlier campaigns,
    raised by inflation in Wrocław since they were created; with a breakdown on hover that says
    where inflation was used, with the original figure, its date and the result (section 7.11).
17. Where no MSRP is published, assume one at 50% above this campaign's price, and say that it
    is an assumption and what it rests on (section 7.11).
18. Split shipping is not offered where the order has nothing to split, as the campaign's FAQ
    describes the two shipments (section 7.6).
19. A Donate link to the right of Reset, filling the rest of the row, opening the owner's GitHub
    Sponsors page in a new tab, with given hover text, and lit like the total (section 8.3).
20. Aftermath was not to be found under Expansions: find out why, and list it correctly
    (section 7.1).
21. Campaign Update #10: check whether the catalogue has changed, whether the update changes
    what is selected, and what needs a note; report and recommend before acting. Then, as
    recommended: capture again, say under "Miniatures finish" that stretch goals follow their
    Core Box, and record it (sections 6 and 7.6).
22. Bring the returning backer's gift into line with the campaign's FAQ, which has the backer
    add it to the cart and has it pay shipping (section 7.4).
23. A "What's New?" button at the top right, across from the logo, opening a list of the
    changes by date, the latest first: the significant ones a visitor will notice, with the
    minor ones only counted. The list made retroactively from the git history. And a fuller
    `CHANGELOG.md`, to the Keep a Changelog 1.1.0 standard (section 8.6).
24. Campaign Update #11: read it, and update the catalogue if required (section 6).
25. Campaign Update #12: read it, update the site as required, and push when ready (section 6).
26. The campaign updates since — only #13 — checked, and the site updated as required (section
    6).
27. Campaign Update #14: read it, and update the site as required (section 6).
28. Campaign Update #15, with three new pledges and six new add-ons: read it and update the
    site (sections 6, 7.1, 7.6 and 7.11).
29. The Metal Malfunction Markers in a switch of their own, so that the number of extras
    switches is even (section 7.1).
30. "Some of the maths appears to be wonky": with every extra but the Big Boxes the answer was
    the ULTIMATE Pledge, and leaving out Hoodies and Cats as well raised the total. Fix it
    (section 6, shipping).
31. VAT as two line items, one for the rewards and one for the shipping (section 7.6).
32. Check that the ULTIMATE Pledge alone ships for €145, as the shipping graphic now says
    (section 6, shipping).
33. Check the rest of the campaign page for changes to its text or graphics, and update as
    required (section 6).
34. Pointing at an item in an open extras category shows its picture off the card's left side,
    as far from it as the cards are apart, framed like the card, twice the size of the cart's,
    and for an item a pledge includes too (section 8.2).
35. The Alternative Sculpts say which game or games they are for, where the name does not
    (section 8.2).
36. The Classic Crew only for Retaliation, not for Legacy (section 7.3).
37. Campaign Update #16: read it and update the calculator as required (sections 6 and 7.1).
38. Show the tax applied to each cart item under its price (sections 7.7 and 8.2).
39. The campaign's new updates checked and the calculator updated as required (section 6).
40. Campaign Update #18: check it and update as required (sections 6 and 7.8).
41. The latest updates, #19 and #20: check them and update as required (sections 6 and 7.1).
42. Campaign Update #21: check it and update as required (section 6).
43. Campaign Update #22: process it, then push (section 6).
44. "Some basic analytics for the site, number of visits etc.": of the options offered, Cloudflare
    Web Analytics, with the snippet from Cloudflare's dashboard. "Please add, update everything
    needed then push" (section 11).
45. Campaign Updates #23 and #24: process them, then push (section 6).
46. Campaign Update #25: fetch it and do what needs to be done (section 6).
47. Campaign Update #26: check it and update as required (section 6).
48. Campaign Update #27: process it (section 6).
49. Check for updates. Campaign Updates #28 and #29 had come out (section 6).
50. Pull the latest, check for updates, note that the campaign has ended, and add a banner
    below the style and currency row with how and when it ended, how much it reached, how long
    it spent in Endgame, and a link to the campaign (sections 6 and 8.2).
51. Highlight the ended banner more: a colour that complements the selected style, and a glow
    on its frame like the Total to pay text; then try matching the selected style instead, with
    the glow to make it stand out (section 8.2).
52. "New update has dropped": check the updates, process any missing ones, and make any updates
    required, on the latest copy of the repository. Update #30 was the one (sections 6, 7.1, 7.6
    and 8.2).
53. Of the options offered for Update #30's T-shirts, put them under the Hoodies switch, renamed
    "Hoodies & T-shirts" (section 7.1).

### Where each decision came from

Sections 7 and 8 mark decisions **[owner]** where the owner asked for exactly that, and
**[reading]** where the request left room and a reading was chosen, reported to the owner, and
not objected to. The readings are settled, but they are the ones to raise first if the owner's
intent ever seems different.

## 3. Working agreements

These were set by the owner during the work, and still hold.

- **Do not push until told to.** Commit locally and wait: the owner's words were "Hold until I
  say". A push to `main` is a production deploy, so it is never a formality.
- **Write a change down as it is made.** Every notable change goes in `CHANGELOG.md`, and one
  a visitor would notice goes in the "What's New?" list as well, in the same commit as the
  change (section 8.6).
- **Verify before reporting.** Run `bun run check`, and look at a change in a browser if it can
  be seen there, before saying it is done.
- **Wording the owner dictates is used exactly**, not paraphrased.
- **Look up library documentation rather than recalling it** — Nuxt, Nuxt UI, Tailwind and the
  rest move quickly. The owner's standing rule is to use the Context7 documentation tool for
  any question about a library, framework or CLI.
- **Repository settings are the owner's to change.** Security settings on GitHub and Cloudflare
  were left alone and the commands handed over (section 13).
- **The Font Awesome token is never printed, logged or committed** (section 11).
- **Gamefound's bot protection is never worked around** (section 6).
- Commits have a short subject in plain words and a body that says why. Commits made by an
  agent end with a `Co-Authored-By` trailer naming it.
- The prose in the code and the page is plain British English: "catalogue", "colour".

## 4. Glossary

| Term                   | Meaning                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| Awaken Realms          | The publisher running the campaign                                                                      |
| Gamefound              | The crowdfunding platform; it prices and charges in euros                                               |
| Pledge manager         | Gamefound's post-campaign stage, where add-on shipping and some taxes are settled                       |
| Game / line            | One of the four games. In code a `GameLine`: `legacy`, `retaliation`, `lockdown`, `og`                  |
| OG                     | The original Nemesis. The switch says "Nemesis OG"; the cart heading says "Nemesis"                     |
| Product                | Anything in Gamefound's catalogue, identified everywhere by its Gamefound product id                    |
| Pledge                 | A product that is a set containing a game's core box. The only products with a published shipping price |
| Add-on                 | A product bought on its own that is not a pledge. No published shipping price                           |
| Set / bundle           | A product made of other products (`isSet`, `setItems`)                                                  |
| Leaf / single item     | A product that is not a set; `leavesOf()` flattens a set to these                                       |
| Part                   | A leaf that cannot be bought alone (`buyable: false`), such as a core box                               |
| Requirement            | One single item a visitor can want, by product id (`REQUIREMENTS`)                                      |
| Core                   | The tag for a game's own contents: what its basic pledge holds                                          |
| Extra / category / tag | One of the sixteen add-on categories, each with a switch (`ExtraTag`)                                   |
| Stand-in               | A leaf that satisfies requirements other than its own id (`PROVIDES`)                                   |
| Edition                | Standard (standees) or Special (miniatures). Applies to Legacy only                                     |
| Finish                 | Plain, Sundrop or Painted miniatures; a surcharge per item that offers it                               |
| Split / Single         | Shipping in two waves, or everything at once in the second                                              |
| Wave                   | A shipping date: in English the first is Q4 2027, the second Q3 2028; Q2 and Q4 2028 in other languages |
| Region                 | A row of the campaign's shipping table (`RegionId`)                                                     |
| Destination            | A country or catch-all the visitor delivers to; it maps to a region and a tax                           |
| Preferences            | Everything the visitor has chosen (`Preferences`)                                                       |
| Pick / override        | A single item ticked or unticked against its category's switch (`Preferences.overrides`)                |
| In scope               | Reached by its category's switch (section 7.2)                                                          |
| Passed over            | Listed under a switch but not reached by it; shown with the reason                                      |
| Waiting                | An accessory whose `needs` category has nothing asked for in its game                                   |
| Goes with              | True of an item when a game it is played in is included: its own, or its `alsoWith` (section 7.1)       |
| Offer                  | A buyable product as the solver sees it: a cost and the requirements it provides                        |
| Solution               | The cheapest set of offers covering everything wanted                                                   |
| Quote                  | A solution priced in full: lines, shipping, tax, totals (`Quote`)                                       |
| Cart line              | One product to add to the Gamefound cart (`CartLine`)                                                   |
| Bonus                  | An item in the cart nobody asked for, there because a bundle was cheaper                                |
| Gift                   | The SAM Robot Pack, free to a returning backer                                                          |
| List price             | `Product.price`: before the campaign's bundle discount                                                  |
| Effective price        | `Product.effectivePrice`: what it actually costs                                                        |
| Capture                | `data/gamefound.json`: the catalogue as read from Gamefound                                             |
| Catalogue              | `app/data/catalog.json`: the trimmed capture the site ships with                                        |
| Code / share code      | The preferences as a short string, in `?c=` and in storage (section 7.9)                                |
| HUD                    | The look: framed console panels with cut corners (`hud-*` utilities in `main.css`)                      |
| Cents                  | Euro cents, the unit of every sum. Other currencies are for display only                                |
| MSRP                   | What an item would cost at retail: stated by a campaign, or the nearest figure there is (section 7.11)  |
| Earlier campaign       | One of the three older Gamefound projects: Nemesis (2018), Lockdown (2020), Retaliation (2023)          |
| Listed currency        | One Gamefound's own currency menu offers; the rest are there for a place the campaign ships to          |

## 5. Stack, versions and layout

### Versions that matter

| Thing            | Version   | Note                                                                                 |
| ---------------- | --------- | ------------------------------------------------------------------------------------ |
| Bun              | 1.4.2     | Package manager, script runner and test runner. Pinned in `package.json` and CI      |
| Nuxt             | `~4.5.2`  | **Held back on purpose.** 4.6.0 fails to render on Windows (section 12)              |
| Nuxt UI          | `^4.11.1` | Brings Tailwind 4, Reka UI, Nuxt Icon and Nuxt Fonts                                 |
| TypeScript       | 6.0.3     | Exact                                                                                |
| ESLint           | 10        | Flat config, through `@nuxt/eslint`                                                  |
| Prettier         | 3         | With `prettier-plugin-tailwindcss`                                                   |
| Font Awesome Pro | 7         | Optional dependencies; Free 7 (via `@iconify-json/fa7-solid`) when there is no token |
| sharp            | 0.35      | Only for `catalog:build`, to store the images                                        |

### Commands

| Command                  | What it does                                                               |
| ------------------------ | -------------------------------------------------------------------------- |
| `bun install`            | Installs, generates the icons, runs `nuxt prepare`, sets up the hook       |
| `bun run dev`            | Development server                                                         |
| `bun run build`          | `nuxt generate`: the static site, into `.output/public`                    |
| `bun run preview`        | Serves the built site                                                      |
| `bun run check`          | Lint, format check, type check and tests: everything CI runs but the build |
| `bun run catalog:build`  | Rebuilds the catalogue and images from the capture                         |
| `bun run icons:generate` | Rebuilds the icon collection                                               |

`.claude/launch.json` defines the development server on port 3210 for agent browser previews.

### Where things are

```text
app/
  app.vue, app.config.ts      Shell; Nuxt UI's colours and its internal icons
  assets/css/main.css         Palettes, the four themes, the hud-* utilities
  assets/icons/fa/            GENERATED and git-ignored: the icon SVGs
  components/                 The page, in pieces (section 8)
  composables/                usePreferences, useTheme, useRates, useMoney
  data/catalog.json           GENERATED: the catalogue the site ships with
  domain/                     All the logic. Plain TypeScript, no Vue, no Nuxt
    types.ts                  The vocabulary: GameLine, ExtraTag, Preferences…
    catalog.ts                Typed catalogue; getProduct, leavesOf, buyableProducts
    classification.ts         What every product is: REQUIREMENTS, PROVIDES
    selection.ts              Preferences -> the set of wanted requirement ids
    gift.ts                   The returning backer's gift
    solver.ts                 The search for the cheapest combination
    quote.ts                  A solution -> cart lines, shipping, tax, totals
    shipping.ts               The shipping table, typed out by hand
    destinations.ts           Countries -> shipping region and tax
    preferences.ts            Labels, defaults, and the share code
    currencies.ts             The currencies offered: code, name, symbol, where it goes
    money.ts                  Rates and writing amounts out
    msrp.ts                   Each item's retail price, and where the figure is from
    inflation.ts              Consumer prices in Wrocław's region, by quarter
    changes.ts                What has changed, by day: the "What's New?" list
  pages/index.vue             The one page
data/gamefound.json           The capture, committed
CHANGELOG.md                  Every notable change, by day (section 8.6)
public/                       CNAME, .nojekyll, favicon.svg, images/products/*.webp
scripts/
  capture-gamefound.js        Pasted into the browser console on Gamefound
  build-catalog.ts            Capture -> catalogue and images
  generate-fa-icons.ts        Font Awesome packages -> local SVG collection
tests/                        bun:test; support.ts has the helpers
.github/workflows/            ci.yml, deploy.yml; dependabot.yml beside them
.githooks/pre-commit          Lint and format check
```

The rule that shapes it: **`app/domain/` knows nothing about Vue or Nuxt.** The tests import it
directly, and the components only arrange what it returns.

## 6. Where the data comes from

### Prices, products and bundle contents

Gamefound sits behind Cloudflare bot protection, which answers scripts with a 403. **It is not
to be bypassed**: no scripted requests, no headless tricks, no spoofed headers. The catalogue is
read from a real browser session instead, asking Gamefound's page for exactly what the page
itself asks for.

1. Open the rewards page in a browser.
2. Paste `scripts/capture-gamefound.js` into the console. It reads `window.__INITIAL_STATE__`,
   calls the page's own endpoints (`getRewards`, `getAddons`, then `getProductDetails` and
   `getProductAddToCartModel` per product, one at a time with a 350 ms pause), follows every
   bundle down to its parts, and downloads `gamefound.json`.
3. Move it to `data/gamefound.json` and run `bun run catalog:build`. That validates the file
   (every product URL must start `https://gamefound.com/`), writes `app/data/catalog.json`, and
   stores each product image as a 640 px WebP in `public/images/products/<id>.webp`.
4. Run `bun test`. It fails if Gamefound has a product `classification.ts` does not know.
5. Read `git diff data/gamefound.json`. The capture lists products in order of id, so the diff
   is exactly what Gamefound changed: act on each line of it.

A product is buyable in the catalogue only if Gamefound says so **and** it is listed on the
rewards page.

**An image that already exists is kept**, even when Gamefound has replaced the picture. If the
diff shows a product's `image` has changed, delete its file in `public/images/products/` before
building, or build with `--force` to fetch every image again.

An agent driving a browser pane can run the same capture without the download, by keeping the
result on the page and reading it back. In a pane that is not on screen Gamefound's page never
mounts and `innerText` is empty, but `window.__INITIAL_STATE__` and the page's endpoints still
answer, and an update's text is in the props of its `ProjectUpdateContent` script — since
December 2026 `App.Views.UpdateView`, and the FAQ's `App.Views.FaqView`.

What the 8 October capture changed, against the 6 October one: product 125545 was renamed from
"Secret Add-on" to "Evolved Void Seeders", with a new description and picture, and it swapped
places with the Crew Logs in the listing. No price, bundle or category changed. Evolved
Carnomorphs and the new Scope crew member, from the same update, are free stretch goals inside
the Legacy pledges and are not products.

What the 10 October capture changed, against the 8 October one: the Salvation Pledge (125558)
has a new picture, with the Evolved Void Seeders box where the "Secret Add-on" placeholder was.
Nothing else: no price, bundle, category, option or place in the listing. Its abstract on
Gamefound still says "the SECRET add-on". Campaign Update #10, of the same day, named the Scope
crew member (Ian Vale) and added six Fleshbeasts to the Evolved Carnomorphs: free stretch goals
inside the Legacy pledges again, and not products.

What the 12 October capture changed, against the 10 October one: one word. The Salvation
Pledge's abstract no longer says it is for players who want "all" of Legacy's gameplay content.
The site ships that text and shows it nowhere. Nothing else: no price, bundle, picture,
category, option or place in the listing, and no finish priced differently inside a pledge.
Campaign Update #11, of the same day, revealed the Techie, a second new crew member class, with
a vote on who it is to be (Nico Ríos or Sora). Like the Scope it is a free stretch goal inside
the Legacy pledges, playable in Legacy, Infinity Mode and Retaliation, and not a product. The
update also says the Legacy Recharge Pack and the Crew Logs add-on gain content with every new
class; neither has changed in price. The catalogue was refreshed all the same, so that the
date in the site's footer says the prices have been read since the update.

What the 14 October capture changed, against the 12 October one: nothing in any product, nor in
the finishes priced inside the pledges; only Gamefound's own exchange rates, which the site
does not use. Campaign Update #12, of the same day, named Sora as the Techie; revealed twenty
more Evolved Carnomorphs, in two sculpts, with a vote on the second — called Metagorgers there,
and put right as Shamblers in Update #13; and
explained Infinity Mode, which is part of every Legacy pledge and not sold by itself. All of it
is free stretch-goal content or explanation, not products. The FAQ had one entry edited (on the
use of AI in the art) and one removed (whether Retaliation's Xyrians and Sangrevores can be
played semi-co-op or solo); neither touches what is sold or what it costs. The catalogue was
refreshed so that the footer's date follows the update, as before.

What the 16 October capture changed, against the 14 October one: again nothing in any product
or in the finishes inside the pledges. Campaign Update #13, of the same day, listed Infinity
Mode's own components; added a narrated companion app for iOS and Android, optional and with
English narration, for the Legacy and Zenith of Ruin campaigns; and corrected Update #12: the
creatures it revealed and put to the vote are Shamblers, not Metagorgers, and the second
sculpt won. All of it is free stretch-goal content, not products. The graphic stating the
Legacy MSRPs was re-issued with the Techie and the app on it, and the same figures (section
7.11). The FAQ had not changed. The catalogue was refreshed for the footer's date, as before.

What the 18 October capture changed, against the 16 October one: nothing in any product or in
the finishes inside the pledges. Campaign Update #14, of the same day, unlocked two stretch
goals for Infinity Mode — an Infinity Variety Pack of ten cards, and fifteen more TAC cards —
both free inside the Legacy pledges and not products. The graphic stating the Legacy MSRPs was
re-issued again, with the same figures (section 7.11). The FAQ had not changed. The catalogue
was refreshed for the footer's date, as before. The update also gave notice of new pledge
options and cosmetic add-ons on 20 October (section 13).

What the 20 October capture changed, against the 18 October one, after campaign Update #15:
eleven new products, and nothing else but the places in Gamefound's listing that they pushed
along. No price, bundle, picture, category or option of an existing product changed.

| Id     | Product                                      | Price          | Sold                      |
| ------ | -------------------------------------------- | -------------- | ------------------------- |
| 125604 | Nemesis Legacy Vengeance pledge              | 489.50 → 449   | Pledge                    |
| 129737 | Nemesis Legacy Vengeance pledge with BIG BOX | 539.50 → 489   | Pledge                    |
| 129738 | The ULTIMATE Pledge                          | 1578.50 → 1350 | Pledge                    |
| 125549 | Nemesis Legacy Alternative Character Sculpts | 19             | By itself                 |
| 125553 | Nemesis Legacy New Kings                     | 29             | By itself                 |
| 125554 | Nemesis Legacy New Cats                      | 18             | By itself                 |
| 129736 | Metal Malfunction Markers                    | 5              | By itself                 |
| 129734 | Space Bober Plushie                          | 15             | By itself                 |
| 129735 | Space Bober Hoodie                           | 30             | By itself                 |
| 125556 | BIG BOX Nemesis Legacy                       | 50             | Only in 129737            |
| 125605 | ADDITIONAL Recharge Pack for FREE            | 0              | Only in the three pledges |

- The Vengeance pledge is everything Legacy sells but the Big Box and the SAM Robot Pack, with
  a second Recharge Pack free. The one with the Big Box adds it, and is "available only in the
  SINGLE shipping option", everything being packed into the Big Box.
- The Ultimate Pledge is nearly everything of all four games: the Vengeance pledge's contents,
  and each older game's biggest pledge, less the trilogy's Big Boxes and Retaliation's Premium
  Synthetic Cards.
- The update also revealed the Xeno-Hunter, a third free crew class, put to a vote, and said it
  is the last to add pledges or cosmetic add-ons, but for a possible small Endgame add-on.
- The shipping table's image is the same file as before, so it does not price the new pledges;
  nor does Gamefound's data, which has no shipping price for any pledge, nor the FAQ, which had
  not changed. The graphic stating the Legacy MSRPs was re-issued with the same figures.

The whole campaign page was checked on 21 October 2026, at the owner's asking, after the
shipping table was found reissued (below). Every image in the story was listed and compared
with those seen before. New since: the pictures of Update #15's products, which the catalogue
has already; and in "Infinity Mode" and "Stretch Goals Spotlight", the graphics of Updates #12
to #15 — the Shamblers, the companion app, the Infinity Variety Pack and TAC cards, the
Xeno-Hunter vote — with no price or value in them. The graphic stating the Legacy MSRPs was the
one of 20 October. The rewards section's prices match the catalogue; the Vengeance pledge with
BIG BOX is the one pledge it dates to September 2028, the others to November 2027, as the
site's two waves have it. "Risks and challenges", "Refunds and cancellation" (a Stable Pledge
refund if a price estimate moves by more than 10%, and a tariff note for the US) and the rest
change nothing the site does. The FAQ had not changed, and there was no update after #15.

What the 21 October capture changed, against the 20 October one: the two Vengeance pledges'
names, now "Nemesis Legacy Vengeance Pledge" and "… Pledge with BIG BOX", with a capital P.
Nothing else.

What the 23 October capture changed, after campaign Update #16: one product was added, the
standalone `130111 Big Box Nemesis Legacy`, sold for €89 under the Legacy Cosmetic add-ons.
The `125556 BIG BOX Nemesis Legacy` remains a non-buyable €50 part inside the Vengeance pledge
with BIG BOX. They are the same physical box: `PROVIDES` maps the pledge's older id onto the
new requirement. No existing product's price, bundle, main picture, category, option or finish
changed. Gamefound changed every cart thumbnail URL from its `infoboxthumb` path to
`productimagethumb`; the main image URLs the site stores did not change.

Update #16, published 22 October, says Maria O'Sullivan won the Xeno-Hunter vote and Erik
O'Sullivan joins the Alternative Character Sculpts; adds twenty Metagorgers to the free Evolved
Carnomorphs stretch goals, with a vote on the second sculpt; and explains character progression
and deckbuilding. None is a separately priced product. The one catalogue change reverses
Update #15: the Legacy Big Box is now a separate add-on, after backer feedback. Its estimated
size is 660 × 380 × 280 mm. Its shipping has no final figure; the update says it will be less
than a Standard or Special Edition pledge's and more than a normal add-on's. The campaign page
still uses the 21 October shipping-table image, and no FAQ entry was edited after 19 October.

What the 26 October capture changed, after campaign Update #17: nothing in any product, price,
bundle, main picture, category, option or finish. Only Gamefound's own exchange rates changed.
Update #17, published 24 October, adds the free Infinity Variety Pack Vol. 2 — ten more Infinity
Mode cards — and announces the first Metagorger sculpt as the vote winner. It completes the
reveal of the Evolved Carnomorph race, including its cards, events, mutations, attacks,
adaptations and tokens; the race also works with Infinity Mode and Retaliation. None is a
separately priced product. The update promises a Monday announcement about Endgame, but no
subsequent update was live when checked at 09:30 UTC on Monday 26 October. The shipping-table
image is still the 21 October file, and no FAQ entry was edited after 19 October.

What the evening capture of 26 October changed, after campaign Update #18: nothing in any
product, price, bundle, main picture, category, option or finish, and each of the 245 items
inside the pledges has the same options as it has on its own. Gamefound's currency menu has
gained the Mexican peso (MXN), which the site now offers too (section 7.8). The page's state
also changed shape: the menu is now `globalDisplayCurrencies`, lists the euro among the others,
and gives each a `factor` and a `commissionRate` where it gave `relativeFactor` and
`relativeFactorWithCommission`. The capture script reads either, leaves the euro out as before,
and works out the commissioned figure as `factor / (1 + commissionRate)`, which gives exactly the
figures Gamefound used to state. The site uses only the codes.

Update #18, published 26 October at 20:20 UTC (21:20 CET), reveals the last main-campaign
stretch goal, the Space Bober first-player token (a miniature in the Special Edition, a standee
in both), free inside the Legacy pledges. It spotlights Zenith of Ruin, which the catalogue
already has, with its component list and no price. It explains the Endgame: one more Infinity
Mode card for each hour it lasts, some chosen by vote; those cards are free stretch goals. An
optional Endgame add-on, "a fun keepsake", is to be revealed on 27 October between 17:00 and
19:00 CET and put on sale within the first minute of the Endgame, at about 20:00 CET. The
graphic stating the Legacy MSRPs was reissued with the Space Bober and the Endgame Adventure on
it, and the same figures (section 7.11). Twenty-four of the campaign page's graphics have file
names not recorded here before: that graphic, and the stretch-goal spotlights of every day of
the campaign. None carries a price. The shipping-table image is still the 21 October file, and
no FAQ entry was edited after 19 October.

What the capture of 27 October changed, taken at 19:24 UTC as the Endgame began, after
campaign Updates #19 and #20: one product was added, `130479 Xyrian Collector (Endgame
add-on)`, €8 in a new "Endgame" category inside the Nemesis Legacy add-ons, with Sundrop at
€1 more, fully painted at €2 more, and a choice of language. It is in no pledge. The new
category comes first among the Legacy add-ons, which moved the Legacy gameplay and cosmetic
categories one place down Gamefound's order and so changed most products' place in the
listing; nothing else about them changed. No existing product's price, bundle, main picture,
option or finish changed, and each of the 245 items inside the pledges has the same options
as it has on its own. In the Endgame the page's `campaignEnd` is the moving deadline (19:33
UTC when captured), and `campaignEndScheduledAt` keeps the main campaign's 19:00 UTC; the
site uses neither.

Update #19, published 27 October at 16:42 UTC, marks €10 million with a stretch goal: the
narrated companion app of Update #13 in every language the campaign sells (English, Polish,
German, French, Italian, Spanish and Czech). It explains the Endgame: once the main campaign
ends at 20:00 CET, a new backer or an addition to a pledge resets a ten-minute countdown, once
per backer. And it reveals the Xyrian Collector: a miniature and a standee, 25 Xyrian
Interaction and Event cards and 5 tokens, "created specifically for Infinity Mode" and in no
pledge. Update #20, published at 19:14 UTC, says the campaign is now Gamefound's most funded
in euros, puts the Xyrian Collector on sale, and begins the Endgame Adventure: one more free
Infinity Mode card for each completed hour, the first 24 prepared, with a vote choosing what
the next batch is about. The graphic stating the Legacy MSRPs was reissued again with the same
figures (section 7.11). The shipping-table image is still the 21 October file, and the FAQ has
not changed.

What the capture of 28 October changed, taken at 21:12 UTC with the Endgame still running,
after campaign Update #21: nothing in any product, price, bundle, main picture, category,
option, finish or place in the listing, and each of the 245 items inside the pledges has the
same options as it has on its own. Only Gamefound's own exchange rates and the Endgame's moving
deadline changed. Update #21, published 28 October at 19:00 UTC, says the campaign is now the
most funded board game crowdfunding ever, and unlocks the first 24 Endgame Infinity Mode
cards, shown on the campaign page as one stretch goal, the "Day 1 Endgame Adventure Deck". The
first vote chose crew support and cooperation, with contagion and parasites, for the next 24.
A second vote chooses between 24 more regular cards and 6 HOLO cards, one for every four hours.
All of it is free stretch-goal content, not products. The graphic stating the Legacy MSRPs is
now two images, of which the first, `richtext/bce4edfa-5305-4fff-8237-4da7949dc7d5.png`, still
reads €199 and €99 (section 7.11). The shipping-table image is still the 21 October file, and
the FAQ has not changed.

What the capture of 29 October changed, taken at 20:33 UTC with the Endgame still running,
after campaign Update #22: one product's abstract. The Salvation Pledge's now names "the Void
Seeders add-on" where it said "the SECRET add-on" (see 10 October above); the site ships that
text and shows it nowhere. No price, bundle, main picture, category, option, finish or place in
the listing changed, and each of the 245 items inside the pledges has the same options as it
has on its own. Update #22, published 29 October at 19:09 UTC, unlocks the second 24 free
Endgame cards, the "Day 2 Endgame Adventure Deck", 48 in all. The second vote chose the
Armory, so the third day unlocks one HOLO card, on Equipment and Objectives, for every four
hours. After 72 hours it returns to one regular card an hour, whichever way the third vote
goes. All of it is free stretch-goal content, not products. The graphic stating the Legacy
MSRPs is one image again, `richtext/e430c10a-ffb2-48b4-a4d3-b5e26cdc1c8a.png`, with the same
€199 and €99 (section 7.11). The shipping-table image is still the 21 October file, and the FAQ
has not changed.

What the capture of 31 October changed, taken at 21:19 UTC with the Endgame still running,
after campaign Updates #23 and #24: nothing in any product, price, bundle, main picture,
category, option, finish or place in the listing, and each of the 245 items inside the pledges
has the same options as it has on its own. Only Gamefound's own exchange rates and the Endgame's
moving deadline changed. Update #23, published 30 October at 19:03 UTC, marks 72 hours, the
longest Endgame of any Awaken Realms campaign, and unlocks the six HOLO cards, the "Day 3
Endgame Adventure Deck". Update #24, published 31 October at 19:02 UTC, marks 96 hours and
unlocks 24 more cards, 78 in all, as the page's own graphic says. The third vote leaned that
day's cards toward risk and hazards, and the fourth leans the next day's toward cooperation.
The fifth, on which of two characters is the traitor, chooses the story; either way the cards
after 120 hours are about the traitor mechanic. All of it is free stretch-goal content, not
products. The graphic stating the Legacy MSRPs was reissued again,
`richtext/86f2505c-5d0f-4208-8f6b-de165255d08c.png`, with the same €199 and €99 (section
7.11). The shipping-table image is still the 21 October file, and the FAQ has not changed.

What the capture of 2 November changed, taken at 08:57 UTC with the Endgame still running,
after campaign Update #25: nothing in any product, price, bundle, main picture, category,
option, finish or place in the listing, and each of the 245 items inside the 19 pledges has the
same options as it has on its own. Gamefound's own exchange rates had not moved either; only
the capture time and the Endgame's moving deadline changed. Update #25, published 1 November
at 19:03 UTC, marks 120 hours, with over 15,500 backers having extended the Endgame, and
unlocks 24 more cards, the "Day 5 Endgame Adventure Deck", 102 in all, as the page's own
graphic says. The fifth vote named the Surgeon as the traitor, with 57.18% of 7,824 votes. The
sixth chooses how to face two Reapers at the wormhole, and so whether the cards after 144
hours lean toward crew interactions, objectives and missions, or legendary actions. All of it
is free stretch-goal content, not products. The graphic stating the Legacy MSRPs was reissued
again, `richtext/abff0f6b-7495-4bb2-8fb4-3fa12e238d9d.png`, with the same €199 and €99
(section 7.11). The shipping-table image is still the 21 October file. The FAQ has not changed:
27 entries, the most recently edited on 13 October.

What the evening capture of 2 November changed, taken at 19:37 UTC with the Endgame still
running, after campaign Update #26: nothing in any product, price, bundle, main picture,
category, option, finish or place in the listing, and each of the 245 items inside the pledges
has the same options as it has on its own. Only Gamefound's own exchange rates and the Endgame's
moving deadline changed. Update #26, published 2 November at 19:06 UTC, marks 144 hours, with
over 16,300 backers having extended the Endgame, and unlocks the sixth day's 24 cards, 126 in
all, as the page's own graphic says. The sixth vote chose to duel the Reapers, with 40.97% of
8,245 votes. The seventh chooses whether the cards after 168 hours lean toward mission and
personal objectives, or equipment, crafting and scavenging. All of it is free stretch-goal
content, not products. The graphic stating the Legacy MSRPs was reissued once more,
`richtext/5bc23cfd-9fc1-4170-8685-2c8159313285.png`, with the same €199 and €99 (section
7.11). The shipping-table image is still the 21 October file, and the FAQ has not changed.

What the capture of 3 November changed, taken at 19:34 UTC with the Endgame still running,
after campaign Update #27: nothing in any product, price, bundle, main picture, category,
option, finish or place in the listing, and each of the 245 items inside the pledges has the
same options as it has on its own. Only Gamefound's own exchange rates and the Endgame's moving
deadline changed. Update #27, published 3 November at 19:22 UTC, marks 168 hours, with over
17,000 backers having extended the Endgame, and unlocks the seventh day's 24 cards, 150 in all,
as the campaign page's graphic says. The seventh vote chose the narrow corridors, with 61.06% of
8,261 votes, so the eighth day's cards lean toward equipment, crafting and scavenging. They are
the last: cards stop at 20:00 CET on 4 November, 174 at most. The eighth and final vote, on
saving the Scrapper or taking the Starburner, chooses only how the story ends. Should the
Endgame outlast The Witcher: Legacy's record of 7 days, 6 hours and 20 minutes, at 02:20 CET on
4 November, Awaken Realms promise an update that morning. All of it is free stretch-goal
content, not products. The update's one graphic is the Endgame Adventure's; the campaign page's
graphic stating the Legacy MSRPs was reissued once more,
`richtext/a21a2764-c04c-41bd-a81a-d9ddf41b5eb8.png`, with the same €199 and €99 (section
7.11). The shipping-table image is still the 21 October file, and the FAQ has not changed.

What the capture of 4 November changed, taken at 22:50 UTC with the Endgame still running,
after campaign Updates #28 and #29: nothing in any product, price, bundle, main picture,
category, option, finish or place in the listing, and each of the 245 items inside the pledges
has the same options as it has on its own. Only Gamefound's own exchange rates and the Endgame's
moving deadline changed. Update #28, published 4 November at 11:26 UTC, says the Endgame is now
the longest ever, past The Witcher: Legacy's record, and marks it with a free stretch goal: the
Alternative Intruder Queen Deck, a second HP deck for the Evolved Queen in Infinity Mode, of 10
Queen health cards and 2 help cards. Update #29, published 4 November at 19:00 UTC, marks eight
days, with almost 18,000 backers, and the end of the eighth day's 24 cards: 174 Endgame cards,
all there are to unlock, and 187 with the Queen deck and one more, an EPIC HOLO card honouring
the backers' #GalaxyEndWatch. The final vote chose to save the Scrapper, with 4,252 votes,
51.55%, and the story ends there. The Endgame's countdown still runs, but Update #27 made the
eighth day's cards the last. All of it is free stretch-goal content, not products. The campaign
page's graphic stating the Legacy MSRPs was reissued once more,
`richtext/23dfefcf-df11-4842-ba39-c647b6cca694.png`, with the same €199 and €99 (section
7.11). The shipping-table image is still the 21 October file, and the FAQ has not changed.

What the capture of 5 November changed, taken at 10:02 UTC after the campaign had ended:
nothing in any product, price, bundle, main picture, category, option, finish or place in the
listing, and each of the 245 items inside the pledges has the same options as it has on its
own. Only Gamefound's own exchange rates and `campaignEnd` changed. That field is now the real
close, `2026-11-05T07:49:42.443Z`, rather than the Endgame's moving deadline;
`campaignEndScheduledAt` is still 27 October 19:00 UTC. Gamefound's page has `isOpenForOrders`
false, `endgameState` null, and `projectPhaseChangedAt` of 07:50 UTC. It shows €13,229,316.31
raised by 34,789 backers, 26,458.63% of the €50,000 goal, of which 18,233 backers and
€2,249,764.40 came in the Endgame. There is no Update #30: the updates list still ends at #29.
The shipping-table image is still the 21 October file
(`richtext/bb49167e-50e2-4402-a582-4746e52022fc.png`). The graphic stating the Legacy MSRPs is
still `richtext/23dfefcf-df11-4842-ba39-c647b6cca694.png`, with the same €199 and €99
(section 7.11). The FAQ has not changed: 27 entries, the most recently edited on 13 October.

The Endgame ran from 19:00 UTC on 27 October to 07:49:42 UTC on 5 November: 8 days, 12 hours
and 49 minutes. The site reports those figures on a banner below the style and currency row
(`CampaignEndedBanner`, section 8.2), with a link to the campaign page. The banner follows the
selected style, with a glow on its frame like the total.

What the capture of 18 December changed, taken at 10:04 UTC with the pledge manager open,
after campaign Update #30: three products were added, and nothing else but the places in
Gamefound's listing they pushed along and Gamefound's own exchange rates. No existing
product's price, bundle, main picture, category, option or finish changed, and each of the 245
items inside the 19 pledges has the same options as it has on its own.

| Id     | Product                             | Price | Sold                      |
| ------ | ----------------------------------- | ----- | ------------------------- |
| 132373 | Nemesis Legacy T-shirt (version #1) | 16    | By itself, in Merchandise |
| 132374 | Nemesis Legacy T-shirt (version #2) | 16    | By itself, in Merchandise |
| 132375 | Nemesis Legacy T-shirt (version #3) | 16    | By itself, in Merchandise |

Each has a size, XS to XXXL, at no difference in price. They are first among the Merchandise,
ahead of the hoodies. Gamefound's page went to phase 40, open for orders again, at 12:05 UTC on
16 December (`projectPhaseChangedAt`, `isOpenForOrders` true). The campaign's own figures are
as they were at close, 34,789 backers and €13,229,316.31; beside them the page now counts
35,451 backers and €13,829,201.46 in all, with the pledge manager. The updates list ends at
#30.

Update #30, published 17 December at 20:31 UTC, is the first after the campaign:

- **The pledge manager is open, and late pledges with it**, for the same rewards as the
  campaign's backers. It stays open "for a few months". A pledge can be raised there but only
  lowered through Awaken Realms' support. Courier or economic shipping is fixed per country.
- **Three T-shirts**, designed for Awaken Realms' staff at SPIEL Essen 2026, in the Merchandise
  at €16 each (the table above). The site has them under Hoodies & T-shirts (section 7.1).
- **Which Legacy items ship in which wave**, item by item, in a graphic
  (`richtext/d8adaadf-8bc5-4abc-89cf-a81366930383.png`). More of Legacy is in the first than
  the site had assumed (section 7.6). A timeline graphic gives the English edition's waves as
  Q4 2027 and Q3 2028, as before, and the other languages' as Q2 2028 and Q4 2028; the site
  said "6–7 months later" for those, and now gives the quarters. A help sheet repeats that
  only the older games are a single shipment, and that the Vengeance Pledge with BIG BOX is
  single shipping only.
- **Pledge shipping has gone up**: "approximately 1–2 EUR for the basic pledge levels and up to
  over 4 EUR for the largest pledges", after the euro fell about 2.5% against the dollar. No
  new table was published (below).
- Development news (Rob Daviau and Jaime Barriga's first complete Core Box campaign, now in
  playtesting; miniatures for production from January; Retaliation Big Box tray samples), a
  browser demo of the first scenario on Gamefound Play in January 2027, and a holiday break
  from 23 December to 10 January. None of it touches what is sold or what it costs.

The project story now opens with a "Late pledge is available now!" banner. The shipping-table
image is still the 21 October file, and the graphic stating the Legacy MSRPs is still
`richtext/23dfefcf-df11-4842-ba39-c647b6cca694.png`, with the same €199 and €99 (section 7.11).
The FAQ has not changed: 27 entries, the most recently edited on 13 October. Its 6 October
entry on what ships in each wave is the older account that Update #30 replaces.

How an update is checked, as these were: read its text and look at its graphics; capture
again and compare; see that the shipping table's file name has not changed (below) and that
the graphic stating the MSRPs still reads the same (section 7.11); and read the FAQ, whose
entries each carry the date they were last edited, in the props of the page's
`ProjectFaqContent` script. A pledge's own cart options, item by item, are in
`productSetItems` of `getProductAddToCartModel` for the pledge; the capture only keeps each
item's own.

### Shipping

The campaign publishes its shipping table as an image, so `app/domain/shipping.ts` is typed out
by hand from it. It prices pledges only. The same image says add-on shipping "will be calculated
in pledge manager", so an add-on has no shipping price and none is invented.

Update #30 says the pledge manager charges a little more for pledges than the table, about
€1–2 for the basic pledges and up to over €4 for the largest, and publishes no new figures.
The table is kept as typed, and the quote says so wherever it counts pledge shipping
(`QuoteNotes`). The pledge manager works out every order's shipping at checkout, add-ons
included, but only for a signed-in backer with an address, so the site still cannot read it.

Update #16 is more specific about the standalone Legacy Big Box without giving a number:
shipping it will be high, less than shipping a Standard or Special Edition pledge but more than
a normal add-on. An order containing it repeats that warning. The solver still leaves all add-on
shipping out of its comparison, and the quote leaves the box's shipping unpriced.

The table typed out is the image under the "Estimated shipping" heading of the project page,
whose file is `richtext/bb49167e-50e2-4402-a582-4746e52022fc.png`. Gamefound gives a replaced
image a new file name, so a different name there means the table has changed and must be typed
out again. Comparing the old image with the new, pixel row by pixel row, shows exactly which
parts changed.

It was `richtext/c1e9f274-85d9-43af-92ab-071d32f91c44.png` until 20 October 2026. The
replacement, seen on 21 October, is the same size and changes four tables only: a "Vengeance
Pledge" column added to the Legacy split and single tables, and an "Ultimate Pledge" column to
the two 4 x Core tables. Every figure already typed out is unchanged.

| Pledge             | Split: EU, rest of Europe, USA, Canada, ANZO, Asia 1, Asia 2, rest of world, Poland, UK | Single                                          |
| ------------------ | --------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Vengeance (125604) | 63, 89, 69, 85, 85, 85, 149, 149, 29, 65                                                | 47, 69, 52, 65, 65, 65, 119, 119, 22, 49        |
| ULTIMATE (129738)  | 165, 239, 179, 219, 219, 219, 415, 415, 75, 165                                         | 145, 199, 149, 189, 189, 189, 359, 359, 65, 145 |

**The Vengeance pledge with BIG BOX is still not in it** (`UNPRICED_PLEDGES` in
`shipping.ts`). Its shipping is not invented. **[reading]** It is counted at the least it can
be (`shippingFloorOf`): the dearest published shipping of the pledges it holds the whole of,
since sending more cannot cost less. It holds all of the Vengeance pledge, so it is at least
that pledge's single price (€49 to the UK). The page says the figure is the least, and why
(section 7.6). When the campaign prices it, give it a tier and take it out of that set.

Why: at first their shipping was left out, as an add-on's is. That made an unpriced pledge
look cheaper to have than the priced ones it holds. The owner found it on 20 October 2026: with
every extra but the Big Boxes the answer was the ULTIMATE Pledge (€1,378 in rewards, €1,653.60
in all to the UK); leaving out Hoodies and Cats too, it was the 4 x Core Pledge and add-ons —
€7.50 less in rewards, rightly chosen, but €1,761.00 in all, with the 4 x Core Pledge's €97
shipping counted and the ULTIMATE's counted as nothing. With the floor the first is €1,770.00,
and a test holds that the second comes to less.

### What is hand-maintained

| File                           | Why it cannot be generated                                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `app/domain/classification.ts` | Gamefound does not say what a product _is_, or what equals what                                                           |
| `app/domain/shipping.ts`       | Published as an image                                                                                                     |
| `app/domain/destinations.ts`   | Tax rates and which taxes the campaign collects, from its own notes                                                       |
| `app/domain/gift.ts`           | Announced in campaign Update #6, not in the catalogue                                                                     |
| `app/domain/currencies.ts`     | Symbols and where they go are convention, looked up; which are offered follows from Gamefound's menu and the destinations |
| `app/domain/msrp.ts`           | Read off graphics on the campaign pages, and off the earlier projects' price lists                                        |
| `app/domain/inflation.ts`      | Statistics Poland's quarterly figures, copied in; one line more each quarter                                              |

### The pledges at capture

Prices are euros, list then effective where they differ. The tier is the shipping column.

| Id     | Pledge                           | Price          | Shipping tier                    |
| ------ | -------------------------------- | -------------- | -------------------------------- |
| 125535 | Legacy Core Pledge (Standard)    | 89             | `LEGACY_CORE`                    |
| 120364 | Legacy Core Pledge (Special)     | 129            | `LEGACY_CORE`                    |
| 125557 | Legacy Collector's Pledge        | 212 → 205      | `LEGACY_COLLECTOR`               |
| 125558 | Legacy Salvation Pledge          | 281.50 → 269   | `LEGACY_SALVATION`               |
| 125606 | 4 x Core Pledge (all four games) | 462 → 419      | `FOUR_CORE`                      |
| 125507 | Nemesis OG pledge                | 109            | `CORE`                           |
| 125510 | OG Collector's Pledge            | 201 → 195      | `OG_COLLECTOR_CAPTAIN`           |
| 125511 | OG Captain's Pledge              | 241 → 229      | `OG_COLLECTOR_CAPTAIN`           |
| 125512 | OG Intruder Pledge               | 435 → 399      | `OG_INTRUDER`                    |
| 125514 | Lockdown pledge                  | 115            | `CORE`                           |
| 125519 | Lockdown Collector's Pledge      | 149 → 145      | `LOCKDOWN_COLLECTOR`             |
| 125522 | Lockdown Martian Pledge          | 253 → 235      | `LOCKDOWN_MARTIAN`               |
| 125523 | Retaliation pledge               | 109            | `CORE`                           |
| 125527 | Retaliation Collector's Pledge   | 182 → 175      | `RETALIATION_COLLECTOR_MILITARY` |
| 125528 | Retaliation Military Pledge      | 223 → 209      | `RETALIATION_COLLECTOR_MILITARY` |
| 125529 | Retaliation Veteran Pledge       | 401 → 369      | `RETALIATION_VETERAN`            |
| 125604 | Legacy Vengeance Pledge          | 489.50 → 449   | `LEGACY_VENGEANCE`               |
| 129737 | Legacy Vengeance with BIG BOX    | 539.50 → 489   | Not priced; single shipping only |
| 129738 | The ULTIMATE Pledge              | 1578.50 → 1350 | `ULTIMATE`                       |

A test holds the invariant: every set containing a core box has a shipping tier or is named
as not priced, never both, and nothing else has either.

## 7. How it decides — the rules

### 7.1 Classification

- Every single item is one `Requirement`: an id, the game it belongs to, and a tag (`core` or
  one of the sixteen extras).
- **[reading]** Two switches exist that the brief did not list, because the catalogue needs
  them: **Nemesis Legacy** (on by default; it is the campaign's own game) and **Expansions**
  (tag `gameplay`: the gameplay add-ons, such as Carnomorphs or Zenith of Ruin).
- **[reading]** Legacy's core comes in two editions. Its Special items stand in for the
  Standard ones (`PROVIDES`), because miniatures do everything standees do. That is what lets
  the four-game bundle be the answer for a Standard backer, and it is: it is cheaper.
- The older three games only come with miniatures, so the edition choice is disabled unless
  Legacy is included.
- Other stand-ins: the OG "Stretch Goals" box inside the pledges equals Aftermath and Void
  Seeders, which are sold separately; the Lockdown one equals the Lockdown Stretch Goals sold
  separately; the All Promos Bundle equals the four promo packs; the larger Legacy sleeve set
  covers the smaller.
- **[reading]** Four accessories are for the _add-ons_ of their game (`needs: 'gameplay'`):
  the Legacy and Retaliation "Add-ons" acrylic packs and sleeve sets. Their switch does not
  reach them until that game has an expansion asked for.
- **[reading]** Six add-ons are played in a second game besides the one they are sold with
  (`alsoWith`), by Gamefound's own description. With either game included, their switch takes
  them; with neither, it passes them over and names both. They stay listed in the cart under
  the game they are sold with.

  | Add-on                           | Sold with | Also goes with | Gamefound's words                                             |
  | -------------------------------- | --------- | -------------- | ------------------------------------------------------------- |
  | Evolved Void Seeders (125545)    | Legacy    | Retaliation    | "content for both the Infinity Mode and Nemesis: Retaliation" |
  | Carnomorph Expansion (125204)    | OG        | Lockdown       | "will work with classic Nemesis, Aftermath, and Lockdown"     |
  | Medic Character Pack (125205)    | OG        | Lockdown       | "the original Nemesis crew … or one of the Mars survivors"    |
  | Nemesis Constructs Pack (125233) | OG        | Lockdown       | "for Nemesis and Nemesis Lockdown with all expansions"        |
  | Aftermath Expansion 2.0 (125198) | OG        | Lockdown       | "Also works with Nemesis Lockdown"                            |
  | Void Seeders Expansion (125203)  | OG        | Lockdown       | "will work with classic Nemesis, Aftermath, and Lockdown"     |

  So Expansions with only Lockdown included means the Carnomorphs, the Medic, Aftermath and
  Void Seeders, and Terrain with only Lockdown means the Constructs Pack — not every game's,
  as it was before these were recorded.

- **[owner]** Aftermath is listed under Expansions. It never left the catalogue: it was
  classed as part of the original game and nothing more, because every pledge for that game
  holds it, in the "Nemesis Stretch Goals (Special Edition)" box that is Aftermath and Void
  Seeders together. Whatever is classed `core` has no switch, so it was listed nowhere, and
  could not be had without the game. Gamefound sells it by itself too.
- **[reading]** Five items are like that — in every pledge for their game, and sold on their
  own — and all five are now Expansions items marked `withPledge`: Aftermath, the Void Seeders
  Expansion, the Lockdown Stretch Goals, the Retaliation Stretch Goals and the Legacy Recharge
  Pack. With its game included, such an item comes regardless: it is listed as there already
  ("Comes with the Nemesis OG pledge, in its Nemesis Stretch Goals (Special Edition)"),
  cannot be left out, costs nothing more, and is no part of what the switch counts. Without
  its game it is an extra like any other. Aftermath and Void Seeders also go with Lockdown,
  by Gamefound's wording, as the Carnomorphs do: so Expansions with only Lockdown now takes
  all four.
- A test holds that every single item on sale is under some switch, so that nothing sold can
  go missing from the page this way again; another, that an item is only said to come with a
  pledge where every pledge for its game holds it.
- Every other item was checked against Gamefound's category and description on 8 October 2026
  and is classified as Gamefound has it.
- Campaign Update #15's add-ons are all Legacy's: the New Cats under Cats; the New Kings and
  the Alternative Character Sculpts under Alternative Sculpts; the Space Bober under Plushes and
  Hoodies; the Legacy Big Box under BIG BOX(es). So each of those switches, with Legacy on, now
  reaches Legacy's own instead of every game's.
- **[owner]** Update #30's three T-shirts are Legacy's, under the Hoodies switch, renamed
  **Hoodies & T-shirts** (tag `hoodie`, unchanged, so share codes are too). Of the options
  offered — that, "Clothing", or a switch of their own — it keeps sixteen switches, an even
  number. With Legacy on, the switch reaches the Space Bober Hoodie and the three shirts.
- **[owner]** The Metal Malfunction Markers, which replace the Core Box's plastic ones, have a
  switch of their own, **Metal Markers** (tag `markers`), shown after Acrylic Packs. The owner's
  reason: it makes sixteen switches, an even number of cards. It was briefly under Acrylic
  Packs, before anything was pushed. Being Legacy's alone, the switch takes them with any
  games or none, as the Dice Tray's does.
- Update #16 reversed the pledge-only rule for the Legacy Big Box. The switch now asks for the
  standalone €89 product `130111`; the box inside the Vengeance pledge remains `125556` and
  provides the same requirement. Asking for the game and Big Box alone therefore brings the
  €129 Core Pledge and the add-on (€218), not the €489 Vengeance pledge. A single-item pick in
  an older shared link is migrated from the old id to the new one when it is read. All four
  games with every extra now brings the ULTIMATE Pledge and six add-ons for €1,674, down from
  €1,727.
- **[reading]** The Xyrian Collector, Update #20's Endgame add-on, is under Expansions as a
  Legacy item: its cards and tokens are "created specifically for Infinity Mode", which every
  Legacy pledge holds, and no pledge includes it. Expansions with Legacy now always adds its
  €8, so all four games with every extra comes to €1,682, up from €1,674.
- "ADDITIONAL Recharge Pack for FREE", inside the three new pledges, stands in for the Legacy
  Recharge Pack (`PROVIDES`), which they also hold: a second copy, at nothing. It is the only
  product priced at nothing, and a test allows that only for a part of a pledge.

### 7.2 What the switches ask for

- A game's switch asks for its core, in the edition chosen. Core items cannot be picked or left
  one by one.
- **[owner]** An add-on is never restricted by which games are included.
- **[reading]** So an extras switch reaches (`isInScope`) the items of its category that go
  with the included games — **or the whole category, where none of it does.** Playmats with
  only Legacy on means the Legacy playmat; the Dice Tray, which only exists for OG, is taken
  with any games or none.
- **[owner]** Under each switch, every item of the category is listed for all four games, and
  any one can be ticked or unticked. A pick wins over the switch.
- Items the switch does not reach are shown with the reason ("For Nemesis Lockdown, which is
  not included") and "Tick it to take it anyway." They do not count against the category being
  fully on.
- **[owner]** The switch has three states: `on`, `off`, `some`. It is `off` with nothing
  wanted, `on` when everything it reaches is wanted, otherwise `some`. Pressing it turns the
  category fully on unless it already is, and forgets the picks inside it.
- A pick is stored only when it disagrees with what the switch would do anyway
  (`setItem`). "All" and "None" clear every pick.
- **Reset** returns the order to its defaults but keeps destination and currency, which are
  about the visitor and not the order.
- Quantities are always one of each.

### 7.3 The Classic Crew

**[owner]** At first: "The Classic Crew is not needed if both Nemesis and Nemesis Lockdown are
enabled, but is needed if only one is and any combination of Retaliation and/or Legacy."

**[owner]** Changed on 21 October 2026: **only for Retaliation**, not for Legacy. Gamefound
calls the Classic Crew "compatible with Nemesis Retaliation", and the campaign's FAQ says
"The content from previous campaigns will NOT be compatible with Nemesis: Legacy". The owner
had understood that whatever works in Retaliation works in Legacy's Infinity Mode; the FAQ
says otherwise, so the owner chose to follow it.

As built (`needsClassicCrew`): wanted when Retaliation is included **and not both** OG and
Lockdown are.

- **[reading]** That includes the case where neither OG nor Lockdown is included.
- **[reading]** It still sits behind the Alternative Sculpts switch, like any other sculpt.
- Without Retaliation the switch passes it over, saying "Only needed for Retaliation without
  both Nemesis OG and Lockdown"; it can still be ticked, for a Legacy order too.
- It is a Retaliation product, so the cart lists it under Retaliation.

### 7.4 The returning backer's gift

From campaign Update #6: anyone who has backed Nemesis before gets the SAM Robot Pack free.

- **[owner]** On 10 October 2026 the owner asked for the gift to be brought into line with the
  campaign's FAQ, which differs from what was first built on two points. They are the next two.
- The gift is the ordinary €8 add-on (product 128018), and the backer adds it to the cart like
  anything else: the FAQ says to find it among the add-ons and choose the one at 0,00 €, one
  to an order. (As first built, the pledge manager was to add it by itself.) A capture is made
  signed out, so it never sees that free listing; the cart line is product 128018 at no
  charge, links to it, and says which one to take.
- Its shipping is not free: the FAQ says the charges are adjusted for its weight. So it is
  counted in the "Plus shipping for…" warning with the other add-ons. (As first built, it
  shipped free and was left out.)
- **[owner]** The switch, "I’ve backed Nemesis before", is the first panel on the page and is
  **off by default**.
- **[reading]** With the switch on, the pack is listed automatically only when Legacy is
  included, since it is played in Legacy. Otherwise it can be ticked under Expansions, and is
  free there too. It can also be unticked.
- In the cart it shows "Free", carries the badge "Returning backer gift" and the line "On
  Gamefound, add the one listed at €0.00 for returning backers.", and is numbered and counted
  among the cart lines to add like the rest.
- Its list price still counts in "Reward value", so it shows as an €8 saving.
- With the switch off it is an ordinary Expansions add-on.

### 7.5 The search

Choosing what to buy is weighted set cover. `solver.ts` solves it **exactly**; nothing is
approximated.

- An offer's cost is `[price, items, shipping]`, compared in that order.
  - **Price** of the rewards decides.
  - **Fewer cart items** breaks a tie, so a bundle beats its own parts at the same price.
  - **Published shipping** is only the last tie-break.
- **[reading]** Shipping is deliberately not part of the ranking. Only pledges have a shipping
  price, so counting it would wrongly favour buying everything as separate add-ons. The page
  says so under "Good to know".
- **[owner]** A bundle with unwanted things in it wins whenever it is cheaper. Those things are
  reported as bonuses.
- Method: offers covering one wanted item are singles (the cheapest is kept); the rest are
  bundles. Bundles that another bundle or their own singles beat are dropped. The search then
  takes the bundle overlapping most others, tries the answer with and without it, and splits
  what remains into groups that share nothing — which fall apart into one small problem per
  game.
- It runs in about a millisecond, so the page simply recomputes on every change.
- The tests check it against a brute-force search over random switch and pick combinations.
  Keep that test: it is the proof that the solver is exact.
- Something wanted that nothing sells is set aside (`Quote.unavailable`) and reported, rather
  than failing the whole quote.

### 7.6 The quote

All sums are in euro cents.

| Figure          | Definition                                                                    |
| --------------- | ----------------------------------------------------------------------------- |
| `listTotal`     | The cart lines' list prices. Shown as "Reward value"                          |
| `itemsTotal`    | What the lines cost: effective prices, nothing for a gift. Shown as "Rewards" |
| `savings`       | `listTotal − itemsTotal`: bundle discounts plus any gift. Shown as "Saving"   |
| `finishTotal`   | The miniatures surcharge (below)                                              |
| `shippingTotal` | The pledges' published shipping, and the least for one not priced (§6)        |
| `rewardsTax`    | `round((items + finish) × rate ÷ 100)`. Shown as "VAT on rewards"             |
| `shippingTax`   | `round(shipping × rate ÷ 100)`. Shown as "VAT on shipping"                    |
| `taxTotal`      | `rewardsTax + shippingTax`                                                    |
| `total`         | `items + finish + shipping + tax`. Shown as "Total to pay"                    |

- **Finish** **[reading]**: an addition to the brief. Each wanted item that offers Sundrop or
  Painted adds its own surcharge. It is not charged on bonus items, nor on Special-edition
  items that a Standard backer only received through a bundle.
- **Stretch goals take their Core Box's finish.** Campaign Update #10: "Your Stretch Goal
  miniatures will always MATCH the finish selected for your Core Box", with no choice of their
  own. Gamefound's cart agreed for three games and not the fourth, read from each pledge's own
  options on 10 October 2026, and the same on 12, 14, 16 and 18 October (euros, Sundrop / fully
  painted):

  | Pledge           | Core Box   | Its Stretch Goals box     | The site charges |
  | ---------------- | ---------- | ------------------------- | ---------------- |
  | Legacy (Special) | +33 / +124 | No finish option          | 33 / 124         |
  | OG               | +30 / +75  | No finish option          | 30 / 75          |
  | Lockdown         | +35 / +85  | No finish option          | 35 / 85          |
  | Retaliation      | +26 / +125 | Its own option, +13 / +59 | 39 / 184         |

  The site charges what the cart charges, so both for Retaliation. **[owner]** The line under
  "Miniatures finish" says it, in words the builder proposed and the owner approved: "Stretch
  goals take their Core Box’s finish. Only Retaliation’s are charged for it separately." A
  test pins that sentence to the catalogue: it fails if any pledge's Stretch Goals gain or
  lose a finish price, and the sentence then has to change. An expansion bought on its own —
  Aftermath for a Lockdown order, say — is an add-on with a finish price of its own, and is
  charged it.

- **Shipping modes**: only the Legacy pledges and the four-game bundle are cheaper sent at
  once. The older games ship once either way, at one price.
- **[owner] Split shipping is only offered where there is something to split.** The first
  shipment is everything from the older games and the Legacy items campaign Update #30 lists
  for it: the Core Box, Infinity Mode, the Recharge Packs, the Crew Logs, SAM, the Xyrian
  Collector, the Terrain Pack, the Core Box's Acrylic Pack, the Playmats, both Sleeves sets and
  the Metal Markers. The second is the rest of Legacy: the stretch goals, Zenith of Ruin and its
  Recharge Pack, the Evolved Void Seeders, the other two Acrylic Packs, the Artbook, the
  sculpts, the New Cats and New Kings, the Big Box, and the Space Bober and T-shirt
  merchandise (`LEGACY_FIRST_WAVE`, `LEGACY_SECOND_WAVE` in `classification.ts`; a test holds
  that every Legacy item is in exactly one). Until Update #30 the site had only the Core Box in
  the first, from the campaign's FAQ. An order can be split only if it has something in each
  (`Quote.canSplit`). So it is offered for any Legacy pledge, for an older game with a
  second-wave Legacy add-on, and for Legacy add-ons of both waves; not for the older games
  alone, nor for Legacy add-ons all of one wave, nor for an empty order.
- **[reading]** Where it is not offered, the option is shown faded and cannot be chosen, the
  order is priced and described as single shipping, and a line beneath says why.
  `Preferences.shipping` is left as it was — the share code too — so the choice applies again
  as soon as the order has two parts. Nothing costs more or less for it: the pledges that
  cannot be split have one shipping price either way.
- **Waves**: with nothing of the second wave, everything is in the first. With Single, or with
  nothing of the first wave, everything waits for the second. With Split, the wording names
  what is in each: the older games, the Legacy Core Box and the first-wave Legacy add-ons
  first; the Legacy stretch goals and the second-wave add-ons after ("some of the Legacy
  add-ons" and "the other Legacy add-ons" where there are both). A pledge's own Infinity Mode
  and Recharge Packs go with its Core Box and are not called add-ons; the same items bought by
  themselves are (`describeWaves`, `shipping.ts`).
- **The other languages**: the same line says when an order would arrive in a language other
  than English, by Update #30's timeline: Q2 2028 for the first wave and Q4 2028 for the second
  (`describeOtherLanguages`).
- **[reading] Pledge shipping has gone up**: wherever pledge shipping is counted, "Good to know"
  says the figures are the campaign's table and that Update #30 puts the pledge manager's a
  little higher (section 6).
- **Unpriced shipping**: add-ons in the cart, a gift among them, are counted and flagged: "Plus
  shipping for N add-ons, which the pledge manager works out at checkout." Until the pledge
  manager opened it said Awaken Realms "will only price" them there.
- **Unpriced pledges**: a pledge the shipping table does not price (`Quote.unpricedPledges`)
  is still a pledge — `CartLine.isPledge` is whether it holds a game's core, not whether it
  has a shipping price — and is flagged apart from the add-ons. Its shipping is counted at
  the least it can be (`CartLine.shippingFloor`; section 6). Its card says "Shipping at least
  €…", a line under the shipping total says what that is and why, and "Good to know" explains.
  A pledge with no floor would be left out instead: "Shipping not published", and "Plus
  shipping for the …, which the campaign has not priced."
- **Single shipping only**: the Vengeance pledge with BIG BOX (`SINGLE_SHIPPING_ONLY`). An
  order holding it cannot be split (`Quote.singleOnly`), and is priced and described as single
  shipping, like an order with nothing to split; the line under the choice says why.

### 7.7 Tax and destinations

- Campaign prices are net of tax. **[reading]** Tax is charged on rewards, finish and shipping,
  at the destination's standard rate.
- **[owner]** It is shown as two lines, on the rewards and on the shipping, each worked out and
  rounded by itself so that the lines add up. The finish surcharge counts with the rewards, and
  the line says "on rewards and finish" when there is one. The tax's own name stands in front:
  "VAT on shipping", "Sales tax on shipping". With tax switched off there is one line, "not
  included".
- **[owner]** Each card in the Gamefound cart list shows that line's tax directly under its
  price, with the rate and tax name. It includes the line's miniatures finish. Fractional cents
  are apportioned by largest remainder so that every card's figure adds exactly to `rewardsTax`.
- The EU, the UK and Monaco are charged VAT at checkout. The US (sales tax, 0% by default) and
  Canada (GST 5%) are collected later in the pledge manager. Everywhere else the campaign
  collects nothing, and a note warns of import charges.
- **[reading]** The rate can be corrected on the page. A corrected rate is stored only if it
  differs from the destination's own (`taxRate: null` means "follow the destination"), and is
  dropped when the destination changes.
- The default destination is the United Kingdom. On a first visit the destination is guessed
  from the browser's language, with £ for the UK, $ for the US and € otherwise.
- **[owner]** "If currency is set to £ auto turn on VAT and set it to 20%." Choosing £ switches
  tax on at 20%, whatever the destination.

### 7.8 Currency

- **[owner]** Euros are the base, and the default. Every other currency is a way of reading
  the same sum.
- **[owner]** The currencies are all those the campaign supports: the thirteen its own menu
  lists beside the euro (AUD, CAD, CHF, DKK, GBP, HKD, MXN, NOK, NZD, PLN, SEK, SGD, USD), and
  the currency of every place it ships to that is not among them (CNY, CZK, HUF, IDR, ISK, JPY,
  KRW, MOP, MYR, PHP, RON, THB, TWD, VND). Twenty-eight in all. Each destination records its
  currency, and a test holds the list to exactly those two sources. The Mexican peso joined
  Gamefound's menu on 26 October 2026, and the site's list with it; **[reading]** its symbol is
  Gamefound's "Mex$", written "$" at home but told apart here as the other dollars are.
- **[owner]** They are chosen from a searchable menu, with EUR, USD and GBP at the top and the
  rest by name. It searches the code, the symbol and the name.
- **[owner]** The symbols were looked up — XE's list of currency symbols, the ISO 4217 tables
  — and checked against what Gamefound itself writes for the ones it lists. **[reading]** The
  site writes them itself rather than leaving it to the browser, which would write a bare "$"
  for five of them and differs between browsers. Each goes where its own users put it:
  "€12.50", "Fr. 12.50", "12.50 zł". Seven currencies that are not spent in decimals are
  written without them.
- **[reading]** The first-visit guess no longer touches the currency: a British visitor used to
  be started in pounds, which is not "EUR the default". It still guesses the destination.
- Rates are central banks' reference rates from Frankfurter, fetched by the browser from
  `https://api.frankfurter.dev/v2/rates?base=EUR&quotes=…` — no key. The only other outside
  request the page makes is the analytics beacon's (section 11). Version 2 is needed: version 1
  is the ECB's rates alone, which have no TWD, VND or MOP.
- A reply is used only if it has a sound rate for every currency. Otherwise the rates the site
  was built with stay: `catalog:build` fetches them from the same service for the day of the
  capture. They replaced Gamefound's own display rates, which cover only its own menu.
- Figures are written with one fixed locale (`en-GB`) so that the pre-rendered page and the
  browser agree to the character.

### 7.9 Remembering and sharing the choices

- The preferences are encoded as a short code, kept in the address bar (`?c=…`) and in
  `localStorage` (`nemesis-rewards:preferences`). On load a link wins over storage, and storage
  over the first-visit guess.
- With everything at its defaults the address carries no code at all.
- The theme is separate (`nemesis-rewards:theme`) and is not part of a shared link.

The format, for example `13-GB-EUR-` (the defaults) or `af-GB-EUR-` (all four games):

```text
<packed>-<destination>-<currency>-<tax rate or empty>[-<taken ids>-<left ids>]
```

- `packed` is a base-36 number: the on/off choices as bits, times three, plus the finish
  (0 plain, 1 sundrop, 2 painted).
- The bits, lowest first: Special edition; Single shipping; tax included; the four games in
  `LINES` order; the first fifteen extras (`FIRST_EXTRAS`: the switches as they were shown when
  the format was made); returning backer; then every switch added since, in the order it was
  added (`LATER_EXTRAS`): so far only Metal Markers.
- The two optional lists are the picks, as base-36 product ids joined by `.`: first those
  taken against their switch, then those left. They come together or not at all.
- Decoding is strict. Anything that is not a well-formed code is ignored. Picked ids that the
  classification no longer knows as extras are dropped rather than refused, so an old link
  outlives a withdrawn product.

**Do not reorder the bits.** Old links must keep working, so a new flag is appended at the end
of `flags()` and read last; a code written before it existed then reads it as off. The games'
bits come from the `LINES` array, so reordering it or adding to it breaks every link. The
extras' do not come from `EXTRAS`, which only decides where a switch is shown: a new switch
goes wherever it belongs in `EXTRAS`, and its bit at the end of `LATER_EXTRAS`. A test holds
that every switch is packed exactly once, and another that a link made before Metal Markers
reads as it did.

### 7.10 The order of the cart

**[owner]** Legacy, Retaliation, Lockdown, OG, everything else; within each, by category;
within a category, alphabetically.

- A product is listed under the first of those games it holds anything of, so the four-game
  bundle heads the list under Legacy.
- **[reading]** "Everything else" is merchandise bought on its own: hoodies, T-shirts and
  plushes.
- Within a game: the pledge first, then add-ons in the order of the extras switches, then by
  name.
- The numbers beside the lines count the things to add. A gift is one of them (section 7.4).

### 7.11 MSRP

What the cart would cost at retail, item by item (`msrp.ts`), and how far under it the
rewards come. Shipping, finish and tax are in neither figure.

**[owner]** The source is the campaign's project page, where the figures are in images; failing
that, the earlier campaigns, raised by inflation in Wrocław since each was created.

What the pages turned out to hold, read by OCR and then by eye:

| Page                      | Stated as retail MSRP                                        |
| ------------------------- | ------------------------------------------------------------ |
| Nemesis Legacy            | Core Box (Special Edition) €199; Stretch Goals €99           |
| Nemesis Retaliation       | Core Box (Special Edition) $189; Stretch Goals $109          |
| Nemesis, Nemesis Lockdown | Nothing. They are pledge managers: price lists with no story |

The Legacy figures are in one graphic near the top of the project story ("In retail, you'll
easily pay twice the price…"). It is replaced as stretch goals are revealed, under a new file
name each time; on 10 October 2026 it still read €199 and €99, and on 12 and 14 October it was
that same file. On 16 October it was `richtext/bfb476e8-d9c6-46cb-9a40-4d3df5ad9861.png`,
on 18 October `richtext/b9fd5770-af09-4981-b2b2-4398e9c5b06d.png`, and on 20 October
`richtext/dbe3cbb1-53bf-48ed-82e3-300be205ca38.png`, all still at €199 and €99.

That is four figures for some eighty items, so the rest needed a rule. **[reading]**, all of it:

1. **A stated MSRP wins**: this campaign's as it stands, an earlier campaign's raised by
   inflation.
2. **Otherwise the item's price in an earlier campaign, raised by inflation.** The campaign
   taken is the first of the three to have sold the item by itself — so the price is the
   oldest there is, and the inflation the longest. Twenty-five items get the Nemesis or
   Lockdown pledge manager's price in pounds, twenty-seven Retaliation's in dollars.
3. **[owner] Otherwise an assumption: this campaign's own list price plus 50%**
   (`ASSUMED_UPLIFT`). That is everything new with Legacy except its two stated figures, and
   the few older items no earlier campaign sold: the BIG BOXes, the Premium Synthetic Cards,
   Retaliation's promo cards. Thirty-five items in all, with those of Updates #15 and #30. Each says in
   the breakdown that it is assumed, and from what price. The free second Recharge Pack takes
   the first one's figure (`copyOf`), and says so, rather than half as much again as nothing.
4. **Two core boxes were only ever priced together with their stretch goals** (OG's "Core Box
   Pledge", Lockdown's "Lockdown Pledge"). The figure is given to the core box, and the stretch
   goals inside the pledges are counted with it, at nothing. A test holds that such a pair is
   never sold apart.

How an earlier figure is brought up to date:

- Its day is the campaign's opening day (Retaliation: 23 November 2023), or for a pledge
  manager, which has none, the day Gamefound published it (Nemesis: 12 September 2018;
  Lockdown: 25 August 2020).
- It is turned into euros at the ECB reference rate of that day, then multiplied by the rise
  in consumer prices from that quarter to the latest one published.
- **[owner]** The inflation is Wrocław's. **Statistics Poland publishes no price index for a
  city**; the finest it goes is the voivodeship. So it is Dolnośląskie's, of which Wrocław is
  the capital. By it prices have risen 51.1% since Q3 2018, 43.7% since Q3 2020 and 9.0% since
  Q4 2023, to Q2 2026.
- The rise is worked back from the latest quarter a year at a time on the year-on-year
  figures, then a quarter at a time. The published figures are rounded, and fewer of them
  multiplied together means less rounding.

On the page:

- **[owner]** Two more tiles, "MSRP" and "Saving vs MSRP", beside "Reward value" and "Saving".
- **[owner]** The MSRP figure opens a breakdown: every item, its retail price, and where it is
  from. An item raised by inflation says so in the warning colour, with the original figure,
  its date, its campaign, the euros then and the amount now. An assumed one says so in the
  same colour.
- **[owner]** Where any figure in the breakdown is assumed, a note under it says what the 50%
  rests on: the two times a campaign has put a retail MSRP beside its own price. Legacy sets
  €129 against €199, which is 54.3% more; Retaliation set $109 against $189, which is 73.4%
  more. Both set the whole pledge's price against the Core Box alone. The note's range is
  worked out from `STATED_UPLIFTS` in `msrp.ts`, and a test holds that the assumption stays
  under both.
- **[reading]** It opens on hover, on keyboard focus, and on a tap, since a phone has no hover.

The figures are estimates and say so. The older a price, the more of it is inflation: the OG
Core Box is £70 from 2018, which comes to €118.78 now.

## 8. The page

### 8.1 Layout

One page. On a wide screen two columns: the choices on the left, the answer on the right,
which stays in view and scrolls on its own. On a phone the choices come first and a bar fixed
to the bottom carries the total and a link down to the cart.

| Order | Left: choices    | Component         | Holds                                                      |
| ----- | ---------------- | ----------------- | ---------------------------------------------------------- |
| 1     | Returning backer | `ChoicesBacker`   | The switch, the pack's picture, the explanation            |
| 2     | Games            | `ChoicesGames`    | Four game switches; Standard or Special; miniatures finish |
| 3     | Extras           | `ChoicesExtras`   | Sixteen `ExtraChoice` cards; "All" and "None"              |
| 4     | Delivery & tax   | `ChoicesDelivery` | Deliver to; Split or Single; Include Tax / VAT and rate    |

| Order | Right: answer              | Component     | Holds                                                                                |
| ----- | -------------------------- | ------------- | ------------------------------------------------------------------------------------ |
| 1     | Your best order            | `QuoteTotals` | Total, breakdown, four tiles (reward value, saving, MSRP, saving vs MSRP), rate note |
| 2     | Add to your Gamefound cart | `QuoteCart`   | `CartLineCard`s in sections per game                                                 |
| 3     | Good to know               | `QuoteNotes`  | Waves, bonuses, unpriced shipping, the method                                        |

The header (`AppHeader`) has the logo with the "What's New?" button across from it
(`WhatsNew`, section 8.6), then the Style and Currency choices, Reset, and a Donate link that
takes whatever of the row is left. Below that row is a banner that the campaign has ended
(`CampaignEndedBanner`), lined up with Donate and the answer column’s right edge. The footer says when the
prices were read, that the campaign has ended and its pledge manager is open, that the tool is unofficial, that visits are
counted with Cloudflare Web Analytics (section 11), and links to the source.

### 8.2 Decisions

- **[owner]** Labels in Games and Extras do not say "Include". "Include Tax / VAT" keeps it.
- Labels as shipped — games: Nemesis Legacy, Nemesis Retaliation, Nemesis Lockdown, Nemesis OG.
  Extras, in order: Expansions, Acrylic Packs, Metal Markers, Playmat(s), Artbook(s), Synthetic
  Cards, Sleeves, Terrain Pack(s), Untold Stories, Promo Cards, BIG BOX(es), Alternative Sculpts,
  Cats, Hoodies & T-shirts, Dice Tray, Plushes.
- **[owner]** Extras cards are all the same height, with the icon, the arrow and the switch
  aligned along the top. Every label fits one line at normal widths; a container query keeps
  room for a second line only in a card too narrow for the longest label.
- The three-state switch (`TriSwitch`) is a `role="checkbox"` button with `aria-checked` of
  `true`, `false` or `mixed`, since a switch has no mixed state to announce.
- Either/or choices (`SegmentedChoice`) are a `radiogroup`.
- **[owner]** Product images are stored locally and served by the site; nothing is loaded from
  Gamefound. Each cart line links out to its Gamefound page.
- Every grid states `grid-cols-1` and its children `min-w-0`; without both, long product names
  push the page sideways on a phone.
- **[owner]** Pointing at an item in an open extras category shows its stored picture beside
  the card (`ExtraChoice`): off the card's left side, level with the item, 8px from it (the
  `gap-2` between the cards), framed in the card's own border colour, and twice the size of
  the cart's pictures (160px, 224px from the `sm` width, against 80px and 112px). It shows for
  an item a pledge includes as well. **[reading]** It is a hover card (`UPopover`) anchored to
  a virtual box — the card's left and right, the item's top and bottom — and drawn in a portal,
  since the panel's cut corners (`clip-path`) would clip it. Where the left has no room, as
  on most laptop widths for the left-hand cards, it goes to the card's right instead. Touch
  taps do not show it: they are for ticking.
- **[owner]** The Alternative Sculpts say which game or games they are for, after the name,
  where the name does not say: "Alien Kings (for Nemesis OG)", "Alternative Queen miniature
  (for Nemesis Retaliation)", "The Classic Crew Expansion (for Nemesis Retaliation)". The
  games are the item's own and any `alsoWith`, as Gamefound describes them (`ExtraItem.fits`,
  tested). The Classic Crew's is "compatible with Nemesis Retaliation", so that is all it says
  (and all the rule takes it for: section 7.3).
- **[owner]** Once the campaign had ended, a banner sits below the style and currency row and
  above the returning backer: how and when it ended, how much it reached, how long it spent in
  Endgame, and a link to the campaign for further details. Its right edge matches Donate, What’s
  New, and Your best order — the same reserved scrollbar as those rows. **[owner]** It follows
  the selected style, with a glow on the frame like the total (`hud-banner`). The figures are
  Gamefound's at the first capture after close (`campaign.ts`).
- **[reading]** Since Update #30 the banner also says when the pledge manager opened, and that
  late pledges came with it, for the same rewards (`PLEDGE_MANAGER_OPENED_AT`, the day
  Gamefound's page changed phase, 16 December 2026).

### 8.3 Wording the owner dictated

Use these exactly.

- The returning-backer paragraph's heading: "**Free gift: the SAM Robot Pack.**"
- The cart badge: "Returning backer gift".
- The switch: "I’ve backed Nemesis before" (with a typographic apostrophe, as in the code).
- The button that opens the list of changes: "What’s New?" (likewise).
- The Donate link's hover text: "Hi! If you find this useful, please consider a small donation
  to fuel more creations and help me pay for the hosting - you’re the best, cheers!" As
  dictated but for two slips put right: "find this in useful", and a doubled space. It opens
  `https://github.com/sponsors/SlyDave?frequency=one-time&sponsor=SlyDave&amount=3`.

The rest of the returning-backer paragraph was the owner's too, at first: "Returning Nemesis
backers get it for free: the pledge manager will add it to your pledge automatically, and it
ships with the rest at no extra cost." The campaign's FAQ says otherwise on both points, and on
10 October 2026 the owner asked for the site to follow the FAQ (section 7.4). It now reads:
"Returning Nemesis backers get it for free, one per order: on Gamefound, add the one listed at
€0.00 among the add-ons. Its shipping is not free: it adds to the weight of your order." Those
words are the builder's, to the owner's instruction, as is the cart line's "On Gamefound, add
the one listed at €0.00 for returning backers." and the link to the FAQ beside the one to
Update #6.

One more sentence is the builder's, not the owner's: with the switch off, the paragraph ends
"Otherwise it is an add-on at €8.00, under Expansions." The owner was asked whether to keep it
and has not yet said (section 13).

### 8.4 Themes

**[owner]** Four styles, one per game, chosen in the header.

| Theme       | Palette  | Taken from                                               | Key colour            |
| ----------- | -------- | -------------------------------------------------------- | --------------------- |
| Nemesis     | `signal` | nemesisgames.eu, the Nemesis half                        | `#398273` at step 600 |
| Lockdown    | `breach` | nemesisgames.eu, the Lockdown half                       | `#990500` at step 700 |
| Retaliation | `frost`  | Its box art on Gamefound: pale blue mist                 | `#a0d3ea` at step 300 |
| Legacy      | `ember`  | Its box art on Gamefound: fire and rust under a grey sky | `#df8a54` at step 400 |

- The neutral is `void`, from the site's lavender-grey text (`#74758a`).
- There is no light mode; the Nemesis site has none. `ui.colorMode` is off and `<html>` always
  carries `class="dark"`.
- A theme is the `data-theme` attribute on `<html>`. No attribute means Nemesis. The stylesheet
  overrides Nuxt UI's `--ui-color-primary-*` variables for the other three, so no component
  knows there are themes.
- An inline script in the head restores the last theme before the first paint.
- The site's own typefaces are not redistributable. Jura and Josefin Sans stand in, downloaded
  at build time and served from the site.

### 8.5 Icons

- Components use semantic names — `i-fa-legacy`, `i-fa-dicetray`, `i-fa-cart`. The mapping to
  Font Awesome icons is the `ICONS` table in `scripts/generate-fa-icons.ts`.
- That script writes each of the 69 icons to `app/assets/icons/fa/` as an SVG. Nuxt Icon loads the folder
  as a local collection (`provider: 'none'`) and bundles what the page uses, because there is
  no server to fetch icons from.
- Nuxt UI's own internal icons are pointed at the same collection in `app.config.ts`.
- To add one: add a line to `ICONS` with the Pro export and a Free fallback, then run
  `bun run icons:generate`. The script fails if a named Pro icon does not exist, so a typo is
  not hidden by its fallback.

### 8.6 What's New, and the changelog

Two accounts of what has changed, one short and one full. Neither is generated from the other
or from the git history: both are written by hand, and a test keeps them in step.

- **[owner]** A "What's New?" button at the top right of the page, across from the logo, opens
  a modal listing the changes by date, the latest first. It holds what a visitor will notice
  or be affected by. Minor changes — tweaks to the layout, corrections to the wording, small
  improvements — are an aggregate with no detail: "Plus 3 smaller fixes and tweaks."
- **[owner]** There are no version numbers, so changes are grouped by date.
- **[owner]** `CHANGELOG.md` is the deeper account, to the
  [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) standard: newest first, dates
  as year-month-day, and changes under Added, Changed, Deprecated, Removed, Fixed and Security.
- **[owner]** Both were first made retroactively, from the git history to 10 October 2026.

The readings:

- **[reading]** The date is the day the change was made, in the owner's time (the commit's own
  date), which so far has always been the day it went live. If a push is held over to another
  day, put the date right before pushing.
- **[reading]** The list on the site is `CHANGES` in `app/domain/changes.ts`: per day, the
  `highlights` and a count, `minor`. A change is a highlight if a visitor will see it or get a
  different answer because of it. A smaller thing they could see is counted in `minor`. What
  nobody using the site could see — tests, documents, the build, the licence — is in neither,
  and in the changelog alone. So a day can have a section in the changelog and no entry on the
  site, as 7 October has.
- **[reading]** Each date in the changelog links to that day's commits on GitHub, by date
  (`commits/main/?since=…&until=…`), since there are no tags to compare.
- **[reading]** There is no "Unreleased" section, which the standard suggests and does not
  require: every push is a release, and nothing waits long.
- **[reading]** On a phone there is only room beside the logo for the button's icon; its name
  is still "What’s New?" to a screen reader. The modal ends with a link to the full changelog
  on GitHub.
- The button's row ends where the row of controls beneath it ends, by the same means (section
  12, the header's last control).
- `tests/changes.test.ts` holds that the list is in order with real dates and whole sentences;
  that the changelog has a section for every day the site lists, in order; that its headings
  are only the six the standard names; and that every date has its link.

To record a change: add it to the top section of `CHANGELOG.md`, under the right heading — or
start a new section for a new day, with its link at the foot of the file. If a visitor would
notice it, add a line to that day's `highlights` in `changes.ts`, most significant first, or
add one to its `minor`.

## 9. Strictness and quality gates

**[owner]** TypeScript, ESLint and Prettier at their strictest. In practice:

- **TypeScript**: `strict`, plus every check `strict` leaves out — `exactOptionalPropertyTypes`,
  `noUncheckedIndexedAccess`, `noPropertyAccessFromIndexSignature`, `noImplicitOverride`,
  `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters`,
  `noUncheckedSideEffectImports`, and no unreachable code or unused labels. Nuxt writes four
  tsconfigs (app, shared, node, server) and **each must be given the options separately** in
  `nuxt.config.ts`. Scripts and tests are checked under the node config.
- **ESLint**: typescript-eslint's `strict-type-checked` and `stylistic-type-checked`, Vue's
  `recommended`, and a long list of further rules in `eslint.config.mjs`. Run with
  `--max-warnings 0`. `no-console` is relaxed for `scripts/` only.
- **Prettier**: no semicolons, single quotes, 100 columns, one attribute per line, strict HTML
  whitespace, Tailwind class sorting. It also checks Markdown, this file included.
- **Suppressions are rare and explained.** There is one `eslint-disable` in the project, with
  its reason beside it. Prefer a type guard to a type assertion; `no-unsafe-type-assertion` is on.
- **Pre-commit hook** (`.githooks/pre-commit`): lint and format check. Installed by
  `bun install`.
- **CI** (`ci.yml`): lint, format check, type check, tests, and a full static build, on every
  push and pull request to `main`.

Patterns the strict settings force, worth knowing before fighting them:

- An optional prop cannot be passed `undefined`. Build an object and `v-bind` it instead of
  writing `:prop="condition ? value : undefined"`.
- Index access yields `T | undefined`: destructure and check, or use `.find()` / `.at()`.
- Conditions must be real booleans: `x !== null`, `count > 0`, never a bare string or number.
- Sorts need a comparator; functions need explicit return types; functions are defined before
  they are used, which is why `solveGroup` is nested inside `solve`.

## 10. Build and deployment

- `nuxt generate` pre-renders `/` and anything it links to. A page that fails to render fails
  the build.
- The page is rendered at build time **with the default preferences** and hydrated in the
  browser. Everything personal is applied after hydration (section 12).
- `deploy.yml` runs on every push to `main`: install with a frozen lockfile, test, build,
  publish `.output/public` to GitHub Pages.
- Pages is set to build from **GitHub Actions**, with the custom domain `nemesis.slydave.com`.
  `public/CNAME` holds the domain and `public/.nojekyll` stops Pages treating the output as
  Jekyll. DNS is a `CNAME` to `slydave.github.io`, through Cloudflare.
- The site is served from the domain's root, so `NUXT_APP_BASE_URL` is `/`. Image and favicon
  paths are built from `app.baseURL`, so it could move to a sub-path without code changes.
- Actions are pinned to commit hashes, with the version in a comment. Dependabot proposes
  updates weekly.

## 11. Security

The repository and the site are both public. The rules:

- **One secret exists: the Font Awesome Pro package token.** Locally it is in `.env`, which is
  git-ignored. In GitHub Actions it is the repository secret `FONTAWESOME_PACKAGE_TOKEN`.
  `.npmrc` refers to it by name only. It is used at install time and never reaches the built
  site.
- **Never print the token's value**, in a terminal, a log, a commit or a reply. Before
  committing, check the staged diff does not contain it.
- **Never commit `.env`, or the generated icons** in `app/assets/icons/fa/`. The Pro icons are
  licensed, not open, and the repository is public.
- **The project must build without the token.** The Pro packages are optional dependencies,
  and without them the icons come from Font Awesome Free. A fork's pull request gets no
  secrets and still passes CI. Keep it that way.
- **No server, accounts or cookies.** Choices live in the visitor's browser.
- **[owner] Visits are counted with Cloudflare Web Analytics, and nothing else is collected.**
  The owner asked for basic analytics, "number of visits etc.", and chose it from the options
  offered: Cloudflare is already in front of the site, and its beacon sets no cookies, keeps
  nothing in the browser and does not fingerprint visitors. Cloudflare does not log query
  strings, where the choices are (`?c=…`). The beacon is the owner's snippet from Cloudflare's
  dashboard, with its token, which is public. It is added under `$production` in
  `nuxt.config.ts`, so the built site has it and the dev server does not. It is set to
  `"spa": false`: the page rewrites its address with every choice (section 7.9), and SPA mode
  could count each as another page view. The footer says visits are counted. Cloudflare's
  automatic setup, which injects the beacon at the edge, would be blocked by the policy below;
  the snippet is in the page instead. Blocklists that filter `cloudflareinsights.com` stop
  the beacon, and the owner's own connection is one of them, so the figures are a floor and the
  owner's own visits are not in them.
- **Nothing a visitor supplies is written into the page as HTML.** The address-bar code and
  the stored values are decoded against fixed lists. `v-html` is forbidden by lint.
- **Content Security Policy**: GitHub Pages cannot send custom headers, so each built page
  carries the policy as a `<meta>` tag, added in a Nitro `prerender:generate` hook. It allows
  the site's own files, the exchange-rate origin, the analytics beacon's script
  (`static.cloudflareinsights.com`) and reports (`cloudflareinsights.com`, or the site's own
  `/cdn-cgi/rum` behind Cloudflare), and the inline scripts present at build time, each by its
  SHA-256 hash. A new outside origin must be added to the policy in `nuxt.config.ts` or the
  browser will block it. The dev server has no policy, so test anything that touches it with
  `bun run build` and `bun run preview` (or the "built" configuration in `.claude/launch.json`,
  on port 3211; `npx serve` takes a few seconds to start).
- **Workflows** use least-privilege `permissions` and `persist-credentials: false`.
- A sweep of the whole history, the lockfile, the data and the live site found no secret.

## 12. Things that broke, and must not be undone

Each of these cost time once. The fix is in the code; this is why it is there.

| Symptom                                                                 | Cause                                                                                                                   | Fix, and where                                                                                                                                           |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nothing renders: "Either manifest or precomputed data must be provided" | Nuxt 4.6.0 on Windows, in both `dev` and `build`                                                                        | Nuxt is held at `~4.5.2`. Upgrade deliberately and test both                                                                                             |
| The theme snaps back to Nemesis after loading                           | Anything in `htmlAttrs` is re-applied when the page hydrates                                                            | `data-theme` is **not** in `htmlAttrs`; the inline head script and `useTheme` set it                                                                     |
| Menus and tooltips open underneath the page                             | The app was lifted above the background grid, and so above Nuxt UI's overlays on `<body>`                               | The grid is `body::before` at `z-index: -1`; `#__nuxt` has no stacking context                                                                           |
| A shared `?c=` link is ignored on the built site                        | While hydrating a pre-rendered page, Nuxt strips the query to match the HTML                                            | The code is read at module load (`linkedAtLoad`), applied in `onNuxtReady`, written with `history.replaceState`                                          |
| Hydration mismatches in dates or prices                                 | The build machine's locale and time zone differ from the visitor's                                                      | One fixed locale (`en-GB`) and UTC for anything rendered at build time                                                                                   |
| Lint errors in `scripts/` about index signatures                        | The strict options were only on the app's tsconfig                                                                      | They are applied to all four (section 9)                                                                                                                 |
| Lint fails to start, or reports nonsense                                | `.nuxt/` is missing or stale; `eslint.config.mjs` imports from it                                                       | Run `bunx nuxt prepare`                                                                                                                                  |
| `bun install` fails without the token                                   | Every `@fortawesome/*` package goes through the token's registry, including the Free ones                               | The Free fallback is `@iconify-json/fa7-solid`; `fontawesome-common-types` is optional too                                                               |
| Pro packages are not picked up after adding the token                   | Bun kept an earlier failed resolution                                                                                   | Delete `bun.lock`, reinstall, and commit the new lockfile                                                                                                |
| A phone scrolls sideways                                                | Grid children default to `min-width: auto`                                                                              | `grid-cols-1` on grids and `min-w-0` on children                                                                                                         |
| Gamefound returns 403 to scripts                                        | Cloudflare bot protection                                                                                               | Capture from a real browser (section 6). Do not work around it                                                                                           |
| A base path such as `/x/` turns into a Windows path                     | Git Bash rewrites arguments that look like paths                                                                        | Prefix the command with `MSYS_NO_PATHCONV=1`                                                                                                             |
| The preview shows odd defaults                                          | An earlier session's choices are still in `localStorage`                                                                | Clear `nemesis-rewards:preferences` before judging the defaults                                                                                          |
| A renamed product keeps its old picture                                 | `catalog:build` only fetches images that are missing                                                                    | Delete the product's file in `public/images/products/`, or build with `--force` (section 6)                                                              |
| The regional price index cannot be fetched                              | Statistics Poland's Local Data Bank API (bdl.stat.gov.pl) refuses anonymous list requests on quota                      | Its Knowledge Databases API (api-dbw.stat.gov.pl) has the same series and answers                                                                        |
| The MSRP is not in the page's data                                      | The campaign states it only inside story images                                                                         | Fetch the images from the image CDN, find the text with OCR, then read the figures by eye                                                                |
| The header's last control overhangs the panels beneath it               | The right-hand column keeps a gap and a scrollbar clear of the page's edge, and the scrollbar's width differs by system | The column reserves its scrollbar always (`scrollbar-gutter: stable`); the header row has the same gap, and a hidden scrollbar as a spacer for the width |
| A new capture differs from the last on every line                       | The products were in the order Gamefound listed them, which shifts                                                      | The capture script sorts them by id                                                                                                                      |
| The solver's random checks time out                                     | The brute force they compare against tries every combination of bundles; three more pledges made it eight times slower  | Those two tests have a 60-second limit. Keep them: they are the proof the solver is exact                                                                |

Two facts about the data that are easy to assume wrong:

- "Everything for OG except the hoodie" is **not** the Intruder Pledge. The Captain's Pledge
  plus single add-ons is €462, against €468.
- For all four games with every extra on, the answer is the four biggest per-game pledges, not
  the four-game bundle.

## 13. Open, and the owner's to decide

Nothing requested is outstanding. These were raised and left with the owner:

1. **The "Otherwise it is an add-on at…" sentence** in the returning-backer panel (section 8.3):
   keep or remove.
2. **HTTPS is not enforced.** Plain `http://nemesis.slydave.com` answers instead of
   redirecting. In Cloudflare, turn on "Always Use HTTPS" and consider HSTS and the usual
   security headers; a Cloudflare header could also carry the Content Security Policy.
3. **Dependabot alerts are off.** To turn them on:
   `gh api -X PUT repos/SlyDave/nemesis-rewards-calculator/vulnerability-alerts`
4. **Private vulnerability reporting is off**, and `SECURITY.md` links to it. To turn it on:
   `gh api -X PUT repos/SlyDave/nemesis-rewards-calculator/private-vulnerability-reporting`
5. **Advisories in development tools** reported by `bun audit`. None of that code is in the
   built site.
6. **A branch ruleset** on `main` is optional. Only the owner can push to the repository as it
   is; strangers can only open pull requests.
7. **The author's name and email are public** in the commit history, as with any public
   repository.
8. **The prices are a snapshot**, captured at 10:04 UTC on 18 December 2026, two days after the
   pledge manager opened to late pledges. Capture again (section 6) after each update, and
   whenever the pledge manager adds or restates a product.
9. **The Vengeance pledge with BIG BOX has no shipping price** (section 6); the reissued table
   prices the other two new pledges. Watch the table's file name and the FAQ for one; until
   then the site counts the least it can be, the Vengeance pledge's, and says so.
10. **The standalone Legacy Big Box has no shipping figure.** Update #16 only bounds it between
    normal add-on shipping and a Standard or Special Edition pledge's shipping. The quote repeats
    that instead of inventing a number.
11. **The MSRP rule** (section 7.11) is largely a reading. The points most worth a second
    look: taking the oldest campaign's price rather than the latest; the region standing in
    for the city; and the range quoted beside the assumed uplift.
12. **Retaliation's Stretch Goals have a finish price of their own**, which sits oddly with
    Update #10 (section 7.6). If Awaken Realms take the option away, the next capture shows it
    as a change to product 125526's options, a test fails, and the site's finish for
    Retaliation falls by €13 or €59.
13. **Inflation goes stale too.** It runs to Q2 2026. Statistics Poland publishes Q3 in late
    October 2026: add the line to `inflation.ts`.
14. **Pledge shipping is the campaign's table, which the pledge manager has since raised** by
    about €1–2 for the basic pledges and over €4 for the largest (section 6). Only the totals'
    range is published. If Awaken Realms publish a new table, type it out again and drop the
    note in `QuoteNotes`.

## 14. Reference results

From the catalogue as captured, delivering to the UK with Split shipping and VAT at 20% unless
stated. Use them to check that a rebuild or a refactor still agrees. They change when the
catalogue is captured again.

| Choices                                     | Code            | Cart                                                                             | Rewards | Shipping | Total   |
| ------------------------------------------- | --------------- | -------------------------------------------------------------------------------- | ------- | -------- | ------- |
| Defaults: Legacy, Special                   | `13-GB-EUR-`    | Legacy Core Pledge (Special)                                                     | 129.00  | 39.00    | 201.60  |
| Legacy, Standard                            | `10-GB-EUR-`    | Legacy Core Pledge (Standard)                                                    | 89.00   | 39.00    | 153.60  |
| Defaults, Single shipping                   | `19-GB-EUR-`    | Legacy Core Pledge (Special)                                                     | 129.00  | 27.00    | 187.20  |
| Defaults, Painted                           | `15-GB-EUR-`    | Legacy Core Pledge (Special), plus 124.00 finish                                 | 129.00  | 39.00    | 350.40  |
| All four games, either edition              | `af-GB-EUR-`    | 4 x Core Pledge                                                                  | 419.00  | 97.00    | 619.20  |
| Legacy and the Dice Tray                    | `1vfaf-GB-EUR-` | Legacy Core Pledge, Nemesis Dice Tray                                            | 139.00  | 39.00    | 213.60  |
| No game, the Dice Tray                      | `1vf9r-GB-EUR-` | Nemesis Dice Tray                                                                | 10.00   | 0.00     | 12.00   |
| Legacy, returning backer                    | `7hp2f-GB-EUR-` | Legacy Core Pledge, SAM (free)                                                   | 129.00  | 39.00    | 201.60  |
| Legacy and OG, Alternative Sculpts          | `8fl3-GB-EUR-`  | Two core pledges, Legacy's two sculpt packs, Alien Kings; no Classic Crew        | 317.00  | 63.00    | 456.00  |
| All four games, Alternative Sculpts         | `8fp3-GB-EUR-`  | 4 x Core Pledge and six sculpt add-ons; no Classic Crew                          | 541.00  | 97.00    | 765.60  |
| All four games, every extra                 | `mh33r-GB-EUR-` | ULTIMATE, SAM, Xyrian Collector, four Big Boxes, Synthetic Cards, three T-shirts | 1730.00 | 165.00   | 2274.00 |
| Legacy, BIG BOX(es)                         | `47qf-GB-EUR-`  | Legacy Core Pledge, Big Box Nemesis Legacy                                       | 218.00  | 39.00    | 308.40  |
| All four games, every extra but BIG BOX(es) | `mcvef-GB-EUR-` | ULTIMATE, SAM, Xyrian Collector, Retaliation's Synthetic Cards, three T-shirts   | 1434.00 | 165.00   | 1918.80 |
| Retaliation, Expansions                     | `cf-GB-EUR-`    | Retaliation pledge, its three expansions, Evolved Void Seeders                   | 212.00  | 24.00    | 283.20  |
| Lockdown, Expansions                        | `dr-GB-EUR-`    | Lockdown pledge, Aftermath, Void Seeders, Carnomorphs, Medic                     | 217.00  | 24.00    | 289.20  |
| Lockdown, Terrain Pack(s)                   | `j1r-GB-EUR-`   | Lockdown pledge, Nemesis Constructs Pack                                         | 145.00  | 24.00    | 202.80  |
| Legacy, Metal Markers                       | `eze3r-GB-EUR-` | Legacy Core Pledge, Metal Malfunction Markers                                    | 134.00  | 39.00    | 207.60  |

The standalone Legacy Big Box's add-on shipping remains unpriced in the two rows that contain
it (section 6).

## 15. Working on it

For any change:

1. Change the rule in `app/domain/` and its test in `tests/` together. Put logic in the domain,
   not in a component.
2. `bun run check`.
3. Look at it in the browser at phone and desktop widths, in more than one theme.
4. If it touches loading, storage, the address bar or the security policy, check the built site
   too: `bun run build`, then `bun run preview`.
5. Write it down: `CHANGELOG.md`, and the "What's New?" list if a visitor would notice it
   (section 8.6).
6. Commit. **Do not push until the owner says to** (section 3).

For common jobs:

| Job                           | Touch                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Prices changed on Gamefound   | Capture, `bun run catalog:build`, `bun test` (section 6)                                                                             |
| Gamefound added a product     | Classify it in `classification.ts`; add a `PROVIDES` entry if it equals something else, `alsoWith` if it is played in a second game  |
| A new pledge                  | Also give it a tier in `shipping.ts`, or name it in `UNPRICED_PLEDGES` until the campaign prices it                                  |
| The shipping table changed    | `shipping.ts`, by hand from the campaign's image                                                                                     |
| A new extras switch           | `ExtraTag`, `EXTRAS`, `DEFAULT_PREFERENCES`, an icon — and its bit at the end of `LATER_EXTRAS` in `preferences.ts` (section 7.9)    |
| A new destination or tax rate | `destinations.ts`                                                                                                                    |
| A new theme                   | A palette and a `:root[data-theme]` block in `main.css`; `ThemeName`; `useTheme`; `AppHeader`; the inline script in `nuxt.config.ts` |
| A new icon                    | `ICONS` in `generate-fa-icons.ts`, then `bun run icons:generate`                                                                     |
| A new currency                | `CurrencyCode`, an entry in `currencies.ts`, then `bun run catalog:build` for its starting rate                                      |
| A new quarter of inflation    | One more line at the end of the table in `inflation.ts`, from dbw.stat.gov.pl (variable 305, Dolnośląskie)                           |
| An MSRP for a product         | An entry in `msrp.ts`: `stated`, or `price`/`msrp` with the earlier campaign it is from                                              |
| A new outside request         | Add its origin to the security policy in `nuxt.config.ts`                                                                            |

To rebuild the project from nothing, the order that worked was: scaffold Nuxt with Nuxt UI and
the strict tooling; capture the catalogue; classify it; write the solver with its brute-force
test; build the quote; then the page, the themes, persistence, and deployment. Sections 5 to 10
have the decisions for each step, and section 12 the traps.
