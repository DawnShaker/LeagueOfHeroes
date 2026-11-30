import type { Creature } from '../../types/creature.ts';

// Stat blocks from the 5e.tools bestiary snapshot 2512db75eb48ef06f6190b086a82430887906dca.
const sources = {
  AWM: { code: "AWM", name: "Приключение с Маком", edition: "2014" },
  BAM: { code: "BAM", name: "Астральный зверинец Бу", edition: "2014" },
  BGDIA: { code: "BGDiA", name: "Врата Балдура: Нисхождение в Авернус", edition: "2014" },
  GoS: { code: "GoS", name: "Призраки Солтмарша", edition: "2014" },
  IDRotF: { code: "IDRotF", name: "Долина Ледяного Ветра: Иней Морозной Девы", edition: "2014" },
  JttRC: { code: "JttRC", name: "Путешествия через Лучезарную цитадель", edition: "2014" },
  SKT: { code: "SKT", name: "Гром Штормового Короля", edition: "2014" },
  ToA: { code: "ToA", name: "Гробница аннигиляции", edition: "2014" },
  WDH: { code: "WDH", name: "Глубоководье: Драконий куш", edition: "2014" },
  WDMM: { code: "WDMM", name: "Глубоководье: Подземелье безумного мага", edition: "2014" },
  XDMG: { code: "DMG24", name: "Руководство Мастера", edition: "2024" },
  XMM: { code: "XMM", name: "Бестиарий 2025", edition: "2024" },
} as const;

type FamiliarBeast = Omit<Creature, 'type' | 'alignment' | 'damageImmunities' | 'conditionImmunities' | 'reactions'>;

function beast(data: FamiliarBeast): Creature {
  return { type: 'Зверь', alignment: 'Без мировоззрения', damageImmunities: [], conditionImmunities: [], reactions: [], ...data };
}

function source(key: keyof typeof sources, name: string, page: number): Creature['source'] {
  const hash = [name, key].map(part => encodeURIComponent(part.toLowerCase())).join('_');
  return { ...sources[key], page, href: 'https://5e.tools/bestiary.html#' + hash };
}

