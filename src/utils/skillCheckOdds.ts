export const extraDice = [0, 4, 6, 8, 10, 12] as const;
export type ExtraDie = typeof extraDice[number];

interface Check {
  dc: number;
  modifier: number;
  reliable: boolean;
  die: ExtraDie;
}

/** The modifier includes proficiency or expertise. The extra die is rolled once per check. */
export function skillCheckOdds({ dc, modifier, reliable, die }: Check) {
  if (!Number.isSafeInteger(dc) || !Number.isSafeInteger(modifier) || !extraDice.includes(die)) {
    throw new RangeError('Проверьте СЛ, модификатор и кость.');
  }
  const floor = reliable ? 10 : 1;
  let single = 0;
  let high = 0;
  let low = 0;
  // Condition on the same extra roll for both d20s. Squaring the average would
  // incorrectly give the two d20s independent bonus dice.
  for (let extra = die ? 1 : 0; extra <= die; extra++) {
    const needed = dc - modifier - extra;
    const wins = needed <= floor ? 20 : Math.max(0, 21 - needed);
    single += wins;
    high += 400 - (20 - wins) ** 2;
    low += wins ** 2;
  }
  const count = die || 1;
  return {
    ordinary: single / (20 * count),
    advantage: high / (400 * count),
    disadvantage: low / (400 * count),
    minimum: modifier + floor + (die ? 1 : 0),
    maximum: modifier + 20 + die
  };
}

const percent = new Intl.NumberFormat('ru-RU', {style: 'percent', maximumFractionDigits: 2});
export function chanceLabel(value: number) {
  return percent.format(value);
}
