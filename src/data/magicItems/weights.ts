import { items } from '../items/index.ts';

const gear = new Map(items.map(item => [item.id, item]));

function baseItem(id: string) {
  const item = gear.get(id);
  if (!item) throw new Error(`Не найдена основа магического предмета: ${id}`);
  return item;
}

// Only a single, unambiguous mass belongs in the sortable weight column.
export function weightByBase(...ids: string[]) {
  return groupedWeights(ids, 1);
}

function groupedWeights(ids: string[], multiplier: number) {
  const groups = new Map<string, string[]>();
  for (const id of ids) {
    const { name, weight: baseWeight } = baseItem(id);
    const weight = multiplier === 1 || baseWeight === '-'
      ? baseWeight
      : `${(parseFloat(baseWeight.replace(',', '.')) * multiplier).toLocaleString('ru')} фнт.`;
    if (!groups.has(weight)) groups.set(weight, []);
    groups.get(weight)!.push(name);
  }
  if (groups.size === 1) return { weight: groups.keys().next().value! };
  const order = (weight: string) => weight === '-' ? Infinity : parseFloat(weight.replace(',', '.'));
  const lines = [...groups]
    .sort(([a], [b]) => order(a) - order(b))
    .map(([weight, names]) => `${weight === '-' ? 'Вес не указан' : weight} — ${names.join(', ')}`);
  return { weight: 'По основе', weightNote: lines.join('\n') };
}

function ammoWeight(id: string, label: string) {
  const { name, weight } = baseItem(id);
  const count = Number(name.match(/\((\d+)\)$/)?.[1]);
  const pounds = parseFloat(weight.replace(',', '.'));
  if (!count || !Number.isFinite(pounds)) throw new Error(`Проверьте упаковку: ${name}`);
  return `${label} — ${(pounds / count).toLocaleString('ru', { maximumFractionDigits: 6 })} фнт.`;
}

const ammunition = {
  weight: 'По основе',
  weightNote: [
    'Вес одного боеприпаса',
    ammoWeight('arrow', 'Стрела'),
    ammoWeight('bolt', 'Болт'),
    ammoWeight('sling-bullet', 'Снаряд пращи'),
    ammoWeight('needle', 'Игла'),
    ammoWeight('firearm-bullet', 'Пуля огнестрельного оружия'),
  ].join('\n'),
};
const melee = items.filter(item => item.type.endsWith('рукопашное оружие')).map(item => item.id);
const ranged = items.filter(item => item.type.endsWith('дальнобойное оружие')).map(item => item.id);
const armor = items.filter(item => item.type.endsWith(' доспех'));
const mediumOrHeavy = armor.filter(item => item.type !== 'Лёгкий доспех').map(item => item.id);
const metalArmor = mediumOrHeavy.filter(id => id !== 'hide-armor');
const swords = ['greatsword', 'longsword', 'rapier', 'scimitar', 'shortsword'];
const meleeWeight = weightByBase(...melee);

export const baseWeights = {
  ammunition,
  adamantineWeapon: {
    weight: 'По основе',
    weightNote: `Рукопашное оружие\n${meleeWeight.weightNote}\n${ammunition.weightNote}`,
  },
  weapon: weightByBase(...melee, ...ranged),
  melee: meleeWeight,
  ranged: weightByBase(...ranged),
  sword: weightByBase(...swords, 'double-bladed-scimitar'),
  swordOrGlaive: weightByBase(...swords, 'double-bladed-scimitar', 'glaive'),
  slashingSword: weightByBase('glaive', 'greatsword', 'longsword', 'scimitar', 'double-bladed-scimitar'),
  bow: weightByBase('longbow', 'shortbow'),
  armor: weightByBase(...armor.map(item => item.id)),
  lightOrMedium: weightByBase(...armor.filter(item => item.type !== 'Тяжёлый доспех').map(item => item.id)),
  mediumOrHeavy: weightByBase(...mediumOrHeavy),
  metalArmor: weightByBase(...metalArmor),
  mithralArmor: groupedWeights(metalArmor, 0.5),
  instrument: weightByBase(...items.filter(item => item.type === 'Музыкальные инструменты').map(item => item.id)),
  clothes: weightByBase('clothes-common', 'clothes-travelers', 'clothes-fine'),
  focus: weightByBase('orb', 'amulet', 'crystal'),
  ornament: { weight: 'По основе', weightNote: 'Учитывайте вес выбранного украшения, плаща или другого аксессуара.' },
  vessel: { weight: 'По основе', weightNote: 'Учитывайте вес выбранного сосуда и его содержимого.' },
};
