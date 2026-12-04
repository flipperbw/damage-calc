## 2026-12-03

- **Regulation M-D.** Added the new regulation's roster: 23 newly-legal Pokémon (Latias, Latios, Heatran, all six Regis, the Swords of Justice, Porygon-Z, Flygon, Dondozo, Tatsugiri, and more) plus Battle Bond Greninja. The badge now reads M-D.
- **New Mega Evolutions.** Mega Heatran, Mega Latias, Mega Latios, and Mega Tatsugiri (all three formes share Tatsugirinite). Mega Tatsugiri's new ability, Special Order, raises its Sp. Atk on entry, and the calc applies it.
- **Choice Band, Choice Specs and Assault Vest are back.** Also newly legal: Weakness Policy, Flame Orb, Toxic Orb, Mirror Herb and Adrenaline Orb. The calc applies the 1.5x boosts.
- **Flash Fire toggle.** Mons with Flash Fire get a 🔥 chip on their card: tap it once the ability has activated and their Fire moves get the 1.5x boost. In M-D the boost survives Mega Evolution, so it stays on for Mega Heatran and Mega Houndoom. Reset clears it.
- **Deadliest / Tankiest use the new items.** The worst-case attacker now tries Choice Band / Specs and Life Orb alongside type boosters, and special walls can pick Assault Vest.
- **M-D balance changes.** Toxic Boost now doubles physical damage (was 1.5x). Movepools updated (Play Rough for the Eeveelutions, Psych Up for many, Tailwind for Emolga, Roost for Hydreigon and Beedrill, and more).
- **Calc accuracy fixes.** Battle Armor now blocks crits, Air Balloon blocks Ground moves, Barb Barrage doubles against poisoned targets, and Fluffy, Punk Rock, Grass Pelt, Download, Cloud Nine and Normal Gem are now applied.
- **Descriptions for everything.** Champions-only abilities (Special Order, Fire Mane, Dragonize, Piercing Drill, ...), every Mega Stone, Leek, and older moves like Light of Ruin and Octolock no longer say "no description". Abilities Champions changed (Toxic Boost, Flash Fire, Healer, Unseen Fist, Stalwart) now describe the Champions behavior.
- **Latest meta refresh.** Sets, top threats, candidate pool, and tournament teams now come from live Regulation M-D usage.

## 2026-09-12

- **Regulation M-C.** Added the new regulation's roster: 25 newly-legal Pokémon (Rillaboom, Cinderace, Inteleon, Salamence, Golisopod, Baxcalibur, Indeedee, Mr. Mime, and more) plus six new Mega Evolutions. The badge now reads M-C.
- **Z Megas.** Absol, Garchomp and Lucario each get a second mega forme - Mega Absol Z, Mega Garchomp Z, Mega Lucario Z - and the stone you hold picks which one you get.
- **Aura Guard.** Mega Lucario Z's new ability halves damage from contact moves, and the calc factors it in.
- **New items.** The six new Mega Stones and Leek are now selectable.
- **M-C move changes.** Politoed loses Pound; Archaludon loses Mirror Coat and Metal Burst.
- **Latest meta refresh.** Sets, top threats, candidate pool, and tournament teams now come from live Regulation M-C usage.

## 2026-07-07

- **Mostly-mega mons default to their mega set.** Staraptor, Tyranitar, Dragonite, Blaziken, Kangaskhan, Scrafty, Aerodactyl, and Venusaur now pre-fill their mega build (the most-used profile) instead of a rare base-forme set. Their mega stone was being missed because it only shows up on the mega-forme usage page, not the base mon's tournament sheets.
- **Latest meta refresh.** Re-pulled current Reg M-B usage from Pikalytics - sets, top threats, candidate pool, and tournament teams updated to the latest numbers.

## 2026-07-05

- **Reset battle now clears your whole team.** Was only wiping the mon you had selected.

## 2026-07-01

