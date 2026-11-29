// Only link spells actually named in a trait. Ordinary words such as “щит”
// and “прыжок” also occur in traits that grant no magic.
const traits: Record<string, string[]> = {
  'Зовущий ветер': ['gust-of-wind'],
  'Носитель света': ['light'],
  'Лечащая машина': ['mending', 'сure-wounds', 'healing-word', 'mass-cure-wounds', 'mass-healing-word', 'spare-the-dying'],
  'Ведьмовская магия': ['disguise-self', 'hex'],
  'Псионика гитцераев': ['mage-hand', 'shield', 'detect-thoughts'],
  'Псионика гитъянки': ['mage-hand', 'jump', 'misty-step'],
  'Гномье происхождение — Лесной гном': ['minor-illusion', 'speak-with-animals'],
  'Гномье происхождение — Скальный гном': ['mending', 'prestidigitation'],
  'Дар свирфнеблина': ['disguise-self', 'nondetection'],
  'Дуэргарская магия': ['enlarge-reduce', 'invisibility'],
  'Общение с ветром': ['shocking-grasp', 'feather-fall', 'levitate'],
  'Слияние с камнем': ['blade-ward', 'pass-without-trace'],
  'Выброс пламени': ['produce-flame', 'burning-hands', 'flame-blade'],
  'Призыв волны': ['acid-splash', 'create-or-destroy-water', 'water-walk'],
  'Отделённый от снов': ['dream'],
  'Дитя леса': ['druidcraft', 'entangle', 'spike-growth'],
  'Магия дроу': ['dancing-lights', 'faerie-fire', 'darkness'],
  'Дар фей': ['friends'],
  'Потустороннее присутствие': ['thaumaturgy'],
  'Управление воздухом и водой': ['fog-cloud', 'gust-of-wind', 'water-walk'],
  'Магия фирболгов': ['detect-magic', 'disguise-self'],
  'Магия фей': ['druidcraft', 'faerie-fire', 'enlarge-reduce'],
  'Астральное пламя': ['dancing-lights', 'light', 'sacred-flame'],
  'Благословение Лунного ткача': ['light', 'sleep', 'invisibility'],
  'Змеиные заклинания': ['animal-friendship', 'poison-spray', 'suggestion'],
};

const lineageSpells = [
  'prestidigitation', 'hellish-rebuke', 'darkness', 'ray-of-sickness', 'crown-of-madness', 'minor-illusion',
  'disguise-self', 'invisibility', 'detect-thoughts', 'searing-smite', 'shining-smite', 'ray-of-frost',
  'armor-of-agathys', 'mage-hand', 'tensers-floating-disk', 'arcane-lock', 'burning-hands', 'flame-blade',
  'friends', 'charm-person', 'suggestion', 'vicious-mockery', 'enthrall', 'poison-spray', 'hold-person',
  'chill-touch', 'false-life', 'ray-of-enfeeblement', 'fire-bolt', 'dancing-lights', 'faerie-fire',
  'detect-magic', 'misty-step', 'druidcraft', 'longstrider', 'pass-without-trace',
];

export const speciesSpellAliases: Record<string, Record<string, string>> = {
  'arcane-lock': { 'Волшебний замок': 'Волшебный замок' },
  'light': { 'Cвет': 'Свет' },
  'shining-smite': { 'Клеймящая кара': 'Клеймящая кара' },
  'spike-growth': { 'Поросль шипов': 'Поросль шипов' },
};

const traitIds = new Map(Object.entries(traits).map(([title, ids]) => [title.toLocaleLowerCase('ru'), ids]));

export function speciesSpellIds(title: string) {
  const name = title.toLocaleLowerCase('ru');
  if (name.startsWith('происхождение исчадия — ') || name.startsWith('происхождения эльфов — ')) {
    return lineageSpells;
  }
  return traitIds.get(name) ?? [];
}
