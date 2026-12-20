import type { SpellSource } from '../../types/spell';

function speciesSource(id: string, label: string, variant?: string): SpellSource {
  const href = variant ? `/races/${id}?variant=${variant}` : `/races/${id}/`;
  return { type: 'species', name: `<a href="${href}">${label}</a>` };
}

export const speciesSources = {
  aarakocra: speciesSource('aarakocra', 'Ааракокра'),
  aasimar: speciesSource('aasimar', 'Аасимар'),
  duergar: speciesSource('dwarf', 'Дварф (Дуэргар)', 'duergar'),
  astralElf: speciesSource('elf', 'Астральный эльф', 'astral'),
  drow: speciesSource('elf', 'Эльф (Дроу)', 'drow'),
  highElf: speciesSource('elf', 'Высший эльф', 'high-elf'),
  pallidElf: speciesSource('elf', 'Бледный эльф', 'pallid'),
  woodElf: speciesSource('elf', 'Лесной эльф', 'wood-elf'),
  fairy: speciesSource('fairy', 'Фэйри'),
  firbolg: speciesSource('firbolg', 'Фирболг'),
  airGenasi: speciesSource('genasi', 'Дженази Воздуха', 'air-genasi'),
  earthGenasi: speciesSource('genasi', 'Дженази Земли', 'earth-genasi'),
  fireGenasi: speciesSource('genasi', 'Дженази Огня', 'fire-genasi'),
  waterGenasi: speciesSource('genasi', 'Дженази Воды', 'water-genasi'),
  githyanki: speciesSource('gith', 'Гитъянки', 'githyanki'),
  githzerai: speciesSource('gith', 'Гитцерай', 'githzerai'),
  deepGnome: speciesSource('gnome', 'Глубинный гном', 'deep-gnome'),
  forestGnome: speciesSource('gnome', 'Лесной гном', 'forest-gnome'),
  drowHalfElf: speciesSource('halfelf', 'Полуэльф (Дроу)', 'drow'),
  lunarSolarHalfElf: speciesSource('halfelf', 'Лунный/Солнечный полуэльф', 'lunar-solar'),
  hexblood: speciesSource('hexblood', 'Ведьмовская кровь'),
  kobold: speciesSource('kobold', 'Кобольд'),
  tiefling: speciesSource('tiefling', 'Тифлинг'),
  asmodeusTiefling: speciesSource('tiefling', 'Тифлинг Асмодея', 'asmodeus-tiefling'),
  baalzebulTiefling: speciesSource('tiefling', 'Тифлинг Вельзевула', 'baalzebul-tiefling'),
  devilsTongue: speciesSource('tiefling', 'Тифлинг (Дьявольский язык)', 'devil-s-tongue'),
  dispaterTiefling: speciesSource('tiefling', 'Тифлинг Диспатера', 'dispater-tiefling'),
  fiernaTiefling: speciesSource('tiefling', 'Тифлинг Фьерна', 'fierna-tiefling'),
  glasyaTiefling: speciesSource('tiefling', 'Тифлинг Гласии', 'glasya-tiefling'),
  infernalTiefling: speciesSource('tiefling', 'Тифлинг (Инфернальное происхождение)', 'infernal-tiefling'),
  levistusTiefling: speciesSource('tiefling', 'Тифлинг Левистуса', 'levistus-tiefling'),
  mammonTiefling: speciesSource('tiefling', 'Тифлинг Маммона', 'mammon-tiefling'),
  mephistophelesTiefling: speciesSource('tiefling', 'Тифлинг Мефестофеля', 'mephistopheles-tiefling'),
  zarielTiefling: speciesSource('tiefling', 'Тифлинг Зариэль', 'zariel-tiefling'),
  triton: speciesSource('triton', 'Тритон'),
  yuanTi: speciesSource('yuan-ti', 'Юань-ти'),
};