export const additionalFamiliarBeasts: Creature[] = [
  beast({
    id: "almiraj-toa", name: "Альмираж", nameEn: "Almiraj",
    source: source("ToA", "Almiraj", 211), size: "Маленький",
    armorClass: "13", hitPoints: "3", hitDice: "1к6", speed: "50 футов",
    abilities: { str: 2, dex: 16, con: 10, int: 2, wis: 14, cha: 10 },
    skills: "Восприятие +4, Скрытность +5",
    senses: "Тёмное зрение 30 футов, Пассивное Восприятие 14",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острые чувства", paragraphs: ["Альмираж совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на слух или зрение."] },
    ],
    actions: [
      { name: "Рог", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 5 (1к4 + 3) колющего урона."] },
    ],
    information: ["В «Гробнице аннигиляции» указано, что эту форму можно выбрать для «Поиска фамильяра» с разрешения Мастера."],
  }),
  beast({
    id: "awakened-rat-wdh", name: "Пробуждённая крыса", nameEn: "Awakened Rat",
    source: source("WDH", "Awakened Rat", 102), size: "Крошечный",
    armorClass: "10", hitPoints: "1", hitDice: "1к4 - 1", speed: "20 футов",
    abilities: { str: 2, dex: 11, con: 9, int: 10, wis: 10, cha: 4 },
    senses: "Тёмное зрение 30 футов, Пассивное Восприятие 10",
    languages: "Общий",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острый нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на обоняние."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +0 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "baboon-xmm", name: "Бабуин", nameEn: "Baboon",
    source: source("XMM", "Baboon", 349), size: "Маленький",
    armorClass: "12", hitPoints: "3", hitDice: "1к6", speed: "30 футов, лазание 30 футов",
    abilities: { str: 8, dex: 14, con: 11, int: 4, wis: 12, cha: 6 },
    senses: "Пассивное Восприятие 11",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 (1к4 - 1) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "badger-xmm", name: "Барсук", nameEn: "Badger",
    source: source("XMM", "Badger", 349), size: "Крошечный",
    armorClass: "11", hitPoints: "5", hitDice: "1к4 + 3", speed: "20 футов, копание 5 футов",
    abilities: { str: 10, dex: 11, con: 16, int: 2, wis: 12, cha: 5 },
    skills: "Восприятие +3",
    damageResistances: ["Яд"],
    senses: "Тёмное зрение 30 футов, Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "boontu-monkey-awm", name: "Обезьяна Бунту", nameEn: "Boontu Monkey",
    source: source("AWM", "Boontu Monkey", 30), size: "Крошечный",
    armorClass: "12", hitPoints: "3", speed: "20 футов, лазание 20 футов",
    abilities: { str: 8, dex: 14, con: 11, int: 5, wis: 12, cha: 6 },
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 (1к4 - 1) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "chimeric-baboon-idrotf", name: "Химерный бабуин", nameEn: "Chimeric Baboon",
    source: source("IDRotF", "Chimeric Baboon", 246), size: "Маленький",
    armorClass: "12", hitPoints: "3", hitDice: "1к6", speed: "30 футов, лазание 30 футов",
    abilities: { str: 8, dex: 14, con: 11, int: 4, wis: 12, cha: 6 },
    senses: "Пассивное Восприятие 11",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 (1к4 - 1) колющего урона плюс 3 (1к6) урона Ядом."] },
    ],
    information: [],
  }),
  beast({
    id: "chimeric-cat-idrotf", name: "Химерная кошка", nameEn: "Chimeric Cat",
    source: source("IDRotF", "Chimeric Cat", 246), size: "Крошечный",
    armorClass: "12", hitPoints: "2", hitDice: "1к4", speed: "40 футов, лазание 30 футов",
    abilities: { str: 3, dex: 15, con: 10, int: 3, wis: 12, cha: 7 },
    skills: "Восприятие +3, Скрытность +4",
    senses: "Слепое зрение 60 футов, Чувство вибрации 60 футов, Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острый нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на обоняние."] },
    ],
    actions: [
      { name: "Когти", paragraphs: ["Рукопашная атака: +0 к попаданию, досягаемость 5 футов. Попадание: 1 рубящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "chimeric-fox-idrotf", name: "Химерная лисица", nameEn: "Chimeric Fox",
    source: source("IDRotF", "Chimeric Fox", 246), size: "Крошечный",
    armorClass: "13", hitPoints: "2", hitDice: "1к4", speed: "30 футов, копание 5 футов",
    abilities: { str: 2, dex: 16, con: 11, int: 3, wis: 12, cha: 6 },
    skills: "Восприятие +3, Скрытность +5",
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Химерное создание", paragraphs: ["Шерсть лисицы меняет цвет под окружение. Лисица совершает проверки Ловкости (Скрытность) с Преимуществом."] },
      { name: "Острый слух", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на слух."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "chimeric-hare-idrotf", name: "Химерный заяц", nameEn: "Chimeric Hare",
    source: source("IDRotF", "Chimeric Hare", 246), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "20 футов, полёт 30 футов, копание 5 футов",
    abilities: { str: 1, dex: 17, con: 9, int: 2, wis: 11, cha: 4 },
    skills: "Восприятие +2, Скрытность +5",
    senses: "Пассивное Восприятие 12",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Побег", paragraphs: ["В каждый свой ход заяц может Бонусным действием совершить Рывок, Отход или Засаду."] },
    ],
    actions: [],
    information: [],
  }),
  beast({
    id: "chimeric-rat-idrotf", name: "Химерная крыса", nameEn: "Chimeric Rat",
    source: source("IDRotF", "Chimeric Rat", 246), size: "Крошечный",
    armorClass: "10", hitPoints: "1", hitDice: "1к4 - 1", speed: "20 футов",
    abilities: { str: 2, dex: 11, con: 9, int: 2, wis: 10, cha: 4 },
    senses: "Тёмное зрение 30 футов, Пассивное Восприятие 10",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острый нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на обоняние."] },
      { name: "Химерное создание", paragraphs: ["У крысы есть жабры и переливчатая чешуя. Она может дышать воздухом и под водой."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +0 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "chimeric-weasel-idrotf", name: "Химерная куница", nameEn: "Chimeric Weasel",
    source: source("IDRotF", "Chimeric Weasel", 246), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "30 футов",
    abilities: { str: 3, dex: 16, con: 8, int: 2, wis: 12, cha: 3 },
    skills: "Восприятие +3, Скрытность +5",
    senses: "Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острые слух и нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на слух или обоняние."] },
      { name: "Химерное создание", paragraphs: ["Глаза куницы испускают Яркий свет в радиусе 20 футов и Тусклый свет ещё на 20 футов."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "crab-xmm", name: "Краб", nameEn: "Crab",
    source: source("XMM", "Crab", 351), size: "Крошечный",
    armorClass: "11", hitPoints: "3", hitDice: "1к4 + 1", speed: "20 футов, плавание 20 футов",
    abilities: { str: 6, dex: 11, con: 12, int: 1, wis: 8, cha: 2 },
    skills: "Скрытность +2",
    senses: "Слепое зрение 30 футов, Пассивное Восприятие 9",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Амфибия", paragraphs: ["Краб может дышать воздухом и под водой."] },
    ],
    actions: [
      { name: "Клешня", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 1 дробящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "crow-wdmm", name: "Ворона", nameEn: "Crow",
    source: source("WDMM", "Crow", 302), size: "Крошечный",
    armorClass: "12", hitPoints: "1", hitDice: "1к4 - 1", speed: "10 футов, полёт 50 футов",
    abilities: { str: 2, dex: 14, con: 8, int: 2, wis: 12, cha: 6 },
    skills: "Восприятие +3",
    senses: "Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Подражание", paragraphs: ["Ворона может подражать простым звукам, которые слышала, например шёпоту, младенческому плачу или стрекотанию животного. Слышащее их существо может распознать имитацию успешной проверкой Мудрости (Проницательность) Сл 10."] },
    ],
    actions: [
      { name: "Клюв", paragraphs: ["Рукопашная атака: +4 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "deer-xmm", name: "Олень", nameEn: "Deer",
    source: source("XMM", "Deer", 352), size: "Средний",
    armorClass: "13", hitPoints: "4", hitDice: "1к8", speed: "50 футов",
    abilities: { str: 11, dex: 16, con: 11, int: 2, wis: 14, cha: 5 },
    skills: "Восприятие +4",
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 14",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Проворство", paragraphs: ["Олень не провоцирует Провоцированные атаки, когда выходит из зоны досягаемости врага."] },
    ],
    actions: [
      { name: "Таран", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 2 (1к4) дробящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "eagle-xmm", name: "Орёл", nameEn: "Eagle",
    source: source("XMM", "Eagle", 353), size: "Маленький",
    armorClass: "12", hitPoints: "4", hitDice: "1к6 + 1", speed: "10 футов, полёт 60 футов",
    abilities: { str: 6, dex: 15, con: 12, int: 2, wis: 14, cha: 7 },
    skills: "Восприятие +6",
    senses: "Пассивное Восприятие 16",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [],
    actions: [
      { name: "Когти", paragraphs: ["Рукопашная атака: +4 к попаданию, досягаемость 5 футов. Попадание: 4 (1к4 + 2) рубящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "falcon-wdh", name: "Сокол", nameEn: "Falcon",
    source: source("WDH", "Falcon", 53), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "10 футов, полёт 60 футов",
    abilities: { str: 5, dex: 16, con: 8, int: 2, wis: 14, cha: 6 },
    skills: "Восприятие +4",
    senses: "Пассивное Восприятие 14",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острое зрение", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на зрение."] },
    ],
    actions: [
      { name: "Когти", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 1 рубящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "fish-gos", name: "Рыба", nameEn: "Fish",
    source: source("GoS", "Fish", 224), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "плавание 40 футов",
    abilities: { str: 2, dex: 16, con: 9, int: 1, wis: 7, cha: 2 },
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 8",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Водное дыхание", paragraphs: ["Существо может дышать только под водой."] },
    ],
    actions: [],
    information: [],
  }),
  beast({
    id: "flying-monkey-toa", name: "Летающая обезьяна", nameEn: "Flying Monkey",
    source: source("ToA", "Flying Monkey", 220), size: "Маленький",
    armorClass: "12", hitPoints: "3", hitDice: "1к6", speed: "30 футов, лазание 20 футов, полёт 30 футов",
    abilities: { str: 8, dex: 14, con: 11, int: 5, wis: 12, cha: 6 },
    senses: "Пассивное Восприятие 11",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 (1к4 - 1) колющего урона."] },
    ],
    information: ["В «Гробнице аннигиляции» указано, что эту форму можно выбрать для «Поиска фамильяра» с разрешения Мастера."],
  }),
  beast({
    id: "fox-idrotf", name: "Лисица", nameEn: "Fox",
    source: source("IDRotF", "Fox", 288), size: "Крошечный",
    armorClass: "13", hitPoints: "2", hitDice: "1к4", speed: "30 футов, копание 5 футов",
    abilities: { str: 2, dex: 16, con: 11, int: 3, wis: 12, cha: 6 },
    skills: "Восприятие +3, Скрытность +5",
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острый слух", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на слух."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "giant-fire-beetle-xmm", name: "Гигантский огненный жук", nameEn: "Giant Fire Beetle",
    source: source("XMM", "Giant Fire Beetle", 357), size: "Маленький",
    armorClass: "13", hitPoints: "4", hitDice: "1к6 + 1", speed: "30 футов, лазание 30 футов",
    abilities: { str: 8, dex: 10, con: 12, int: 1, wis: 7, cha: 3 },
    damageResistances: ["Огонь"],
    senses: "Слепое зрение 30 футов, Пассивное Восприятие 8",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Свечение", paragraphs: ["Жук испускает Яркий свет в радиусе 10 футов и Тусклый свет ещё на 10 футов."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 огненного урона."] },
    ],
    information: [],
  }),
  beast({
    id: "goat-xmm", name: "Коза", nameEn: "Goat",
    source: source("XMM", "Goat", 362), size: "Средний",
    armorClass: "10", hitPoints: "4", hitDice: "1к8", speed: "40 футов, лазание 30 футов",
    abilities: { str: 11, dex: 10, con: 11, int: 2, wis: 10, cha: 5 },
    skills: "Восприятие +2",
    savingThrows: { str: "+2" },
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 12",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [],
    actions: [
      { name: "Таран", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 1 дробящего урона или 2 (1к4) дробящего урона, если непосредственно перед попаданием коза переместилась по прямой к цели не менее чем на 20 футов."] },
    ],
    information: [],
  }),
  beast({
    id: "hare-idrotf", name: "Заяц", nameEn: "Hare",
    source: source("IDRotF", "Hare", 294), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "20 футов, копание 5 футов",
    abilities: { str: 1, dex: 17, con: 9, int: 2, wis: 11, cha: 4 },
    skills: "Восприятие +2, Скрытность +5",
    senses: "Пассивное Восприятие 12",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Побег", paragraphs: ["В каждый свой ход заяц может Бонусным действием совершить Рывок, Отход или Засаду."] },
    ],
    actions: [],
    information: [],
  }),
  beast({
    id: "hyena-xmm", name: "Гиена", nameEn: "Hyena",
    source: source("XMM", "Hyena", 363), size: "Средний",
    armorClass: "11", hitPoints: "5", hitDice: "1к8 + 1", speed: "50 футов",
    abilities: { str: 11, dex: 13, con: 12, int: 2, wis: 12, cha: 5 },
    skills: "Восприятие +3",
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 3 (1к6) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "jackal-xmm", name: "Шакал", nameEn: "Jackal",
    source: source("XMM", "Jackal", 364), size: "Маленький",
    armorClass: "12", hitPoints: "3", hitDice: "1к6", speed: "40 футов",
    abilities: { str: 8, dex: 15, con: 11, int: 3, wis: 12, cha: 6 },
    skills: "Восприятие +5, Скрытность +4",
    senses: "Тёмное зрение 90 футов, Пассивное Восприятие 15",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 (1к4 - 1) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "knucklehead-trout-idrotf", name: "Костеголовая форель", nameEn: "Knucklehead Trout",
    source: source("IDRotF", "Knucklehead Trout", 295), size: "Маленький",
    armorClass: "12", hitPoints: "7", hitDice: "2к6", speed: "0 футов, плавание 30 футов",
    abilities: { str: 14, dex: 14, con: 11, int: 1, wis: 6, cha: 1 },
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 8",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Водное дыхание", paragraphs: ["Существо может дышать только под водой."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +4 к попаданию, досягаемость 5 футов. Попадание: 4 (1к4 + 2) колющего урона."] },
      { name: "Хвост", paragraphs: ["Рукопашная атака: +4 к попаданию, досягаемость 5 футов. Попадание: 4 (1к4 + 2) дробящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "peacock-bgdia", name: "Павлин", nameEn: "Peacock",
    source: source("BGDIA", "Peacock", 195), size: "Средний",
    armorClass: "10", hitPoints: "5", hitDice: "1к8 + 1", speed: "10 футов, полёт 50 футов",
    abilities: { str: 7, dex: 10, con: 13, int: 2, wis: 12, cha: 4 },
    skills: "Восприятие +3",
    senses: "Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острые зрение и нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на зрение или обоняние."] },
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Клюв", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 2 (1к4) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "pig-skt", name: "Свинья", nameEn: "Pig",
    source: source("SKT", "Pig", 143), size: "Средний",
    armorClass: "11 (природный доспех)", hitPoints: "5", hitDice: "1к8 + 1", speed: "30 футов",
    abilities: { str: 13, dex: 11, con: 12, int: 2, wis: 9, cha: 5 },
    senses: "Пассивное Восприятие 9",
    challenge: "0 (0 опыта)", proficiencyBonus: "+2",
    traits: [],
    actions: [],
    information: [],
  }),
  beast({
    id: "piranha-xmm", name: "Пиранья", nameEn: "Piranha",
    source: source("XMM", "Piranha", 366), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "5 футов, плавание 40 футов",
    abilities: { str: 2, dex: 16, con: 9, int: 1, wis: 7, cha: 2 },
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 8",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Водное дыхание", paragraphs: ["Существо может дышать только под водой."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +5 к попаданию с Преимуществом, если у цели меньше максимума Хитов, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "rooster-jttrc", name: "Петух", nameEn: "Rooster",
    source: source("JttRC", "Rooster", 206), size: "Крошечный",
    armorClass: "13", hitPoints: "1", hitDice: "1к4 - 1", speed: "10 футов",
    abilities: { str: 5, dex: 16, con: 8, int: 2, wis: 14, cha: 6 },
    skills: "Восприятие +4",
    senses: "Пассивное Восприятие 14",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острое зрение", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на зрение."] },
    ],
    actions: [
      { name: "Когти", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 1 рубящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "scorpion-xmm", name: "Скорпион", nameEn: "Scorpion",
    source: source("XMM", "Scorpion", 369), size: "Крошечный",
    armorClass: "11", hitPoints: "1", hitDice: "1к4 - 1", speed: "10 футов",
    abilities: { str: 2, dex: 11, con: 8, int: 1, wis: 8, cha: 2 },
    senses: "Слепое зрение 10 футов, Пассивное Восприятие 9",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [],
    actions: [
      { name: "Жало", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона плюс 3 (1к6) урона Ядом."] },
    ],
    information: [],
  }),
  beast({
    id: "seahorse-xmm", name: "Морской конёк", nameEn: "Seahorse",
    source: source("XMM", "Seahorse", 369), size: "Крошечный",
    armorClass: "12", hitPoints: "1", hitDice: "1к4 - 1", speed: "5 футов, плавание 20 футов",
    abilities: { str: 1, dex: 12, con: 8, int: 1, wis: 10, cha: 2 },
    skills: "Восприятие +2, Скрытность +5",
    senses: "Пассивное Восприятие 12",
    challenge: "0 (0 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Водное дыхание", paragraphs: ["Существо может дышать только под водой."] },
    ],
    actions: [
      { name: "Рывок в пузырях", paragraphs: ["Под водой морской конёк перемещается на расстояние до своей скорости плавания, не провоцируя Провоцированные атаки."] },
    ],
    information: [],
  }),
  beast({
    id: "seal-idrotf", name: "Тюлень", nameEn: "Seal",
    source: source("IDRotF", "Seal", 308), size: "Средний",
    armorClass: "11", hitPoints: "9", hitDice: "2к8", speed: "20 футов, плавание 40 футов",
    abilities: { str: 10, dex: 12, con: 11, int: 3, wis: 12, cha: 5 },
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 11",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Задержка дыхания", paragraphs: ["Существо может задерживать дыхание на 15 минут."] },
      { name: "Острый нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на обоняние."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 1 колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "sheep-skt", name: "Овца", nameEn: "Sheep",
    source: source("SKT", "Sheep", 142), size: "Маленький",
    armorClass: "10", hitPoints: "3", hitDice: "1к6", speed: "30 футов",
    abilities: { str: 12, dex: 10, con: 11, int: 2, wis: 10, cha: 5 },
    senses: "Пассивное Восприятие 10",
    challenge: "0 (0 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Устойчивость", paragraphs: ["Овца совершает с Преимуществом спасброски Силы и Ловкости против эффектов, которые могут сбить её с ног."] },
    ],
    actions: [],
    information: [],
  }),
  beast({
    id: "space-guppy-bam", name: "Космическая гуппи", nameEn: "Space Guppy",
    source: source("BAM", "Space Guppy", 55), size: "Маленький",
    armorClass: "13", hitPoints: "3", hitDice: "1к6", speed: "0 футов, полёт 30 футов",
    abilities: { str: 3, dex: 16, con: 10, int: 1, wis: 10, cha: 1 },
    senses: "Тёмное зрение 60 футов, Пассивное Восприятие 10",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Воздушная оболочка", paragraphs: ["Если у гуппи есть хотя бы 1 Хит, в вакууме она может создать вокруг себя воздушную оболочку. Она может неограниченно долго обеспечивать воздухом гуппи и ещё одно Крошечное существо в её пространстве."] },
      { name: "Облёт", paragraphs: ["Существо не провоцирует Провоцированные атаки, когда вылетает из зоны досягаемости врага."] },
    ],
    actions: [
      { name: "Удар хвостом", paragraphs: ["Рукопашная атака: +5 к попаданию, досягаемость 5 футов. Попадание: 1 дробящего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "space-mollymawk-bam", name: "Космический альбатрос", nameEn: "Space Mollymawk",
    source: source("BAM", "Space Mollymawk", 57), size: "Маленький",
    armorClass: "12", hitPoints: "3", hitDice: "1к6", speed: "10 футов, полёт 50 футов",
    abilities: { str: 6, dex: 14, con: 11, int: 3, wis: 12, cha: 3 },
    skills: "Восприятие +5",
    senses: "Пассивное Восприятие 15",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Облёт", paragraphs: ["Существо не провоцирует Провоцированные атаки, когда вылетает из зоны досягаемости врага."] },
      { name: "Задержка дыхания", paragraphs: ["Существо может задерживать дыхание на 15 минут."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +4 к попаданию, досягаемость 5 футов. Попадание: 4 (1к4 + 2) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "vulture-xmm", name: "Гриф", nameEn: "Vulture",
    source: source("XMM", "Vulture", 372), size: "Средний",
    armorClass: "10", hitPoints: "5", hitDice: "1к8 + 1", speed: "10 футов, полёт 50 футов",
    abilities: { str: 7, dex: 10, con: 13, int: 2, wis: 12, cha: 4 },
    skills: "Восприятие +3",
    senses: "Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Клюв", paragraphs: ["Рукопашная атака: +2 к попаданию, досягаемость 5 футов. Попадание: 2 (1к4) колющего урона."] },
    ],
    information: [],
  }),
  beast({
    id: "wild-dog-toa", name: "Дикая собака", nameEn: "Wild Dog",
    source: source("ToA", "Wild Dog", 96), size: "Маленький",
    armorClass: "12", hitPoints: "3", hitDice: "1к6", speed: "40 футов",
    abilities: { str: 8, dex: 15, con: 11, int: 3, wis: 12, cha: 6 },
    skills: "Восприятие +3",
    senses: "Пассивное Восприятие 13",
    challenge: "0 (10 опыта)", proficiencyBonus: "+2",
    traits: [
      { name: "Острые слух и нюх", paragraphs: ["Существо совершает с Преимуществом проверки Мудрости (Восприятие), полагающиеся на слух или обоняние."] },
      { name: "Тактика стаи", paragraphs: ["Существо совершает бросок атаки с Преимуществом, если хотя бы один его союзник находится в пределах 5 футов от цели и не имеет состояния Недееспособный."] },
    ],
    actions: [
      { name: "Укус", paragraphs: ["Рукопашная атака: +1 к попаданию, досягаемость 5 футов. Попадание: 1 (1к4 - 1) колющего урона."] },
    ],
    information: [],
  }),
];
