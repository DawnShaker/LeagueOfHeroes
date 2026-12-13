import type { Spell } from '../types/spell.ts';

export type SpellFilterState = 'neutral' | 'include' | 'exclude';

export interface SpellFilterOption {
  value: string;
  state: SpellFilterState;
}

export function matchesSpellFilter(
  values: readonly string[],
  options: readonly SpellFilterOption[],
  requireAll = false,
): boolean {
  const included = options.filter(option => option.state === 'include');
  if (options.some(option => option.state === 'exclude' && values.includes(option.value))) return false;
  if (!included.length) return true;
  return requireAll
    ? included.every(option => values.includes(option.value))
    : included.some(option => values.includes(option.value));
}

export type SpellFilterRange = { min: number; max: number };
export type SpellFilterStop = { value: number; label: string };
export type SpellFilterRangeKey = 'level' | 'distance' | 'castingTime' | 'duration';

export function matchesSpellRange(
  values: readonly number[],
  range: SpellFilterRange | undefined,
  categories: readonly string[] = [],
  options: readonly SpellFilterOption[] = [],
): boolean {
  if (!range) return matchesSpellFilter(categories, options);
  if (options.some(option => option.state === 'exclude' && categories.includes(option.value))) return false;
  return values.some(value => value >= range.min && value <= range.max)
    || options.some(option => option.state === 'include' && categories.includes(option.value));
}

const feetPerMile = 5280;

function getTimeValues(text: string): number[] {
  return text.trim().toLowerCase().split(/\s+или\s+/).flatMap(part => {
    const value = part.replace(/^(?:концентрация,\s*)?(?:(?:вплоть\s+)?до\s+)?/u, '');
    if (/^мгновенн/u.test(value)) return [0];

    const match = value.match(/^(?:(\d+)\s+)?(раунд|минут|час|день|дня|дней)[а-яё]*(?![\p{L}\d])/u);
    if (!match) return [];
    const seconds = { раунд: 6, минут: 60, час: 3600, день: 86400, дня: 86400, дней: 86400 };
    return [Number(match[1] ?? 1) * seconds[match[2] as keyof typeof seconds]];
  });
}

export function getSpellFilterTraits(spell: Pick<Spell, 'level' | 'range' | 'castingTime' | 'duration'>) {
  const distanceText = spell.range.trim().toLowerCase();
  const distance = distanceText.match(/^(\d+)\s+(фут|мил)/u);
  const distanceCategory = distance ? undefined
    : distanceText.startsWith('на себя') ? 'self'
    : distanceText.startsWith('касание') ? 'touch'
    : distanceText.startsWith('в пределах видимости') ? 'sight'
    : distanceText.startsWith('неограниченная') ? 'unlimited'
    : 'special';

  const castingText = spell.castingTime.trim().toLowerCase();
  const castingCategory = /^(?:1\s+)?бонусн/u.test(castingText) ? 'bonus'
    : /^(?:1\s+)?реакц/u.test(castingText) ? 'reaction'
    : /^(?:1\s+)?действие/u.test(castingText) ? 'action'
    : undefined;

  const durationText = spell.duration.trim().toLowerCase();
  const durationCategories = [];
  if (/рассе|разве/u.test(durationText)) durationCategories.push('until-dispelled');
  if (/особая/u.test(durationText)) durationCategories.push('special');

  return {
    values: {
      level: [spell.level === 'cantrip' ? 0 : Number(spell.level)],
      distance: distance ? [Number(distance[1]) * (distance[2] === 'мил' ? feetPerMile : 1)] : [],
      castingTime: getTimeValues(castingText),
      duration: getTimeValues(durationText),
    } satisfies Record<SpellFilterRangeKey, number[]>,
    categories: {
      distance: distanceCategory ? [distanceCategory] : [],
      castingTime: castingCategory ? [castingCategory] : [],
      duration: durationCategories,
    },
    ritual: /ритуал/u.test(castingText),
  };
}

const distanceUnits = {
  foot: new Intl.NumberFormat('ru', { style: 'unit', unit: 'foot', unitDisplay: 'long' }),
  mile: new Intl.NumberFormat('ru', { style: 'unit', unit: 'mile', unitDisplay: 'long' }),
};
const timeUnits = [
  { seconds: 86400, format: new Intl.NumberFormat('ru', { style: 'unit', unit: 'day', unitDisplay: 'long' }) },
  { seconds: 3600, format: new Intl.NumberFormat('ru', { style: 'unit', unit: 'hour', unitDisplay: 'long' }) },
  { seconds: 60, format: new Intl.NumberFormat('ru', { style: 'unit', unit: 'minute', unitDisplay: 'long' }) },
];
const roundPluralRules = new Intl.PluralRules('ru');
const roundForms = { one: 'раунд', few: 'раунда', many: 'раундов' };

function spellFilterStopLabel(key: SpellFilterRangeKey, value: number) {
  if (key === 'level') return value === 0 ? 'Заговор' : `${value} уровень`;
  if (key === 'distance') return value >= feetPerMile && value % feetPerMile === 0
    ? distanceUnits.mile.format(value / feetPerMile)
    : distanceUnits.foot.format(value);
  if (value === 0) return 'Мгновенная';
  const unit = timeUnits.find(({ seconds }) => value % seconds === 0);
  if (unit) return unit.format.format(value / unit.seconds);

  const rounds = value / 6;
  const plural = roundPluralRules.select(rounds);
  return `${rounds} ${roundForms[plural as keyof typeof roundForms] ?? 'раунда'}`;
}

export function getSpellFilterStops(key: SpellFilterRangeKey, values: readonly number[]): SpellFilterStop[] {
  return [...new Set(values)].sort((a, b) => a - b)
    .map(value => ({ value, label: spellFilterStopLabel(key, value) }));
}

export function getMaterialComponentTraits(material = '') {
  const text = material.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').toLocaleLowerCase('ru');
  // Accept spaced prices, a trailing '+', all coin denominations, and explicit coin counts.
  const price = /\d[\d\s.,]*\+?\s*(?:(?:зм|см|мм|эм|пм|gp|sp|cp|ep|pp)(?![\p{L}])|(?:медн|серебрян|золот|электрум|платинов)[а-яё]*\s+монет[а-яё]*)/iu;
  let hasPricedConsumable = false;
  let clauseStart = 0;
  // Consumption qualifies the preceding components, up to the previous consumption clause.
  // This keeps an unpriced consumed reagent separate from a later, reusable priced focus.
  for (const match of text.matchAll(/(?:не\s+)?расход[а-яё]*/gu)) {
    if (!match[0].startsWith('не ') && price.test(text.slice(clauseStart, match.index))) {
      hasPricedConsumable = true;
    }
    clauseStart = match.index + match[0].length;
  }
  return { hasPrice: price.test(text), hasPricedConsumable };
}
