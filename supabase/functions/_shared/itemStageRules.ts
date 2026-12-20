export const ITEM_STAGE_RULES = 'league-item-stage-v1';

export const leagueStageBounds = {
  1: [1, 4],
  2: [5, 10],
  3: [11, 16],
  4: [17, 20],
} as const;
export type LeagueStage = keyof typeof leagueStageBounds;
export const leagueStages: readonly LeagueStage[] = [1, 2, 3, 4];

export const itemRarities = ['NONE', 'COMMON', 'UNCOMMON', 'RARE', 'VERY_RARE', 'LEGENDARY', 'ARTIFACT'] as const;
export type ItemRarity = typeof itemRarities[number];
export const itemRarityStage: Readonly<Record<ItemRarity, LeagueStage>> = {
  NONE: 1, COMMON: 1, UNCOMMON: 1, RARE: 2, VERY_RARE: 3, LEGENDARY: 4, ARTIFACT: 4,
};
export const itemRarityLabels: Readonly<Record<ItemRarity, string>> = {
  NONE: 'Без редкости', COMMON: 'Обычный', UNCOMMON: 'Необычный', RARE: 'Редкий',
  VERY_RARE: 'Очень редкий', LEGENDARY: 'Легендарный', ARTIFACT: 'Артефакт',
};

export function isItemRarity(value: unknown): value is ItemRarity {
  return typeof value === 'string' && Object.hasOwn(itemRarityStage, value);
}

export function itemStageAllows(rarity: ItemRarity, stage: number | null): boolean {
  return stage !== null && Number.isInteger(stage) && stage <= 4 && stage >= itemRarityStage[rarity];
}

export function stageForLevel(level: number): LeagueStage | null {
  if (!Number.isInteger(level)) return null;
  return leagueStages.find(stage => {
    const [min, max] = leagueStageBounds[stage];
    return level >= min && level <= max;
  }) ?? null;
}