- **Reorder your team.** Each mon card in the expanded team now has up/down arrows so you can set the order (lead first, etc.).
- **Deadliest / Tankiest keep megas mega.** Clicking Deadliest or Tankiest on a mega opponent no longer reverts it to the base forme - the worst-case search now keeps the mega stone and scores damage on the true mega forme.
- **Reset battle in one tap.** A "Reset battle" button clears HP, status, boosts, mega state, and battle-state counters on both sides, undoes any Deadliest / Tankiest swap, and resets the field back to defaults.
- **Battle-state moves are adjustable.** Moves whose power depends on hidden battle state - Last Respects (allies fainted) and Rage Fist (times hit) - get an inline +/- stepper on the move row, so the calc reflects their real base power instead of the flat minimum.

## 2026-06-21

- **Suggestion cards stop fibbing about resistances.** A "resists Ice" tag on a team-suggestion card now only shows when the mon actually resists (or is immune to) that type (rather than showing for neutral).
- **Searchable "Focus on" picker.** The Suggestions "Focus on" control is now a searchable bottom sheet (sprites + type-to-filter + keyboard nav) instead of a plain dropdown, so picking a target from a long threat list is quick.

## 2026-06-20

- **Inline boosts on the battle card.** Stat boosts now live right in the stat grid - each stat has +/- steppers and the displayed value updates live as you step a stage, so you no longer open a separate popup mid-battle. The grid is ordered Atk / SpA / Def / SpD / Spe, and status moved up next to ability/item/nature.
- **Reset battle state.** A reset button by the HP bar clears HP, boosts, and status back to fresh in one tap; it stays put (enabled only when there's something to reset) so the bar doesn't jump.
- **Opponent profile switcher.** A set picker on the opponent card lets you one-tap swap between curated meta builds (or the Auto build) for that species, keeping your current HP / status / boosts. Shares a row with the Deadliest / Tankiest buttons and opens as a bottom sheet.
- **Collapsible mon cards (mobile).** A chevron in the card corner tucks a mon down to just its sprite + name + types and hides its move rows, so you can focus the small screen on the other side.
- **Meta profiles for every mon, not just the top teams.** The opponent set picker now has profiles for all ~207 meta Pokémon (was ~70).
- **Opponent defaults to the most-used set.** Picking an opponent now auto-selects its single most common build (e.g. mostly-mega mons like Raichu default to their mega set, not a rare base set), and the set picker lists builds most-used first.
- **Mega sets get their real EVs.** Pikalytics omits EV spreads on mega-forme pages, so mega sets were calcing at base stats. The scraper now grafts the base species' actual spread onto each mega set (remapping the attack stat per forme, so Charizard-Mega-X stays physical and Mega-Y special).
- **Mega X/Y follows the held stone.** The mega toggle is a single Off/Mega control now; which forme you get (X vs Y) comes from the stone / chosen set rather than a separate X/Y switch that could contradict the item.
- **Bigger mobile nav tap targets.** The bottom-nav tabs are now 44px tall (was 40), meeting the standard minimum touch-target size.
- **Weather Ball shows its real type.** Weather Ball (and Terrain Pulse) now display the correct type and effectiveness in weather/terrain - Fire and super-effective in Sun, etc. - instead of always reading Normal. The damage was already correct.
- **Auto build is a fallback.** The synthesized "Auto" set only appears for off-meta mons with no curated profiles now, instead of always topping the list.

## 2026-06-19

- **Keyboard navigation in pickers.** Search pickers (species, item, ability, move, nature) now let you arrow up/down through the results and hit Enter to pick - keep typing to filter while the highlight tracks the top match.
- **Picker search polish.** Search boxes get a clear (x) button, a no-results message when nothing matches, and the Filters control is now an obvious bordered button instead of a tiny text link.

## 2026-06-18

- **Regulation M-B.** Added the new regulation's roster: 22 newly-legal Pokémon (Annihilape, Gholdengo, Grimmsnarl, Metagross, Swampert, Sceptile, Blaziken, Mawile, and more) plus 15 new Mega Evolutions, with their abilities (including Fire Mane and Eelevate). The current regulation now shows as a badge on the site logo.
- **New held items, with correct damage.** Life Orb (1.3×), Muscle Band / Wise Glasses (1.1×), Expert Belt (1.2× on super-effective), and Metronome now calculate properly; plus weather rocks, Light Clay, Big Root, Iron Ball, Shed Shell, Wide/Zoom Lens.
- **M-B move and balance changes.** New moves (Rage Fist, Make It Rain, Spirit Break, ...) and tweaks (Make It Rain now drops Special Attack two stages; Metagross loses Heavy Slam; Sceptile gains Earth Power).
- **Forme learnset fix.** Cosmetic formes that share a base learnset (e.g. Gourgeist-Super) no longer show an empty move list.
- **Chance-to-OHKO badge.** A move with a % chance to OHKO now gets its own orange badge and row tint, slotting between a guaranteed 2HKO (yellow) and a guaranteed OHKO (red) instead of rendering like a plain non-KO move.
- **No more misleading "100%" KO odds.** A near-certain but not guaranteed KO now caps at "99%" instead of rounding up to "100%"; 100% is reserved for truly guaranteed KOs.
- **M-B meta data.** Sets, top threats, candidate pool, and tournament teams now come from live Regulation M-B usage, with the new mons (Staraptor, Metagross, Gholdengo, Grimmsnarl, and more) ranked among the top threats.

## 2026-06-13

- **Quick battle without a team.** Battle screen lets you pick two Pokémon to compare even when you have no teams, with a prominent Create / Browse CTA on top and skeleton "Tap to pick" cards side-by-side below.
- **Empty team slots match the filled-tile height.** Slot rows no longer shrink when a team has no mons yet.
- **Latest meta refresh.** Pikalytics scrape re-run; 89 species with build variants and 20 fresh tournament-finisher teams.

## 2026-06-07

- **Spread damage toggle.** Doubles move sections get a `✥ Spread / ✥ Single` chip that swaps the 0.75× spread reduction for full single-target damage.
- **Weather-aware accuracy.** Hurricane / Thunder / *Storm hit 100% in Rain, 50% in Sun; Blizzard never misses in Snow.

## 2026-06-01

- **Pokepaste URL import.** Drop a `pokepast.es/<id>` link in the Showdown importer and the team loads automatically.
- **Format-aware suggestions.** Builder scores singles teams against singles threats, doubles against doubles.
- **Edit pencil on opponent card.** Top-left ✎ badge opens the MonEditor - makes editing the opponent's build discoverable.
- **Champions move legality.** Picker now sources from `@pkmn/ps`'s Champions learnsets - Froslass gets Nasty Plot, Floette-Eternal gets Light of Ruin, Sneasler stops cross-leaking Dragon Dance from regular Sneasel.

## 2026-05-30

- **Live Champions meta.** Sets, top threats, candidate pool, and Teams templates now come from real Pikalytics tournament data. Top threats grew 8 → 40; build dropdown tags meta variants as `META`.
- **Meta teams browser.** Permanent collapsible section on Teams with 20 tournament finishers and a search box (species / author / tournament).
- **Doubles threats lead the Builder.** Was Singles → Doubles, now Doubles → Singles.
- **Nav middle-click.** Tabs support middle-click and ⌘/Ctrl-click to open in a new browser tab.
- **Settings labelled on desktop.** Mobile keeps the icon-only gear.

## 2026-05-24

- **Empty Teams screen reborn.** Land on a sparkle hero with Create + Import CTAs and three preset tournament teams (Altkyle Rain, imstone Sand, Feis Fairy Spam) you can use in one tap.
- **In-app feedback.** Settings → Send feedback. Posts straight to me via Web3Forms — no GitHub account needed.
- **Trick Room-aware suggestions.** Builder detects a TR team (any drafted mon with Trick Room or active field state) and re-ranks counter suggestions with a slow-mon bias so slow nukers float to the top.
- **Counter-scoring fix.** Stopped claiming "Immune to all damaging moves" when the focused threat had no damaging moves modelled. A yellow warning chip now flags incomplete threats.
