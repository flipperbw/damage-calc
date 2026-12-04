// Stat IDs aligned with @smogon/calc (no translation at the boundary).
export type StatID = 'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe';
export type StatIDExceptHP = Exclude<StatID, 'hp'>;

export const STAT_LABEL: Record<StatID, string> = {
  hp: 'HP',
  atk: 'Atk',
  def: 'Def',
  spa: 'SpA',
  spd: 'SpD',
  spe: 'Spe',
};

export const STAT_ORDER: readonly StatID[] = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'];
// Battle-card order: the two offensive stats first (atk, spa), then the
// defenses (def, spd), then spe. Only the battle card consumes this; the
// editor uses STAT_ORDER.
export const STAT_ORDER_NO_HP: readonly StatIDExceptHP[] = ['atk', 'spa', 'def', 'spd', 'spe'];
export type StatusName = 'Healthy' | 'Poisoned' | 'Badly Poisoned' | 'Burned' | 'Paralyzed' | 'Asleep' | 'Frozen';

export type MegaState = '' | 'mega' | 'mega-x' | 'mega-y' | 'mega-z';

/**
 * Optional override for the in-battle forme of species whose stats /
 * type / ability shift mid-battle. Empty = species-specific automatic
 * behaviour:
 *   - Palafin: stays in Zero form (Zero → Hero is a one-way switch
 *     triggered by switching out and back in, so the realistic default
 *     is Zero; the user flips this to 'palafin-hero' to model the
 *     post-switch state).
 *   - Aegislash: Stance Change auto-flips (Blade when attacking,
 *     Shield when defending). The user can force a single forme via
 *     'aegislash-shield' / 'aegislash-blade' for turn-1 / King's-Shield
 *     scenarios.
 *   - Mimikyu: Disguise active by default (absorbs one hit). User
 *     flips to 'mimikyu-busted' once the disguise is broken so the
 *     calc stops crediting the Disguise damage block.
 *   - Morpeko: Full Belly by default (Aura Wheel is Electric). User
 *     flips to 'morpeko-hangry' to model the alternate-turn state
 *     where Aura Wheel becomes Dark.
 *
 * Other species ignore this field.
 */
export type InBattleForme =
  | ''
  | 'palafin-hero'
  | 'aegislash-shield'
  | 'aegislash-blade'
  | 'mimikyu-busted'
  | 'morpeko-hangry';

export interface SavedMon {
  id: string; // uuid v4
  species: string; // canonical species name (e.g. "Garchomp")
  buildName?: string; // SETDEX_CHAMPIONS key, undefined when "Custom"
  item?: string;
  ability?: string;
  nature: string; // default 'Hardy'
  sps: Partial<Record<StatID, number>>; // each 0..32, sum ≤ 66
  moves: [string, string, string, string]; // '' for empty
  mega: MegaState; // '' = no mega; 'mega', 'mega-x', 'mega-y', or 'mega-z'
  inBattleForme?: InBattleForme; // override for Palafin / Aegislash
  currentHp?: number; // raw HP; undefined = full
  status?: StatusName;
  boosts: Partial<Record<StatIDExceptHP, number>>; // -6..+6
  /**
   * Per-move battle-state values for moves whose base power depends on hidden
   * battle state the calc can't infer from a static build (Last Respects scales
   * with fainted allies, Rage Fist with times hit). Keyed by move id (toID),
   * not slot index, so values survive move reordering. Absent / 0 means the
   * move behaves at its flat base power - existing saved teams are unaffected.
   * See app/src/calc/move-state.ts for the registry of qualifying moves.
   */
  moveState?: Record<string, number>;
  /**
   * Flash Fire has activated (the mon absorbed a Fire move), so its own Fire
   * moves get 1.5x. Only meaningful when the chosen ability is Flash Fire;
   * the adapter ignores it otherwise. In Champions (Regulation M-D on) the
   * boost survives Mega Evolution, so a Heatran that absorbed a Fire hit
   * keeps it as Mega Heatran (Water Compaction).
   */
  flashFire?: boolean;
}

export type Format = 'singles' | 'doubles';

export interface Team {
  id: string;
  name: string;
  format: Format;
  mons: SavedMon[]; // 0..6
  createdAt: number;
  updatedAt: number;
}

/**
 * A flat list of Pokémon used to evaluate a team against. Reuses SavedMon so
 * movesets/items/abilities are editable just like teams. Allows more than 6
 * mons. Curated lists ship with the app and are flagged isSeed=true; those
 * cannot be deleted (the user can still edit them or duplicate them to a
 * non-seed copy if they want to remove entries freely).
 */
export type SeedKey = 'singles' | 'doubles' | 'megas' | 'most-used';

export interface ThreatList {
  id: string;
  name: string;
  format: Format | 'any';
  mons: SavedMon[];
  isSeed: boolean;
  /**
   * Stable identifier for seed lists, independent of `name` (the user can
   * rename seeds). Code that needs to look up a specific seed (e.g. the
   * Suggestions section's reference to "Most-Used") uses this rather than
   * the display name. Undefined for user-created lists.
   */
  seedKey?: SeedKey;
  createdAt: number;
  updatedAt: number;
}

export interface SideState {
  stealthRock?: boolean;
  spikes?: 0 | 1 | 2 | 3;
  reflect?: boolean;
  lightScreen?: boolean;
  auroraVeil?: boolean;
  tailwind?: boolean;
  protect?: boolean;
  leechSeed?: boolean;
  saltCure?: boolean;
  helpingHand?: boolean;
  isPowerTrick?: boolean;
  friendGuard?: boolean;
  isSwitching?: boolean;
}

export interface FieldState {
  weather?: 'Sun' | 'Rain' | 'Sand' | 'Snow';
  terrain?: 'Electric' | 'Grassy' | 'Misty' | 'Psychic';
  isMagicRoom?: boolean;
  isWonderRoom?: boolean;
  isTrickRoom?: boolean;
  isGravity?: boolean;
  /**
   * Set when a non-active ally has Fairy Aura. Calc's Champions mechanics
   * applies a 4/3 BP boost on Fairy moves when this is true. Champions has
   * Fairy Aura in its ability allowlist; the corresponding Dark Aura is not
   * Champions-legal and is intentionally not modelled.
   */
  isFairyAura?: boolean;
  yourSide: SideState;
  oppSide: SideState;
}

export interface RecentOpponent {
  id: string;
  mon: SavedMon; // snapshot at time of last use
  lastUsed: number;
  useCount: number;
}

export type Notation = 'percent' | 'pixels';
export type Tab = 'battle' | 'teams' | 'builder' | 'settings';

/**
 * Which mon (if any) the MonEditor sheet is currently open on. Persisted so
 * that when iOS unloads the tab under memory pressure and reloads, the user
 * lands back on the same edit they were doing.
 *
 * Only the *target* is persisted - the editor's draft fields (the WIP form)
 * still live in MonEditor's local useState and are deliberately transient.
 * Losing in-progress unsaved edits across an unload is the expected tradeoff:
 * the alternative is constantly writing keystrokes into the store.
 */
export type EditorTarget =
  | { kind: 'team-mon'; teamId: string; monId: string }
  | { kind: 'opponent' }
  | { kind: 'threat-mon'; threatListId: string; monId: string }
  | null;

export interface AppState {
  teams: Team[];
  activeTeamId: string | null;
  activeMonIndex: number; // 0..5 in active team
  opponent: SavedMon | null;
  recentOpponents: RecentOpponent[]; // capped 30, LRU
  threatLists: ThreatList[]; // seeded by v4 migration
  field: FieldState;
  /**
   * Pinned field-state shortcuts. Each entry is a pin key from
   * `@/data/field-pins`. Surfaced as one-tap toggle chips above the
   * "+ Field" button so users running a Trick Room or Tailwind team can
   * flip those flags without opening the full drawer.
   */
  pinnedFieldKeys: string[];
  notation: Notation;
  tab: Tab;
  editor: EditorTarget; // persisted: survives iOS reload-on-unload
  /**
   * The most recent CHANGELOG heading the user has dismissed. We compare
   * against the latest heading in the shipped changelog to decide whether
   * the "What's new" Settings action shows an unread dot. `null` means
   * "never opened" — every first-time view of the changelog clears it.
   */
  lastSeenChangelogHeading: string | null;
}

export const SP_PER_STAT_MAX = 32;
export const SP_TOTAL_MAX = 66;
export const RECENT_OPPONENT_CAP = 30;
