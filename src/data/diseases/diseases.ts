// Imported rows are preserved; reviewed 2024 conversions are applied separately below.
import type { DiseaseEntry } from '../../types/diseases/disease';
import { applyReviewedDiseaseConversions } from './diseaseConversions.ts';

const importedDiseaseEntries: DiseaseEntry[] = [
  {
    "id": "disease-001",
    "index": 1,
    "name": "Cackle Fever 2024",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Испорченное зелье, гуманоид (13); гномы иммунны",
    "incubation": "1d4 дня",
    "effects": "1 Ист; при немагическом уроне — спасбросок 13, провал: 1d10 психического и **Недееспособен** от смеха до конца след. хода. **Аура 10 фт:** гуманоид, начинающий ход в ней, — спасбросок 10 или заражён",
    "progression": "Спасбросок в конце ПО",
    "treatment": "3 успеха подряд; после — иммунитет 1 год",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хохочущая лихорадка",
    "aliases": [
      "Cackle Fever"
    ],
    "family": "cackle fever",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища",
      "Аура"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд",
      "После отдыха"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "prepared",
    "questions": [],
    "mechanics": {
      "mode": "successes",
      "trigger": "rest",
      "intervalMinutes": null,
      "dc": 13,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-5e-2024",
          "status": "bibliography",
          "scope": "name",
          "locator": "Magical Contagions / Cackle Fever",
          "evidenceUrl": "https://studylib.net/doc/28282853/802267572-2024-dungeon-master-s-guide-scanned-cleaned-up",
          "note": "Совпадение в оцифровке англоязычной книги; страница не установлена. В локальном разделе curses примеры отсутствуют, поэтому он не используется как доказательство этой записи."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-002",
    "index": 2,
    "name": "Aboleth Mucous",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт со слизью (14)",
    "incubation": "1d4 ч",
    "effects": "Кожа слизистая: дышит **только под водой**; вне воды — 1d6 некротического в начале каждого часа. Получает сопротивление урону от холода",
    "progression": "Ежечасный спасбросок",
    "treatment": "*Малое восстановление*; финал — утопление на суше",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слизь аболета",
    "aliases": [],
    "family": "aboleth mucous",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Ежечасно"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "monster-manual-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Aboleth",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monsters",
          "note": "Кандидат по существу и способности из базового набора 2014. Точная книжная привязка требует сверки; название болезни может быть редакторским."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-003",
    "index": 3,
    "name": "Arcane Blight",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "12 ч в некрополе Йтрин (15)",
    "incubation": "12 ч",
    "effects": "Провал 3 спасбросков → превращение в **нотика** под контролем Мастера; до этого — 1–2 Ист",
    "progression": "Спасбросок после каждого ПО",
    "treatment": "*Великое восстановление* до превращения; после — *Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Магическая порча",
    "aliases": [],
    "family": "arcane blight",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Превращение"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Желание"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "icewind-dale-rime-of-the-frostmaiden-5e-2014",
          "status": "bibliography",
          "scope": "name",
          "locator": "233",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Arcane_blight",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-004",
    "index": 4,
    "name": "Blinding Sickness (Contagion)",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; помеха проверкам/спасброскам Мудрости; **Ослеплён**",
    "progression": "2 успеха подряд в конце ПО",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепящая болезнь",
    "aliases": [
      "Blinding Sickness"
    ],
    "family": "blinding sickness",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд",
      "После отдыха"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "player-s-handbook-5e-2014",
          "status": "confirmed",
          "scope": "spell",
          "locator": "заклинание Contagion / «Заражение»",
          "evidenceUrl": "/books/phb-2014-ru/spells-226/",
          "note": "Формы заклинания версии 2014. Не переносить эту библиографическую привязку на заклинание 2024 автоматически."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-005",
    "index": 5,
    "name": "Blue Mist Fever",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Вдыхание синего тумана (13)",
    "incubation": "1d6 ч",
    "effects": "Галлюцинации: Отрав + помеха Мудрости/Интеллекта; в бою — как под *Замешательством* (атакует случайную цель)",
    "progression": "Спасбросок в конце ПО",
    "treatment": "2 успеха подряд",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка синего тумана",
    "aliases": [],
    "family": "blue mist fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд",
      "После отдыха"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "tomb-of-annihilation-5e-2014",
          "status": "confirmed",
          "scope": "name",
          "locator": "40; эррата 2021",
          "evidenceUrl": "https://media.wizards.com/2021/dnd/downloads/ToA-Errata.pdf",
          "note": "Официальная эррата заменяет Mad Monkey Fever на Blue Mist Fever и прямо указывает Diseases, с. 40."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-006",
    "index": 6,
    "name": "Bluerot",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт с водой/нежитью (12)",
    "incubation": "1d4 ч",
    "effects": "Отрав; максимум хитов −1d6 за каждый провал ежедневного спасброска; при вскрытии нарыва — 1d6 некротического. **Дышит под водой**",
    "progression": "Ежедневный спасбросок",
    "treatment": "2 успеха подряд; нарывы оставляют шрамы",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Синяя гниль",
    "aliases": [],
    "family": "bluerot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд",
      "Ежедневно"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "prepared",
    "questions": [],
    "mechanics": {
      "mode": "successes",
      "trigger": "interval",
      "intervalMinutes": 1440,
      "dc": 12,
      "target": 2,
      "failureHpDice": "1d6",
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ghosts-of-saltmarsh-5e-2014",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://dnd-wiki.org/wiki/Bluerot_%285e%29",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-007",
    "index": 7,
    "name": "Cackle Fever 2014",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1d4 ч",
    "effects": "1 Ист; при стрессе (урон, бой, страх) — спасбросок 13, провал: 1d10 психического и **Недееспособен** 1 мин",
    "progression": "Спасбросок в конце ПО",
    "treatment": "2 успеха подряд; Сл снижается на 1 за ПО",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хохочущая лихорадка",
    "aliases": [
      "Cackle Fever"
    ],
    "family": "cackle fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд",
      "После отдыха"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-5e-2014",
          "status": "confirmed",
          "scope": "name",
          "locator": "с. 258 русской версии сайта",
          "evidenceUrl": "/books/dmg-2014-ru/section-258/",
          "note": "Названия и описания прочитаны в русской библиотеке проекта; пагинация русского файла отличается от английского оригинала."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-008",
    "index": 8,
    "name": "Death Dog Malady",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Укус (12)",
    "incubation": "24 ч",
    "effects": "Отрав; каждые 24 ч спасбросок, провал: максимум хитов −1d10. При 0 — смерть",
    "progression": "Ежедневный спасбросок",
    "treatment": "2 успеха подряд",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болезнь пса смерти",
    "aliases": [],
    "family": "death dog malady",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд",
      "Ежедневно"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "prepared",
    "questions": [],
    "mechanics": {
      "mode": "successes",
      "trigger": "interval",
      "intervalMinutes": 1440,
      "dc": 12,
      "target": 2,
      "failureHpDice": "1d10",
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "monster-manual-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Death Dog",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monsters",
          "note": "Кандидат по существу и способности из базового набора 2014. Точная книжная привязка требует сверки; название болезни может быть редакторским."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-009",
    "index": 9,
    "name": "Diseased Giant Rat",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Укус (10)",
    "incubation": "24 ч",
    "effects": "Отрав; до излечения хиты восстанавливаются **только магией**; максимум хитов −1d6 каждые 24 ч. При 0 — смерть",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Малое восстановление* или 3 успеха подряд",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болезнь гигантской крысы",
    "aliases": [],
    "family": "diseased giant rat",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд",
      "Ежедневно"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 10,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "monster-manual-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Giant Rat",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monsters",
          "note": "Кандидат по существу и способности из базового набора 2014. Точная книжная привязка требует сверки; название болезни может быть редакторским."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-010",
    "index": 10,
    "name": "Filth Fever (Contagion)",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; помеха проверкам/спасброскам Силы и атакам на Силу",
    "progression": "2 успеха подряд в конце ПО",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка",
    "aliases": [
      "Filth Fever"
    ],
    "family": "filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд",
      "После отдыха"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "player-s-handbook-5e-2014",
          "status": "confirmed",
          "scope": "spell",
          "locator": "заклинание Contagion / «Заражение»",
          "evidenceUrl": "/books/phb-2014-ru/spells-226/",
          "note": "Формы заклинания версии 2014. Не переносить эту библиографическую привязку на заклинание 2024 автоматически."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-011",
    "index": 11,
    "name": "Flesh Rot",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **уязвимость ко всем видам урона**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение плоти",
    "aliases": [],
    "family": "flesh rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "player-s-handbook-5e-2014",
          "status": "confirmed",
          "scope": "spell",
          "locator": "заклинание Contagion / «Заражение»",
          "evidenceUrl": "/books/phb-2014-ru/spells-226/",
          "note": "Формы заклинания версии 2014. Не переносить эту библиографическую привязку на заклинание 2024 автоматически."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-012",
    "index": 12,
    "name": "Frigid Woe",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Вдыхание спор (11)",
    "incubation": "1–4 дня",
    "effects": "Скорость −5 фт каждые 10 дней при провале ежедневного спасброска. **При 0 — смерть и ледяная статуя**",
    "progression": "Ежедневный спасбросок",
    "treatment": "Только особый антидот (сюжет)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Ледяная скорбь",
    "aliases": [],
    "family": "frigid woe",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Особое средство"
    ],
    "pace": "Дни",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните связь ежедневного спасброска со снижением скорости каждые 10 дней."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "explorer-s-guide-to-wildemount-5e-2014",
          "status": "confirmed",
          "scope": "name",
          "locator": "глава 3, Eiselcross / Frozen Sick",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/wa/frozen-sick",
          "note": "Официальный текст приключения прямо отсылает к frigid woe в Explorer’s Guide to Wildemount."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-013",
    "index": 13,
    "name": "Mindfire (Contagion)",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Вдыхание (13)",
    "incubation": "1 день",
    "effects": "Отрав; помеха Интеллекту; в бою — как под *Замешательством*",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Огонь разума",
    "aliases": [
      "Mindfire"
    ],
    "family": "mindfire",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "player-s-handbook-5e-2014",
          "status": "confirmed",
          "scope": "spell",
          "locator": "заклинание Contagion / «Заражение»",
          "evidenceUrl": "/books/phb-2014-ru/spells-226/",
          "note": "Формы заклинания версии 2014. Не переносить эту библиографическую привязку на заклинание 2024 автоматически."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-014",
    "index": 14,
    "name": "Mummy Rot (5e)",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; максимум хитов −3d6 каждые 24 ч; обычное лечение не восстанавливает максимум",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мумиёвая гниль",
    "aliases": [
      "Mummy Rot"
    ],
    "family": "mummy rot",
    "kind": "curse",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "monster-manual-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Mummy",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monsters",
          "note": "Кандидат по существу и способности из базового набора 2014. Точная книжная привязка требует сверки; название болезни может быть редакторским."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-015",
    "index": 15,
    "name": "Otyugh Filth Fever",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Укус (15)",
    "incubation": "24 ч",
    "effects": "Отрав до излечения; каждые 24 ч спасбросок: провал — максимум хитов −1d10, успех — болезнь проходит. При 0 — смерть",
    "progression": "Ежедневный спасбросок",
    "treatment": "2 успеха подряд",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка отьюга",
    "aliases": [],
    "family": "otyugh filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд",
      "Ежедневно"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "monster-manual-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Otyugh",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monsters",
          "note": "Кандидат по существу и способности из базового набора 2014. Точная книжная привязка требует сверки; название болезни может быть редакторским."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-016",
    "index": 16,
    "name": "Rot Grub Infestation",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (12)",
    "incubation": "Мгновенно",
    "effects": "**Паразит:** 1d6 некротического в начале каждого хода, пока личинки не удалены (действие + Медицина 12) или не сожжены огнём/эффектом",
    "progression": "—",
    "treatment": "Удаление или огонь",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Заражение гниющими личинками",
    "aliases": [],
    "family": "rot grub infestation",
    "kind": "parasite",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Урон"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое средство"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "volo-s-guide-to-monsters-5e-2014",
          "status": "bibliography",
          "scope": "creature",
          "locator": "208",
          "evidenceUrl": "https://dungeonsdragons.fandom.com/wiki/List_of_Dungeons_%26_Dragons_5th_edition_monsters",
          "note": "Источник указан для Swarm of Rot Grubs; это не подтверждает авторскую механику заражения."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-017",
    "index": 17,
    "name": "Seizure",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; помеха Ловкости, спасброскам Ловкости и атакам на Ловкость; при провале на 5+ — **Ошеломлён** до конца след. хода",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Судороги",
    "aliases": [],
    "family": "seizure",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "player-s-handbook-5e-2014",
          "status": "confirmed",
          "scope": "spell",
          "locator": "заклинание Contagion / «Заражение»",
          "evidenceUrl": "/books/phb-2014-ru/spells-226/",
          "note": "Формы заклинания версии 2014. Не переносить эту библиографическую привязку на заклинание 2024 автоматически."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-018",
    "index": 18,
    "name": "Sewer Plague",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт с нечистотами (11)",
    "incubation": "1d4 дня",
    "effects": "1 Ист; за Кости Хитов — только **половина** хитов; **не восстанавливает хиты и не снижает Ист после ПО**",
    "progression": "Спасбросок в конце ПО",
    "treatment": "Успех снижает Ист на 1; при 0 — выздоровление",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Канализационная чума",
    "aliases": [],
    "family": "sewer plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-5e-2014",
          "status": "confirmed",
          "scope": "name",
          "locator": "с. 258 русской версии сайта",
          "evidenceUrl": "/books/dmg-2014-ru/section-258/",
          "note": "Названия и описания прочитаны в русской библиотеке проекта; пагинация русского файла отличается от английского оригинала."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-019",
    "index": 19,
    "name": "Shivering Sickness",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Укус насекомого (11)",
    "incubation": "2d6 ч",
    "effects": "Отрав + 1 Ист (озноб/лихорадка); обычно не смертельна",
    "progression": "Спасбросок в конце ПО",
    "treatment": "2 успеха подряд",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дрожащая болезнь",
    "aliases": [],
    "family": "shivering sickness",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд",
      "После отдыха"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "prepared",
    "questions": [],
    "mechanics": {
      "mode": "successes",
      "trigger": "rest",
      "intervalMinutes": null,
      "dc": 11,
      "target": 2,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "tomb-of-annihilation-5e-2014",
          "status": "candidate",
          "scope": "name",
          "locator": "40",
          "evidenceUrl": "https://www.reddit.com/r/dndnext/comments/hn5hag/list_of_5e_diseases/",
          "note": "Требуется сверка печатной страницы; список использован только как указатель к названиям."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-020",
    "index": 20,
    "name": "Sight Rot",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Питьё воды (15)",
    "incubation": "1 день",
    "effects": "Штраф −1 к атакам и зрительным проверкам; ухудшается на 1 после каждого ПО; **при −5 — Ослеплён**",
    "progression": "После каждого ПО",
    "treatment": "Мазь из eyebright (3 дозы) или *Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение зрения",
    "aliases": [],
    "family": "sight rot",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "prepared",
    "questions": [],
    "mechanics": {
      "mode": "scale",
      "trigger": "rest",
      "intervalMinutes": null,
      "dc": null,
      "target": 5,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-5e-2014",
          "status": "confirmed",
          "scope": "name",
          "locator": "с. 258 русской версии сайта",
          "evidenceUrl": "/books/dmg-2014-ru/section-258/",
          "note": "Названия и описания прочитаны в русской библиотеке проекта; пагинация русского файла отличается от английского оригинала."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-021",
    "index": 21,
    "name": "Slaad Egg",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Имплантация (14)",
    "incubation": "3 мес.",
    "effects": "**Паразит:** через 3 мес. (или по сюжету) — появление слаада, смерть носителя",
    "progression": "—",
    "treatment": "Только *Великое восстановление*/*Желание* до появления",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Яйцо слаада",
    "aliases": [],
    "family": "slaad egg",
    "kind": "parasite",
    "transmissionTags": [
      "Имплантация"
    ],
    "impactTags": [
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Желание"
    ],
    "pace": "Недели и дольше",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "prepared",
    "questions": [
      "Введите точный срок в игровых днях: календарный месяц не приравнивается автоматически к 30 дням."
    ],
    "mechanics": {
      "mode": "timer",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "monster-manual-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Red Slaad",
          "evidenceUrl": "https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monsters",
          "note": "Кандидат по существу и способности из базового набора 2014. Точная книжная привязка требует сверки; название болезни может быть редакторским."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-022",
    "index": 22,
    "name": "Slimy Doom (Contagion)",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; помеха Телосложению; **при получении урона — Ошеломлён** до конца след. хода",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слизистая погибель",
    "aliases": [
      "Slimy Doom"
    ],
    "family": "slimy doom",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "player-s-handbook-5e-2014",
          "status": "confirmed",
          "scope": "spell",
          "locator": "заклинание Contagion / «Заражение»",
          "evidenceUrl": "/books/phb-2014-ru/spells-226/",
          "note": "Формы заклинания версии 2014. Не переносить эту библиографическую привязку на заклинание 2024 автоматически."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-023",
    "index": 23,
    "name": "Throat Leeches",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Проглатывание (12)",
    "incubation": "1d6 ч",
    "effects": "**Паразит в горле:** Отрав; 1 Ист; не может говорить (только шёпот); помеха проверкам Харизмы",
    "progression": "Спасбросок в конце ПО",
    "treatment": "Медицина 12 (удаление) или *Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Горловые пиявки",
    "aliases": [],
    "family": "throat leeches",
    "kind": "parasite",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "tomb-of-annihilation-5e-2014",
          "status": "candidate",
          "scope": "name",
          "locator": "40",
          "evidenceUrl": "https://www.reddit.com/r/dndnext/comments/hn5hag/list_of_5e_diseases/",
          "note": "Требуется сверка печатной страницы; список использован только как указатель к названиям."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-024",
    "index": 24,
    "name": "Zuggtmoy Spores",
    "sourceGroup": "D&D 5e / 2024 / Contagion / монстры (1–24)",
    "infection": "Вдыхание спор (15)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; при провале 2-го спасброска — **Очарован** (подчинение Зуггтмой)",
    "progression": "Спасбросок в конце ПО",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Споры Зуггтмой",
    "aliases": [],
    "family": "zuggtmoy spores",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "out-of-the-abyss-5e-2014",
          "status": "candidate",
          "scope": "creature",
          "locator": "Zuggtmoy",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Zuggtmoy",
          "note": "Кандидат по имени существа и спорам; точная способность не сверена."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-025",
    "index": 25,
    "name": "Abyssal Plague",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; 1d6 некротического в конце каждого часа; нарыв/нарост (помеха Скрытности)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума Бездны",
    "aliases": [],
    "family": "abyssal plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-threats-to-the-nentir-vale-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "14",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease59-abyssal-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "madness-at-gardmore-abbey-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-27",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease59-abyssal-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "halls-of-undermountain-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "96",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease59-abyssal-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-026",
    "index": 26,
    "name": "Blinding Sickness 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "**Отнимает 1 Кость Хитов** (нельзя тратить до излечения); при провале 3-го спасброска — **Ослеплён**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепящая болезнь",
    "aliases": [
      "Blinding Sickness"
    ],
    "family": "blinding sickness",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "49",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease13-blinding-sickness.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-027",
    "index": 27,
    "name": "Blistering Corruption",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; помеха спасброскам Силы/Телосложения; кожа покрыта волдырями (помеха Харизме)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пузырящаяся порча",
    "aliases": [],
    "family": "blistering corruption",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-threats-to-the-nentir-vale-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "83",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease62-blistering-corruption.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-028",
    "index": 28,
    "name": "Brain Fluke",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Проглатывание (16)",
    "incubation": "1 день",
    "effects": "**Паразит в мозге:** уязвимость 5 ко всем видам урона; 1 Ист; помеха Интеллекту",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* (убивает паразита)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мозговая двуустка",
    "aliases": [],
    "family": "brain fluke",
    "kind": "parasite",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "forgotten-realms-campaign-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "103",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease14-brain-fluke.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-029",
    "index": 29,
    "name": "Brood Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **2 Ист**; при провале 4-го спасброска — **Без сознания**",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка выводка",
    "aliases": [],
    "family": "brood fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните, считается четвёртая проверка или четвёртый накопленный провал."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "elder-evils-4e",
          "status": "candidate",
          "scope": "name",
          "locator": "3",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease15-brood-fever.html",
          "note": "В указателе 4e назван Elder Evils, с. 3. Вероятно электронная конверсия 4e; не отождествлять с одноимённой печатной книгой 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-030",
    "index": 30,
    "name": "Cackle Fever 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **нет очков действий** (или 1 Ист); помеха инициативе",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хохочущая лихорадка",
    "aliases": [
      "Cackle Fever"
    ],
    "family": "cackle fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "49",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease16-cackle-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-031",
    "index": 31,
    "name": "Cemetery Rot",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт с нежитью (15)",
    "incubation": "1 день",
    "effects": "Отрав; **не восстанавливает хиты от способностей с ключевым словом «лечение»**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кладбищенская гниль",
    "aliases": [],
    "family": "cemetery rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "open-grave-secrets-of-the-undead-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "186",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease17-cemetery-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-032",
    "index": 32,
    "name": "Cerebral Parasites",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "**Паразит:** после короткого отдыха теряет восстановленную ячейку заклинания (или применение способности); помеха Интеллекту",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мозговые паразиты",
    "aliases": [],
    "family": "cerebral parasites",
    "kind": "parasite",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-192",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease65-cerebral-parasites.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-033",
    "index": 33,
    "name": "Chaos Phage / Slaad Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; при провале 2-го спасброска — **имплантация яйца слаада** (см. №21)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до имплантации",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Фаг хаоса / лихорадка слаадов",
    "aliases": [],
    "family": "chaos phage / slaad fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [
      "disease-021"
    ],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-3-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "179",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease18-chaos-phage.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "the-plane-below-secrets-of-the-elemental-chaos-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "142",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease18-chaos-phage.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-162",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease18-chaos-phage.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-179",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease18-chaos-phage.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-034",
    "index": 34,
    "name": "Charnel Fields Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка полей смерти",
    "aliases": [],
    "family": "charnel fields filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "neverwinter-campaign-setting-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "220",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease64-charnel-fields-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-035",
    "index": 35,
    "name": "Corporeal Instability",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Магическая порча (15)",
    "incubation": "1d4 ч",
    "effects": "Тело течёт: Отрав; **сопротивление 5 дробящему**; скорость −10 фт; не может использовать оружие/щит",
    "progression": "Спасбросок в конце ПО",
    "treatment": "*Высшее восстановление*; 3 провала — становится слизью",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Телесная нестабильность",
    "aliases": [],
    "family": "corporeal instability",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-48",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease79-corporeal-instability.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-036",
    "index": 36,
    "name": "Creeping Madness",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; помеха Интеллекту/Мудрости; при 3-й стадии — **эффект spellscar** (дикая магия)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Подступающее безумие",
    "aliases": [],
    "family": "creeping madness",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "neverwinter-campaign-setting-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "160",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease63-creeping-madness.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-037",
    "index": 37,
    "name": "Deathsong",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Звук/песнопение (14)",
    "incubation": "1 день",
    "effects": "Отрав; помеха всем проверкам навыков и способностей; не может поддерживать концентрацию",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Песнь смерти",
    "aliases": [],
    "family": "deathsong",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-33",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease73-deathsong.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-038",
    "index": 38,
    "name": "Demon Fever 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха броскам атаки**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Демоническая лихорадка",
    "aliases": [
      "Demon Fever"
    ],
    "family": "demon fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-33",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease74-demon-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-039",
    "index": 39,
    "name": "Demon Pox",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; разноцветная сыпь (помеха Харизме); при крите по носителю — дополнительный 1d6 некротического",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Демоническая оспа",
    "aliases": [],
    "family": "demon pox",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-plane-below-secrets-of-the-elemental-chaos-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "16",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease60-demon-pox.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-040",
    "index": 40,
    "name": "Dire Rat Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (11)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка лютой крысы",
    "aliases": [],
    "family": "dire rat filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "298",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease19-dire-rat-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-182",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease19-dire-rat-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-041",
    "index": 41,
    "name": "Dusanu Rot",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; помеха Телосложению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниль дузану",
    "aliases": [],
    "family": "dusanu rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Кости Хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-195",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease81-dusanu-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-042",
    "index": 42,
    "name": "Echo Madness",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Психическое (14)",
    "incubation": "1 день",
    "effects": "Отрав; **−2 к спасброскам Мудрости** и проверкам навыков (помеха)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Безумие эха",
    "aliases": [],
    "family": "echo madness",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "underdark-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "46",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease20-echo-madness.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-043",
    "index": 43,
    "name": "Faceless Hate",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **вынужден совершать провоцированные атаки** по доступным целям; 1 Ист",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Безликая ненависть",
    "aliases": [],
    "family": "faceless hate",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-33",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease75-faceless-hate.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-044",
    "index": 44,
    "name": "Feral Wererat Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист; помеха Харизме",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка одичавшей крысы-оборотня",
    "aliases": [],
    "family": "feral wererat filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-185",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease21-feral-wererat-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-045",
    "index": 45,
    "name": "Festering Doom",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист, не снимаемый до излечения**; при действии/получении урона — 1d6 некротического",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гнойная погибель",
    "aliases": [],
    "family": "festering doom",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-161",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease22-festering-doom.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-046",
    "index": 46,
    "name": "Filth Fever 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; при 2-й стадии — −2 к спасброскам",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка",
    "aliases": [
      "Filth Fever"
    ],
    "family": "filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-156",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease23-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-158",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease23-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-181",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease23-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-047",
    "index": 47,
    "name": "Filth Plague",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист; помеха Телосложению",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая чума",
    "aliases": [],
    "family": "filth plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "eberron-campaign-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "121",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease24-filth-plague.html",
          "note": "В зеркале сокращённое название ошибочно дано как Eberron Campaign Setting. Независимый указатель One Inch Square указывает Eberron Campaign Guide с теми же страницами."
        },
        {
          "bookId": "dungeon-magazine-4e-177",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease24-filth-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-048",
    "index": 48,
    "name": "Flesh Warp",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Магическая порча (20)",
    "incubation": "1 день",
    "effects": "Тело принимает демоническую форму (по решению Мастера): Отрав; **2 Ист**; преимущество Запугиванию, помеха Харизме",
    "progression": "3 успеха подряд",
    "treatment": "Только *Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Искажение плоти",
    "aliases": [],
    "family": "flesh warp",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Дни",
    "infectionDc": 20,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "demonomicon-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "146",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease85-flesh-warp.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-049",
    "index": 49,
    "name": "Foul Rotting",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам Телосложения**; 1 Кость Хитов недоступна",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Зловонное гниение",
    "aliases": [],
    "family": "foul rotting",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Кости Хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "mordenkainen-s-magnificent-emporium-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "114",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease70-foul-rotting.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-050",
    "index": 50,
    "name": "Greater Abyssal Plague",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **2d6 некротического в час**; 2 Ист; нарывы (помеха Скрытности)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Великая чума Бездны",
    "aliases": [],
    "family": "greater abyssal plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-192",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease66-greater-abyssal-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-051",
    "index": 51,
    "name": "Greater Moon Frenzy",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус ликантропа (16)",
    "incubation": "1 день",
    "effects": "Отрав; помеха спасброскам Мудрости; **при «окровавлен» — дополнительная помеха атакам**",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Сильное лунное бешенство",
    "aliases": [],
    "family": "greater moon frenzy",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-2-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "160",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease25-greater-moon-frenzy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-197",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease25-greater-moon-frenzy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-052",
    "index": 52,
    "name": "Greater Otyugh Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (15)",
    "incubation": "1 день",
    "effects": "Отрав; **2 Кости Хитов недоступны**; 2 Ист",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Тяжёлая грязевая лихорадка отьюга",
    "aliases": [],
    "family": "greater otyugh filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "233",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease26-greater-otyugh-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-053",
    "index": 53,
    "name": "Greater Werewolf Moon Frenzy",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; помеха спасброскам Мудрости; при «окровавлен» — **вынужден атаковать ближайшего**",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Сильное лунное бешенство вервольфа",
    "aliases": [],
    "family": "greater werewolf moon frenzy",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-185",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease27-greater-werewolf-moon-frenzy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-054",
    "index": 54,
    "name": "Hellfever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **2 Ист**; 1d6 огненного урона в час; кожа покрывается адскими язвами",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Адская лихорадка",
    "aliases": [],
    "family": "hellfever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "50",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease28-hellfever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-055",
    "index": 55,
    "name": "Lesser Abyssal Plague",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (11)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; нарыв (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Малая чума Бездны",
    "aliases": [],
    "family": "lesser abyssal plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-214",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease94-lesser-abyssal-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-056",
    "index": 56,
    "name": "Lesser Otyugh Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лёгкая грязевая лихорадка отьюга",
    "aliases": [],
    "family": "lesser otyugh filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "231",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease29-lesser-otyugh-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-183",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease29-lesser-otyugh-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "the-shadowfell-gloomwrought-and-beyond-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "E8",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease29-lesser-otyugh-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-057",
    "index": 57,
    "name": "Lockjaw 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам Ловкости**; скорость −10 фт; не может говорить",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Тризм",
    "aliases": [
      "Lockjaw"
    ],
    "family": "lockjaw",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-178",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease30-lockjaw.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-058",
    "index": 58,
    "name": "Meenlock Corruption",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Психическое (14)",
    "incubation": "1 день",
    "effects": "Отрав; **−4 к спасброскам Мудрости** (помеха); 1 Ист; паранойя (не может получать помощь от союзников)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Порча минлока",
    "aliases": [],
    "family": "meenlock corruption",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-3-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "133",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease31-meenlock-corruption.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-190",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease31-meenlock-corruption.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-059",
    "index": 59,
    "name": "Melting Fury",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **уязвимость 5 ко всему урону**; 1 Ист; при ярости — 1d6 кислотного себе",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Плавящая ярость",
    "aliases": [],
    "family": "melting fury",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-34",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease76-melting-fury.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-060",
    "index": 60,
    "name": "Mindfire 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Вдыхание (16)",
    "incubation": "1 день",
    "effects": "Отрав; **уязвимость 10 к психическому урону**; 1 Ист; помеха Интеллекту",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Огонь разума",
    "aliases": [
      "Mindfire"
    ],
    "family": "mindfire",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "50",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease33-mindfire.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-061",
    "index": 61,
    "name": "Mistwatch Blight",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Проницательности и Восприятию**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Порча Мистуотча",
    "aliases": [],
    "family": "mistwatch blight",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-186",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease58-mistwatch-blight.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-062",
    "index": 62,
    "name": "Moon Frenzy 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **−2 к спасброскам Мудрости**; при «окровавлен» — помеха атакам",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лунное бешенство",
    "aliases": [
      "Moon Frenzy"
    ],
    "family": "moon frenzy",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-156",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease34-moon-frenzy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-063",
    "index": 63,
    "name": "Moon Rage",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха броскам атаки**; обильный рост волос (помеха Харизме); при полнолунии — 1d6 психического",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лунная ярость",
    "aliases": [],
    "family": "moon rage",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-2-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "159",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease35-moon-rage.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-064",
    "index": 64,
    "name": "Moontusk Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (12)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам при «окровавлен»**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка лунного клыка",
    "aliases": [],
    "family": "moontusk fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-2-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "158",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease36-moontusk-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-181",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease36-moontusk-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-065",
    "index": 65,
    "name": "Mournland Affliction",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Магическая порча (14)",
    "incubation": "1 день",
    "effects": "Отрав; **значение лечения от Костей Хитов вдвое меньше**; 1 Ист",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Недуг Земли скорби",
    "aliases": [],
    "family": "mournland affliction",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "eberron-campaign-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "93",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease37-mournland-affliction.html",
          "note": "В зеркале сокращённое название ошибочно дано как Eberron Campaign Setting. Независимый указатель One Inch Square указывает Eberron Campaign Guide с теми же страницами."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-066",
    "index": 66,
    "name": "Mummy Rot 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; **получаемое лечение уменьшено вдвое**; 1 Ист",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мумиёвая гниль",
    "aliases": [
      "Mummy Rot"
    ],
    "family": "mummy rot",
    "kind": "curse",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "draconomicon-metallic-dragons-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "142",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease38-mummy-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "49",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease38-mummy-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "open-grave-secrets-of-the-undead-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "95",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease38-mummy-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-067",
    "index": 67,
    "name": "Psychic Parasites",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Проницательности/Восприятию**; 1 Ист; слышит шёпот (помеха концентрации)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Психические паразиты",
    "aliases": [],
    "family": "psychic parasites",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-34",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease77-psychic-parasites.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-068",
    "index": 68,
    "name": "Rot Grub 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (12)",
    "incubation": "Мгновенно",
    "effects": "**Паразит:** Отрав; 1 Ист; уязвимость 5 к урону; 1d6 некротического в начале хода",
    "progression": "—",
    "treatment": "Удаление (Медицина 12) или огонь",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниющая личинка",
    "aliases": [
      "Rot Grub"
    ],
    "family": "rot grub",
    "kind": "parasite",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое средство"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-3-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "167",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease41-rot-grub-infestation.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-39",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease41-rot-grub-infestation.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-069",
    "index": 69,
    "name": "Russet Mold Contagion",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; видимые красно-коричневые пятна (помеха Скрытности); 1 Ист; при смерти — **облако спор** (10 фт, Сл 13)",
    "progression": "2 успеха подряд",
    "treatment": "Огонь/*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Заражение ржавой плесенью",
    "aliases": [],
    "family": "russet mold contagion",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-201",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease91-russet-mold-contagion.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-070",
    "index": 70,
    "name": "Rusty Paralysis",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **скорость −10 фт**; при провале 2-го спасброска — **Обездвижен**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Ржавый паралич",
    "aliases": [],
    "family": "rusty paralysis",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dragon-magazine-4e-376",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease42-rusty-paralysis.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-071",
    "index": 71,
    "name": "Scarlet Plague",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха броскам атаки и проверкам навыков**; 1 Ист",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Алая чума",
    "aliases": [],
    "family": "scarlet plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-book-of-vile-darkness-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "2-34",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease78-scarlet-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-072",
    "index": 72,
    "name": "Screaming Scalepox",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; боль (помеха концентрации); при крите — 1d6 психического",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кричащая чешуйчатая оспа",
    "aliases": [],
    "family": "screaming scalepox",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Кости Хитов",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "demonomicon-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "69",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease82-screaming-scalepox.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-073",
    "index": 73,
    "name": "Sewer Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист; помеха Телосложению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Канализационная лихорадка",
    "aliases": [],
    "family": "sewer fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-2-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "206",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease43-sewer-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-074",
    "index": 74,
    "name": "Shakes 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **скорость −10 фт**; **Замедлен**; помеха Ловкости",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясучка",
    "aliases": [
      "Shakes"
    ],
    "family": "shakes",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "50",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease44-shakes.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-075",
    "index": 75,
    "name": "Silvery Sleep",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (19)",
    "incubation": "1 день",
    "effects": "Отрав; **скорость −10 фт**; **2 Ист**; при 3-й стадии — **Без сознания**",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Серебристый сон",
    "aliases": [],
    "family": "silvery sleep",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 19,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "open-grave-secrets-of-the-undead-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "123",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease90-silvery-sleep.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-076",
    "index": 76,
    "name": "Skinrot",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (10)",
    "incubation": "1 день",
    "effects": "Отрав; **−2 к броскам атаки** (помеха); при «окровавлен» — дополнительная помеха",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение кожи",
    "aliases": [],
    "family": "skinrot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 10,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "open-grave-secrets-of-the-undead-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "180",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease45-skinrot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-077",
    "index": 77,
    "name": "Slavering Canker",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (12)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха броскам атаки и урона**; слюнотечение (помеха Харизме)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слюнявая язва",
    "aliases": [],
    "family": "slavering canker",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-2-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "126",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease46-slavering-canker.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-078",
    "index": 78,
    "name": "Slight Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (10)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лёгкая грязевая лихорадка",
    "aliases": [],
    "family": "slight filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 10,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-211",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease92-slight-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-079",
    "index": 79,
    "name": "Slime Lord's Rot",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 кислотного в час**; 1 Ист; тело покрывается слизью (помеха Скрытности)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниль владыки слизи",
    "aliases": [],
    "family": "slime lord's rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "demonomicon-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "149",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease86-slime-lord-s-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-080",
    "index": 80,
    "name": "Slimy Doom 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического при получении урона**; 1 Ист; внутреннее кровотечение",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слизистая погибель",
    "aliases": [
      "Slimy Doom"
    ],
    "family": "slimy doom",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "50",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease47-slimy-doom.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-081",
    "index": 81,
    "name": "Soul Rot",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; **помеха спасброскам Харизмы**; при смерти — душа не уходит (нельзя воскресить без *Желания*)",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение души",
    "aliases": [],
    "family": "soul rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "manual-of-the-planes-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "52",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease48-soul-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-082",
    "index": 82,
    "name": "Spider Queen's Curse",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Проклятие Ллос (15)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; 1 Ист; при провале 3-го спасброска — пауки выползают (1d6 урона в ход, пока не снято)",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проклятие Паучьей королевы",
    "aliases": [],
    "family": "spider queen's curse",
    "kind": "curse",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-threats-to-the-nentir-vale-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "69",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease61-spider-queen-s-curse.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-083",
    "index": 83,
    "name": "Sun Sickness",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Солнце (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; под прямым солнцем — дополнительный 1d6 огненного в час; ночью Ист снижается",
    "progression": "Спасбросок на рассвете",
    "treatment": "*Малое восстановление*; финал — иссушение",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Солнечная болезнь",
    "aliases": [],
    "family": "sun sickness",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dark-sun-campaign-setting-4e",
          "status": "confirmed",
          "scope": "name",
          "locator": "199",
          "evidenceUrl": "https://anyflip.com/cmjgl/pgyp/basic/151-200",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-084",
    "index": 84,
    "name": "Tear Transformation",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Магическая (16)",
    "incubation": "1 день",
    "effects": "Отрав; **постепенное превращение** (по сюжету): 1 Ист за стадию; при 3-й — становится кристаллической статуей",
    "progression": "3 успеха подряд",
    "treatment": "*Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слёзное превращение",
    "aliases": [],
    "family": "tear transformation",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Превращение"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-162",
          "status": "confirmed",
          "scope": "name",
          "locator": "79",
          "evidenceUrl": "https://www.image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23162.pdf",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-085",
    "index": 85,
    "name": "Touch of Kyuss",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического в час**; 1 Ист; при смерти — **поднимается как черве-ходящий** через 1d4 ч",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Прикосновение Кьюсса",
    "aliases": [],
    "family": "touch of kyuss",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-3-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "180",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease50-touch-of-kyuss.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-188",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease50-touch-of-kyuss.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-086",
    "index": 86,
    "name": "Twisted Domination",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Психическое (16)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; при провале 2-го спасброска — **Очарован** (подчинение); при 3-м — полный контроль Мастера",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Искажённое подчинение",
    "aliases": [],
    "family": "twisted domination",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-157",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease51-twisted-domination.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-087",
    "index": 87,
    "name": "Wastelands Sickness",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; помеха спасброскам Телосложения; не восстанавливает Ист от отдыха в пустошах",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болезнь пустошей",
    "aliases": [],
    "family": "wastelands sickness",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "demonomicon-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "73",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease83-wastelands-sickness.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-088",
    "index": 88,
    "name": "Wasting Plague 4e",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **2 Ист**; максимум хитов −1d8 в день; при 0 — смерть",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чахоточная чума",
    "aliases": [
      "Wasting Plague"
    ],
    "family": "wasting plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "demonomicon-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "135",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease84-wasting-plague.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-089",
    "index": 89,
    "name": "Wereboar Moontusk Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам при «окровавлен»**; 1 Ист; при полнолунии — 1d6 психического",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка лунного клыка кабана-оборотня",
    "aliases": [],
    "family": "wereboar moontusk fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-185",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease52-wereboar-moontusk-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-210",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease52-wereboar-moontusk-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-090",
    "index": 90,
    "name": "Wererat Filth Fever",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Кость Хитов недоступна**; 1 Ист; преимущество Скрытности в грязи",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка крысы-оборотня",
    "aliases": [],
    "family": "wererat filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Кости Хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "194",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease11-wererat-filth-fever.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-091",
    "index": 91,
    "name": "Wereserpent Blood Rot",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического в час**; 1 Ист; при смерти — кровь становится ядом (10 фт, Сл 14)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение крови змеи-оборотня",
    "aliases": [],
    "family": "wereserpent blood rot",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-185",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease53-wereserpent-blood-rot.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-092",
    "index": 92,
    "name": "Werewolf Lycanthropy",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (15)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; 1 Ист; при полнолунии — **обязательная трансформация** в волка (по сюжету)",
    "progression": "Спасбросок в конце ПО",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Волчья ликантропия",
    "aliases": [],
    "family": "werewolf lycanthropy",
    "kind": "curse",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-214",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease93-werewolf-lycanthropy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-093",
    "index": 93,
    "name": "Werewolf Moon Frenzy",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; помеха спасброскам Мудрости; 1 Ист; при «окровавлен» — **вынужден атаковать ближайшего**",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лунное бешенство вервольфа",
    "aliases": [],
    "family": "werewolf moon frenzy",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-vault-4e",
          "status": "bibliography",
          "scope": "name",
          "locator": "195",
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease54-werewolf-moon-frenzy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        },
        {
          "bookId": "dungeon-magazine-4e-185",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease54-werewolf-moon-frenzy.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-094",
    "index": 94,
    "name": "Whispering Madness",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Мудрости/Интеллекту**; 1 Ист; слышит навязчивые голоса (помеха концентрации)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Шепчущее безумие",
    "aliases": [],
    "family": "whispering madness",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-magazine-4e-195",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease80-whispering-madness.html",
          "note": "По библиографии зеркала Compendium 4e; текст печатного издания не сверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-095",
    "index": 95,
    "name": "Worms of Kyuss",
    "sourceGroup": "D&D 4e (25–95)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "**Паразит:** Отрав; 1d6 некротического в час; 1 Ист; при смерти — **поднимается как черве-ходящий**",
    "progression": "3 успеха подряд или удаление",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Черви Кьюсса",
    "aliases": [],
    "family": "worms of kyuss",
    "kind": "parasite",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Особое средство",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "exemplars-of-evil-4e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.dyasdesigns.com/dnd4e/static-site/disease/disease56-worms-of-kyuss.html",
          "note": "Указатель 4e ссылается на книгу 3.5e. Принадлежность этой записи к 4e не подтверждена."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-096",
    "index": 96,
    "name": "Acid Fever",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 кислотного в час**; 1 Ист; кислота разъедает снаряжение (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кислотная лихорадка",
    "aliases": [],
    "family": "acid fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-097",
    "index": 97,
    "name": "Blinding Sickness 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Питьё (16)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **Ослеплён**; 1 Ист; зрение не восстанавливается, пока болезнь активна",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*; при 3 провалах — слепота постоянна",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепящая болезнь",
    "aliases": [
      "Blinding Sickness"
    ],
    "family": "blinding sickness",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-098",
    "index": 98,
    "name": "Blue Guts",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического в час**; 1 Ист; внутренние органы синеют (помеха Телосложению)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Синие внутренности",
    "aliases": [],
    "family": "blue guts",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-099",
    "index": 99,
    "name": "Cackle Fever 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Вдыхание (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха проверкам Мудрости**; 1 Ист; при провале на 5+ — **Недееспособен** от смеха 1 мин",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хохочущая лихорадка",
    "aliases": [
      "Cackle Fever"
    ],
    "family": "cackle fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-100",
    "index": 100,
    "name": "Deathsong 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Звук (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха проверкам Харизмы**; 1 Ист; не может говорить (только шёпот)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Песнь смерти",
    "aliases": [
      "Deathsong"
    ],
    "family": "deathsong",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-101",
    "index": 101,
    "name": "Demon Fever 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d6 в день** (или 1d6 некротического + 1 Ист); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Демоническая лихорадка",
    "aliases": [
      "Demon Fever"
    ],
    "family": "demon fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-102",
    "index": 102,
    "name": "Devil Chills 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (14)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **помеха проверкам Силы**; 1 Ист; озноб (помеха концентрации)",
    "progression": "3 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дьявольский озноб",
    "aliases": [
      "Devil Chills"
    ],
    "family": "devil chills",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-103",
    "index": 103,
    "name": "Faceless Hate 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; **теряет индивидуальность** (не может получать помощь от союзников); помеха Харизме",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Безликая ненависть",
    "aliases": [
      "Faceless Hate"
    ],
    "family": "faceless hate",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-104",
    "index": 104,
    "name": "Festering Anger 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; при получении урона — **впадает в ярость** (обязан атаковать ближайшего)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гнойный гнев",
    "aliases": [
      "Festering Anger"
    ],
    "family": "festering anger",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-105",
    "index": 105,
    "name": "Filth Fever 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (12)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **помеха Ловкости и Телосложению**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка",
    "aliases": [
      "Filth Fever"
    ],
    "family": "filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-106",
    "index": 106,
    "name": "Fire Taint",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 огненного в час**; 1 Ист; уязвимость 5 к холоду",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Огненная скверна",
    "aliases": [],
    "family": "fire taint",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-107",
    "index": 107,
    "name": "Frigid Ravaging",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 холодового в час**; 1 Ист; скорость −5 фт",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Ледяное опустошение",
    "aliases": [],
    "family": "frigid ravaging",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-108",
    "index": 108,
    "name": "Haunting Conscience",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Психическое (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Мудрости**; не может лгать (моральный недуг); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мучительная совесть",
    "aliases": [],
    "family": "haunting conscience",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "book-of-exalted-deeds-3-5e",
          "status": "bibliography",
          "scope": "rules",
          "locator": "35",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": "Сверхъестественное affliction, действующее на злых существ; не обычная инфекционная болезнь."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-109",
    "index": 109,
    "name": "Iron Corruption",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха проверкам Силы**; 1 Ист; кожа твердеет (сопротивление 5 дробящему, но скорость −10 фт)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Железная порча",
    "aliases": [],
    "family": "iron corruption",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-110",
    "index": 110,
    "name": "Life Blindness",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **Ослеплён** для живых существ (но видит нежить); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепота к жизни",
    "aliases": [],
    "family": "life blindness",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-111",
    "index": 111,
    "name": "Lightning Curse",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 электрического в час**; 1 Ист; при касании металла — 1d6 себе",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проклятие молнии",
    "aliases": [],
    "family": "lightning curse",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-112",
    "index": 112,
    "name": "Melting Fury 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 кислотного в час**; 1 Ист; при ярости — уязвимость 5 ко всему",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Плавящая ярость",
    "aliases": [
      "Melting Fury"
    ],
    "family": "melting fury",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-113",
    "index": 113,
    "name": "Mindfire 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Вдыхание (12)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Интеллекту**; 1 Ист; в бою — как под *Замешательством*",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Огонь разума",
    "aliases": [
      "Mindfire"
    ],
    "family": "mindfire",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-114",
    "index": 114,
    "name": "Misery's Passage",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при провале 3-го спасброска — **Без сознания** от боли",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Путь страдания",
    "aliases": [],
    "family": "misery's passage",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-115",
    "index": 115,
    "name": "Mummy Rot 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (20)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; **максимум хитов −1d6 в день**; обычные спасброски не лечат",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Снятие проклятия* + магия",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мумиёвая гниль",
    "aliases": [
      "Mummy Rot"
    ],
    "family": "mummy rot",
    "kind": "curse",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 20,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-116",
    "index": 116,
    "name": "Possession Infection",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; 1 Ист; при провале 2-го спасброска — **Очарован** (одержимость); при 3-м — контроль Мастера",
    "progression": "3 успеха подряд",
    "treatment": "*Изгнание* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Заражение одержимостью",
    "aliases": [],
    "family": "possession infection",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-117",
    "index": 117,
    "name": "Red Ache",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **помеха проверкам Силы**; 1 Ист; кожа красная (помеха Харизме)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Красная ломота",
    "aliases": [],
    "family": "red ache",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-118",
    "index": 118,
    "name": "Shakes 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости**; 1 Ист; не может совершать точные действия (тонкая работа)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясучка",
    "aliases": [
      "Shakes"
    ],
    "family": "shakes",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-119",
    "index": 119,
    "name": "Slimy Doom 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d4 в день**; 1 Ист; при 3 провалах — постоянное истощение (нельзя вылечить)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слизистая погибель",
    "aliases": [
      "Slimy Doom"
    ],
    "family": "slimy doom",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "292–293",
          "evidenceUrl": "https://forums.giantitp.com/showsinglepost.php?p=25793235&postcount=2",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-120",
    "index": 120,
    "name": "Soul Rot 3.5",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам Харизмы**; 1 Ист; при смерти — нельзя воскресить без *Желания*",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение души",
    "aliases": [
      "Soul Rot"
    ],
    "family": "soul rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-121",
    "index": 121,
    "name": "Sound Sickness",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Звук (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Мудрости** (слух); 1 Ист; при громком звуке — 1d6 психического",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Звуковая болезнь",
    "aliases": [],
    "family": "sound sickness",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-122",
    "index": 122,
    "name": "Vile Rigidity",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **скорость −10 фт**; 1 Ист; не может бежать/прыгать",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Скверная ригидность",
    "aliases": [],
    "family": "vile rigidity",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-123",
    "index": 123,
    "name": "Warp Touch",
    "sourceGroup": "D&D 3.5e (96–123)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **2 Ист**; тело искажается (помеха Харизме, но преимущество Запугиванию)",
    "progression": "3 успеха подряд",
    "treatment": "*Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Искажающее прикосновение",
    "aliases": [],
    "family": "warp touch",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "book-of-vile-darkness-3-0e",
          "status": "confirmed",
          "scope": "name",
          "locator": "30–32",
          "evidenceUrl": "https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf",
          "note": "Название присутствует в книге 2002 года для 3.0e, хотя запись каталога находится в разделе 3.5e. Эта привязка не подтверждает существование отдельной версии болезни 3.5e."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-124",
    "index": 124,
    "name": "Blinding Sickness 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Питьё (16)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **Ослеплён**; 1 Ист; при 3 провалах — слепота постоянна",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепящая болезнь",
    "aliases": [
      "Blinding Sickness"
    ],
    "family": "blinding sickness",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-125",
    "index": 125,
    "name": "Cackle Fever 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Вдыхание (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Мудрости**; 1 Ист; при стрессе — **Недееспособен** от смеха 1 мин",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хохочущая лихорадка",
    "aliases": [
      "Cackle Fever"
    ],
    "family": "cackle fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-126",
    "index": 126,
    "name": "Demon Fever 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d6 в день**; 1 Ист; при 0 — смерть",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Демоническая лихорадка",
    "aliases": [
      "Demon Fever"
    ],
    "family": "demon fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-127",
    "index": 127,
    "name": "Devil Chills 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (14)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **помеха Силы**; 1 Ист; озноб (помеха концентрации)",
    "progression": "3 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дьявольский озноб",
    "aliases": [
      "Devil Chills"
    ],
    "family": "devil chills",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-128",
    "index": 128,
    "name": "Filth Fever 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (12)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **помеха Ловкости и Телосложению**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка",
    "aliases": [
      "Filth Fever"
    ],
    "family": "filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-129",
    "index": 129,
    "name": "Mindfire 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Вдыхание (12)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Интеллекту**; 1 Ист; в бою — *Замешательство*",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Огонь разума",
    "aliases": [
      "Mindfire"
    ],
    "family": "mindfire",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-130",
    "index": 130,
    "name": "Mummy Rot 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (20)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; **максимум хитов −1d6 в день**; обычные спасброски не лечат",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Снятие проклятия* + магия",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мумиёвая гниль",
    "aliases": [
      "Mummy Rot"
    ],
    "family": "mummy rot",
    "kind": "curse",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 20,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-131",
    "index": 131,
    "name": "Red Ache 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (15)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **помеха Силы**; 1 Ист; кожа красная (помеха Харизме)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Красная ломота",
    "aliases": [
      "Red Ache"
    ],
    "family": "red ache",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-132",
    "index": 132,
    "name": "Shakes 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости**; 1 Ист; не может совершать тонкую работу",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясучка",
    "aliases": [
      "Shakes"
    ],
    "family": "shakes",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-133",
    "index": 133,
    "name": "Slimy Doom 3.0",
    "sourceGroup": "D&D 3.0e (124–133)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d4 в день**; 1 Ист; при 3 провалах — постоянное истощение",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слизистая погибель",
    "aliases": [
      "Slimy Doom"
    ],
    "family": "slimy doom",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-master-s-guide-3-0e",
          "status": "candidate",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html",
          "note": "Кандидат по стандартному набору болезней 3.0. Страница и точное совпадение каждого названия требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-134",
    "index": 134,
    "name": "AD&D random disease",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (10–20)",
    "incubation": "Варьируется",
    "effects": "**Генератор:** Мастер выбирает систему тела (дыхание/кожа/кровь/мозг), течение (острое/хроническое) и тяжесть (лёгкая/тяжёлая/смертельная)",
    "progression": "По таблице",
    "treatment": "По таблице",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Генератор болезни AD&D",
    "aliases": [],
    "family": "ad&d random disease",
    "kind": "generator",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Опасный исход"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Не определён",
    "infectionDc": null,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "candidate",
          "scope": "rules",
          "locator": "правила болезней",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Кандидат для общего генератора AD&D. Конкретная таблица и страница требуют сверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-135",
    "index": 135,
    "name": "Cerebral Parasite",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "**Паразит в мозге:** Отрав; 1 Ист; после каждого ПО теряет 1 ячейку заклинания (или применение способности)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мозговой паразит",
    "aliases": [],
    "family": "cerebral parasite",
    "kind": "parasite",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monster-manual-ad-d-1e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "14",
          "evidenceUrl": "https://rpg.stackexchange.com/questions/147377/cerebral-parasites-and-where-to-find-them",
          "note": "В AD&D это существо-паразит, а не готовая болезнь с механикой 2024."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-136",
    "index": 136,
    "name": "Combustion Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 огненного в час**; при смерти — **самовоспламеняется** (10 фт, 2d6 огня)",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Вирус возгорания",
    "aliases": [],
    "family": "combustion virus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Урон",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monstrous-compendium-ravenloft-appendix-iii-creatures-of-darkness-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "113",
          "evidenceUrl": "https://www.completecompendium.com/appendix/virus1/",
          "note": "Вирусы в бестиарии Ravenloft. Книжная привязка сверена по двум указателям: Complete Compendium и AD&D 2e Wiki; печатный экземпляр не проверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-137",
    "index": 137,
    "name": "Common Cold",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (10)",
    "incubation": "1d4 ч",
    "effects": "Отрав (лёгкая форма); помеха Восприятию (заложен нос); 1 Ист только при напряжении",
    "progression": "1 успех",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Простуда",
    "aliases": [],
    "family": "common cold",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 10,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-shining-south-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "52",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Common_cold",
          "note": "Подтверждено библиографическое упоминание простуды; конкретный исходник авторской механики не установлен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-138",
    "index": 138,
    "name": "Crystal Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа кристаллизуется** (скорость −5 фт за стадию); при 3-й — **Окаменел** (кристалл)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до окаменения",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кристальный вирус",
    "aliases": [],
    "family": "crystal virus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monstrous-compendium-ravenloft-appendix-iii-creatures-of-darkness-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "113",
          "evidenceUrl": "https://www.completecompendium.com/appendix/virus1/",
          "note": "Вирусы в бестиарии Ravenloft. Книжная привязка сверена по двум указателям: Complete Compendium и AD&D 2e Wiki; печатный экземпляр не проверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-139",
    "index": 139,
    "name": "Featherlung",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (13)",
    "incubation": "1–3 дня",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; кашель (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Перьевое лёгкое",
    "aliases": [],
    "family": "featherlung",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Featherlung",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "forgotten-realms-campaign-setting-running-the-realms-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "23",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Featherlung",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-140",
    "index": 140,
    "name": "Grey Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; кожа сереет (помеха Харизме); помеха спасброскам Телосложения",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Серая лихорадка",
    "aliases": [],
    "family": "grey fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "al-qadim-cities-of-bone-campaign-guide-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "16",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Grey_Fever",
          "note": ""
        },
        {
          "bookId": "al-qadim-ruined-kingdoms-campaign-guide-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "6",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Grey_Fever",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-141",
    "index": 141,
    "name": "Measles",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (11)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **помеха Восприятию** (сыпь, светобоязнь); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Корь",
    "aliases": [],
    "family": "measles",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-142",
    "index": 142,
    "name": "Mummy Rot (AD&D)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; максимум хитов −1d6 в день; обычное лечение не работает",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Снятие проклятия* + магия",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мумиёвая гниль",
    "aliases": [
      "Mummy Rot"
    ],
    "family": "mummy rot",
    "kind": "curse",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-143",
    "index": 143,
    "name": "Mumps",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (10)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **не может говорить** (опухшие железы); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Свинка",
    "aliases": [],
    "family": "mumps",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 10,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-144",
    "index": 144,
    "name": "Petrification Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **скорость −5 фт за стадию**; при 3-й — **Окаменел**",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до окаменения",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Вирус окаменения",
    "aliases": [],
    "family": "petrification virus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monstrous-compendium-ravenloft-appendix-iii-creatures-of-darkness-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "114",
          "evidenceUrl": "https://www.completecompendium.com/appendix/virus2/",
          "note": "Вирусы в бестиарии Ravenloft. Книжная привязка сверена по двум указателям: Complete Compendium и AD&D 2e Wiki; печатный экземпляр не проверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-145",
    "index": 145,
    "name": "Phobia Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **приобретает фобию** (по выбору Мастера); при столкновении с объектом фобии — **Испуган**",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Вирус фобии",
    "aliases": [],
    "family": "phobia virus",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monstrous-compendium-ravenloft-appendix-iii-creatures-of-darkness-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "114",
          "evidenceUrl": "https://www.completecompendium.com/appendix/virus2/",
          "note": "Вирусы в бестиарии Ravenloft. Книжная привязка сверена по двум указателям: Complete Compendium и AD&D 2e Wiki; печатный экземпляр не проверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-146",
    "index": 146,
    "name": "Psionic Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; не может использовать псионику/концентрацию; помеха Интеллекту",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Псионический вирус",
    "aliases": [],
    "family": "psionic virus",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monstrous-compendium-ravenloft-appendix-iii-creatures-of-darkness-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "115",
          "evidenceUrl": "https://www.completecompendium.com/appendix/virus3/",
          "note": "Вирусы в бестиарии Ravenloft. Книжная привязка сверена по двум указателям: Complete Compendium и AD&D 2e Wiki; печатный экземпляр не проверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-147",
    "index": 147,
    "name": "Shadow Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **постепенно становится тенью**: 1 Ист за стадию, помеха Харизме; при 3-й — превращение в тень под контролем Мастера",
    "progression": "3 успеха подряд",
    "treatment": "*Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Теневой вирус",
    "aliases": [],
    "family": "shadow virus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Превращение"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "monstrous-compendium-ravenloft-appendix-iii-creatures-of-darkness-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "115",
          "evidenceUrl": "https://www.completecompendium.com/appendix/virus3/",
          "note": "Вирусы в бестиарии Ravenloft. Книжная привязка сверена по двум указателям: Complete Compendium и AD&D 2e Wiki; печатный экземпляр не проверен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-148",
    "index": 148,
    "name": "Shaking Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "2 дня",
    "effects": "Отрав; **помеха Ловкости**; 1 Ист; дрожь (помеха концентрации)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясущая лихорадка",
    "aliases": [],
    "family": "shaking fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Shaking_fever",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-149",
    "index": 149,
    "name": "Shaking Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости и Телосложения**; 1 Ист; при 3 провалах — **Обездвижен** (мышечная ригидность)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясущая чума",
    "aliases": [],
    "family": "shaking plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Shaking_plague",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-150",
    "index": 150,
    "name": "Smallpox",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (14)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **помеха Харизме** (оспины); 1 Ист; при 0 хитов — смерть, шрамы остаются",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Оспа",
    "aliases": [],
    "family": "smallpox",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-151",
    "index": 151,
    "name": "Undead Virus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при смерти — **поднимается как зомби** через 1d4 ч",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Вирус нежити",
    "aliases": [],
    "family": "undead virus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-152",
    "index": 152,
    "name": "Whooping Cough",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (12)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; кашель выдаёт позицию (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Коклюш",
    "aliases": [],
    "family": "whooping cough",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-153",
    "index": 153,
    "name": "Winterchill Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1–6 дней",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; на холоде — 1d6 холодового в час",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Зимняя лихорадка",
    "aliases": [],
    "family": "winterchill fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Winterchill_fever",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-154",
    "index": 154,
    "name": "Addiction",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вещество (12)",
    "incubation": "Варьируется",
    "effects": "**Зависимость:** без дозы — Отрав; 1 Ист; помеха всем проверкам; при 3 днях без дозы — **1 Ист** дополнительно",
    "progression": "Ежедневно без дозы",
    "treatment": "Доза или *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Зависимость",
    "aliases": [],
    "family": "addiction",
    "kind": "affliction",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Особое средство"
    ],
    "pace": "Не определён",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-155",
    "index": 155,
    "name": "All-Consuming Wasting",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d8 в день**; 1 Ист; еда не усваивается",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Всепоглощающее истощение",
    "aliases": [],
    "family": "all-consuming wasting",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-156",
    "index": 156,
    "name": "Alley Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического в час** у тел умерших (аура 5 фт); оспины (помеха Харизме); кровотечение (помеха Телосложению)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума переулков",
    "aliases": [],
    "family": "alley plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры",
      "Аура"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        },
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "20",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Alley_Plague",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-157",
    "index": 157,
    "name": "Ashes Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа серая** (помеха Харизме); судороги (**Ошеломлён** при провале); **Ослеплён** на 3-й стадии",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пепельная чума",
    "aliases": [],
    "family": "ashes plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-158",
    "index": 158,
    "name": "Astralomitis",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Астрал (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; в Астрале — 1d6 психического в час; на Материальном плане — помеха Интеллекту",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Астраломит",
    "aliases": [],
    "family": "astralomitis",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dragon-magazine-ad-d-1e-134",
          "status": "bibliography",
          "scope": "lore",
          "locator": "11",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Astralomitis",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-159",
    "index": 159,
    "name": "Black Rot",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **гниение конечности**: 1 рука/нога чернеет; помеха проверкам/атакам этой конечностью; 3 провала — ампутация",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление* (отращивает)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чёрная гниль",
    "aliases": [],
    "family": "black rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "neverwinter-nights-darkness-over-daggerford-d-d-3-x",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Black_rot",
          "note": "Найден источник-видеоигра. Книжный источник и происхождение механики каталога не установлены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-160",
    "index": 160,
    "name": "Blacklung Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (13)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; кашель (помеха Скрытности); при напряжении — 1d6 некротического",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка чёрного лёгкого",
    "aliases": [],
    "family": "blacklung fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Blacklung_fever",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-161",
    "index": 161,
    "name": "Blacktongue",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Проглатывание (13)",
    "incubation": "1–4 дня",
    "effects": "Отрав; **язык чернеет** — не может говорить, не чувствует вкус (не может обнаруживать яд); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чёрный язык",
    "aliases": [],
    "family": "blacktongue",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Blacktongue",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-162",
    "index": 162,
    "name": "Blackweb",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **липкая паутина** на коже (помеха Скрытности, скорость −5 фт); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чёрная паутина",
    "aliases": [],
    "family": "blackweb",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-163",
    "index": 163,
    "name": "Blush",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (12)",
    "incubation": "1 день",
    "effects": "Отрав; **лицо краснеет** (помеха Харизме); 1 Ист; при стрессе — 1d6 психического",
    "progression": "2 успеха подряд",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Румянец",
    "aliases": [],
    "family": "blush",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-grand-history-of-the-realms-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "156",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Blush_%28plague%29",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-164",
    "index": 164,
    "name": "Bog Rot",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (12)",
    "incubation": "1 день",
    "effects": "Отрав; **ступни гниют**: скорость −5 фт; 3 провала — **Обездвижен** (не может ходить)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болотная гниль",
    "aliases": [],
    "family": "bog rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-165",
    "index": 165,
    "name": "Bubonic Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус/вдыхание (17)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; бубоны (помеха Телосложению); при 3 провалах — **1d6 некротического в час**",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Бубонная чума",
    "aliases": [],
    "family": "bubonic plague",
    "kind": "disease",
    "transmissionTags": [
      "Укус",
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-166",
    "index": 166,
    "name": "Cancer",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (15)",
    "incubation": "1d4 нед.",
    "effects": "Отрав (медленно); **максимум хитов −1d6 в месяц**; 1 Ист",
    "progression": "Ежемесячно",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Рак",
    "aliases": [],
    "family": "cancer",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Недели и дольше",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-167",
    "index": 167,
    "name": "Catatonia",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при провале 2-го спасброска — **Ошеломлён**; при 3-м — **Без сознания** (кататония)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кататония",
    "aliases": [],
    "family": "catatonia",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Термин найден в Types of Insanity. Это происхождение названия / темы, а не подтверждение правил заразной болезни в каталоге."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-168",
    "index": 168,
    "name": "Cemetery Rot",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт с нежитью (14)",
    "incubation": "1 день",
    "effects": "Отрав; **не восстанавливает хиты от «лечения»**; 1 Ист; при смерти — **поднимается как скелет**",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кладбищенская гниль",
    "aliases": [],
    "family": "cemetery rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-169",
    "index": 169,
    "name": "Cholera",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Питьё (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; обезвоживание (помеха Телосложению); при 3 провалах — **1d6 некротического в час**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление* + вода",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Холера",
    "aliases": [],
    "family": "cholera",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-170",
    "index": 170,
    "name": "Clinging Death",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **гниение тканей** (1d6 некротического в день); 1 Ист; **потеря пальцев** при 3 провалах (помеха тонкой работе)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Цепкая смерть",
    "aliases": [],
    "family": "clinging death",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-171",
    "index": 171,
    "name": "Coast Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; помеха спасброскам Телосложения; при 3 провалах — смерть (20% летальность)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Прибрежная чума",
    "aliases": [],
    "family": "coast plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-172",
    "index": 172,
    "name": "Common Cold (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (10)",
    "incubation": "1d4 ч",
    "effects": "Отрав; помеха Восприятию; 1 Ист только при напряжении",
    "progression": "1 успех",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Простуда",
    "aliases": [
      "Common Cold"
    ],
    "family": "common cold",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 10,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-shining-south-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "52",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Common_cold",
          "note": "Подтверждено библиографическое упоминание простуды; конкретный исходник авторской механики не установлен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-173",
    "index": 173,
    "name": "Consumption",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (14)",
    "incubation": "1d4 нед.",
    "effects": "Отрав; **максимум хитов −1d6 в месяц**; 1 Ист; кашель (помеха Скрытности)",
    "progression": "Ежемесячно",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чахотка",
    "aliases": [],
    "family": "consumption",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Недели и дольше",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-174",
    "index": 174,
    "name": "Crimson Death",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического в час**; 1 Ист; при смерти — **поднимается как кровавое существо**",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Багровая смерть",
    "aliases": [],
    "family": "crimson death",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-175",
    "index": 175,
    "name": "Curse of Snake Mother",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Проклятие (16)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; 1 Ист; кожа покрывается чешуёй (сопротивление 5 яду, но помеха Харизме); при 3-й стадии — **Очарован** змеями",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проклятие Матери змей",
    "aliases": [],
    "family": "curse of snake mother",
    "kind": "curse",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-176",
    "index": 176,
    "name": "Death Dog (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (12)",
    "incubation": "24 ч",
    "effects": "Отрав; максимум хитов −1d10 каждые 24 ч; при 0 — смерть",
    "progression": "Ежедневный спасбросок",
    "treatment": "2 успеха подряд",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болезнь пса смерти",
    "aliases": [
      "Death Dog"
    ],
    "family": "death dog",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд",
      "Ежедневно"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-177",
    "index": 177,
    "name": "Delusional Insanity",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **приобретает ложное убеждение**; при столкновении с правдой — **Испуган**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Бредовое безумие",
    "aliases": [],
    "family": "delusional insanity",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Термин найден в Types of Insanity. Это происхождение названия / темы, а не подтверждение правил заразной болезни в каталоге."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-178",
    "index": 178,
    "name": "Demarcation",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа покрывается линиями** (помеха Харизме); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Размежевание",
    "aliases": [],
    "family": "demarcation",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-179",
    "index": 179,
    "name": "Dementia",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Интеллекту**; 1 Ист; не может использовать сложные способности (только базовые атаки)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Деменция",
    "aliases": [],
    "family": "dementia",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "candidate",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "В старой таблице есть близкая тема, но название каталога не совпадает буквально. Источник адаптации не установлен; термины не объявляются равнозначными."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-180",
    "index": 180,
    "name": "Dragons' Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа шелушится** (помеха Харизме); 1 Ист; выпадение волос; при 3-й стадии — **безумие** (атакует случайную цель)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Драконья чума",
    "aliases": [],
    "family": "dragons' plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-181",
    "index": 181,
    "name": "Dream Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Магическая (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при провале 2-го спасброска — **Без сознания** (беспробудный сон); при 3-м — смерть от истощения",
    "progression": "3 успеха подряд",
    "treatment": "Устранение источника (сюжет)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка сновидений",
    "aliases": [],
    "family": "dream fever",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-182",
    "index": 182,
    "name": "Dysentery",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Питьё (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; обезвоживание (помеха Телосложению); не может восстанавливать Ист от отдыха",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление* + вода",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дизентерия",
    "aliases": [],
    "family": "dysentery",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-183",
    "index": 183,
    "name": "Eating Disease",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **плоть поедается** (1d6 некротического в день); 1 Ист; при 0 — смерть",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пожирающая болезнь",
    "aliases": [],
    "family": "eating disease",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-mercenaries",
          "status": "bibliography",
          "scope": "lore",
          "locator": "гл. 7, с. 71",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Eating_disease",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-184",
    "index": 184,
    "name": "Empire Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **кровоточащие глаза** (помеха Восприятию); **фиолетовые язвы** (помеха Харизме); 1d6 некротического в час",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Имперская чума",
    "aliases": [],
    "family": "empire plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-185",
    "index": 185,
    "name": "False Memories",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Интеллекту**; не может вспомнить важную информацию (по выбору Мастера); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Ложные воспоминания",
    "aliases": [],
    "family": "false memories",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-186",
    "index": 186,
    "name": "Featherlung (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (13)",
    "incubation": "1–3 дня",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; кашель (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Перьевое лёгкое",
    "aliases": [
      "Featherlung"
    ],
    "family": "featherlung",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Featherlung",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "forgotten-realms-campaign-setting-running-the-realms-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "23",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Featherlung",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-187",
    "index": 187,
    "name": "Five Fevers",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (14)",
    "incubation": "1 день",
    "effects": "**Группа:** Мастер выбирает 1 из 5 вариантов (по системе тела): дыхание/кожа/кровь/мозг/кишечник; каждый даёт свой уникальный эффект",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пять лихорадок",
    "aliases": [],
    "family": "five fevers",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Five_Fevers",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-188",
    "index": 188,
    "name": "Flower Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание спор (14)",
    "incubation": "1 день",
    "effects": "Отрав; **сыпь** (помеха Харизме); рвота (**Ошеломлён** при провале); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Цветочная чума",
    "aliases": [],
    "family": "flower plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-189",
    "index": 189,
    "name": "Foamjaws / Rabies",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (15)",
    "incubation": "7–10 дней",
    "effects": "Отрав; **не может пить** (обезвоживание); 1 Ист; при 3-й стадии — **Испуган** воды, **Ошеломлён**; при 4-й — смерть",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление* до симптомов",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пенистая пасть / бешенство",
    "aliases": [],
    "family": "foamjaws / rabies",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-190",
    "index": 190,
    "name": "Fog Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание тумана (15)",
    "incubation": "1 день",
    "effects": "Отрав; **бред** (помеха Интеллекту/Мудрости); 1 Ист; при смерти — **выдыхает заражённый туман** (10 фт, Сл 13)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Туманная лихорадка",
    "aliases": [],
    "family": "fog fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-191",
    "index": 191,
    "name": "Fury",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **мокнущие язвы** (помеха Харизме); 1 Ист; **агрессия** (при уроне — атакует ближайшего); при смерти — **паразиты** (10 фт, Сл 14)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Неистовство",
    "aliases": [],
    "family": "fury",
    "kind": "affliction",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-192",
    "index": 192,
    "name": "Gaki Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; голод (не может насытиться); помеха Телосложению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка гаки",
    "aliases": [],
    "family": "gaki fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "oriental-adventures-3-0e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "163",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Gaki_fever",
          "note": ""
        },
        {
          "bookId": "monstrous-compendium-kara-tur-appendix-ad-d-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "19",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Gaki_fever",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-193",
    "index": 193,
    "name": "Gangrene / Darkrot",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **конечность чернеет**; помеха проверкам/атакам; 3 провала — ампутация",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гангрена / тёмная гниль",
    "aliases": [],
    "family": "gangrene / darkrot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-194",
    "index": 194,
    "name": "Ghoul Fever (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; максимум хитов −1d6 в день; при смерти — **поднимается как гуль**",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка гуля",
    "aliases": [
      "Ghoul Fever"
    ],
    "family": "ghoul fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-195",
    "index": 195,
    "name": "Ghoul Gut",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Проглатывание (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; не может есть (тошнота); помеха Телосложению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Утроба гуля",
    "aliases": [],
    "family": "ghoul gut",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-196",
    "index": 196,
    "name": "Glow Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа светится** (помеха Скрытности); 1 Ист; преимущество Восприятию в темноте",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Сияющая лихорадка",
    "aliases": [],
    "family": "glow fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-197",
    "index": 197,
    "name": "Gout",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (12)",
    "incubation": "1 день",
    "effects": "Отрав; **ступни/суставы болят**: скорость −5 фт; помеха проверкам Ловкости; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Подагра",
    "aliases": [],
    "family": "gout",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-198",
    "index": 198,
    "name": "Grackle-Lung",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; в Подземье — 1d6 некротического в час",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грачиное лёгкое",
    "aliases": [],
    "family": "grackle-lung",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-199",
    "index": 199,
    "name": "Great Plague Inner Sea",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (15)",
    "incubation": "1 день",
    "effects": "**Составное событие:** Мастер выбирает 1 из трёх болезней (Dragons' Plague, Crimson Death, Purplethroat) с их механиками",
    "progression": "По выбранной",
    "treatment": "По выбранной",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Великая чума Внутреннего моря",
    "aliases": [],
    "family": "great plague inner sea",
    "kind": "event",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [
      "disease-200"
    ],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-grand-history-of-the-realms-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "135",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Great_Plague_of_the_Inner_Sea",
          "note": "Общая эпидемия из нескольких болезней; не единый статблок."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-200",
    "index": 200,
    "name": "Great Plague Inner Sea (dup)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (15)",
    "incubation": "1 день",
    "effects": "**Родительская запись:** см. №199; хранить как историческое событие с подчинёнными вспышками",
    "progression": "—",
    "treatment": "—",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Великая чума Внутреннего моря",
    "aliases": [
      "Great Plague Inner Sea"
    ],
    "family": "great plague inner sea",
    "kind": "event",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [
      "disease-199"
    ],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-grand-history-of-the-realms-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "135",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Great_Plague_of_the_Inner_Sea",
          "note": "Общая эпидемия из нескольких болезней; не единый статблок."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-201",
    "index": 201,
    "name": "Green Rot / Scaly Death",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа зеленеет и чешуится** (помеха Харизме); 1 Ист; сопротивление 5 яду",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Зелёная гниль / чешуйчатая смерть",
    "aliases": [],
    "family": "green rot / scaly death",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-202",
    "index": 202,
    "name": "Grey Fever (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа сереет** (помеха Харизме); 1 Ист; помеха Телосложению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Серая лихорадка",
    "aliases": [
      "Grey Fever"
    ],
    "family": "grey fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "al-qadim-cities-of-bone-campaign-guide-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "16",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Grey_Fever",
          "note": ""
        },
        {
          "bookId": "al-qadim-ruined-kingdoms-campaign-guide-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "6",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Grey_Fever",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-203",
    "index": 203,
    "name": "Hallucinations",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (14)",
    "incubation": "1 день",
    "effects": "Отрав; **видит то, чего нет** (помеха Восприятию); 1 Ист; в бою — *Замешательство*",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Галлюцинации",
    "aliases": [],
    "family": "hallucinations",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "candidate",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "В старой таблице есть близкая тема, но название каталога не совпадает буквально. Источник адаптации не установлен; термины не объявляются равнозначными."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-204",
    "index": 204,
    "name": "Halruaan Consumption",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d6 в день**; 1 Ист; кашель (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хальруанская чахотка",
    "aliases": [],
    "family": "halruaan consumption",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-205",
    "index": 205,
    "name": "Heartstop",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при провале 2-го спасброска — **Ошеломлён** (сердце сжимается); при 3-м — **Без сознания**",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Остановка сердца",
    "aliases": [],
    "family": "heartstop",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": "40",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Heartstop",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-206",
    "index": 206,
    "name": "Homicidal Mania",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **при уроне — атакует ближайшего**; 1 Ист; помеха Харизме",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мания убийства",
    "aliases": [],
    "family": "homicidal mania",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Термин найден в Types of Insanity. Это происхождение названия / темы, а не подтверждение правил заразной болезни в каталоге."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-207",
    "index": 207,
    "name": "Infernal Death",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **лёгкая лихорадка** (1 Ист); **мания** (помеха Мудрости); при смерти — **самовоспламеняется** (10 фт, 2d6 огня)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Инфернальная смерть",
    "aliases": [],
    "family": "infernal death",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-208",
    "index": 208,
    "name": "Influenza",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (12)",
    "incubation": "1–3 дня",
    "effects": "Отрав; **1 Ист**; помеха Телосложению; кашель (помеха Скрытности)",
    "progression": "2 успеха подряд",
    "treatment": "Постельный режим",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грипп",
    "aliases": [],
    "family": "influenza",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-209",
    "index": 209,
    "name": "Ivory Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; кожа твердеет (сопротивление 5 дробящему, но скорость −5 фт)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Костяная чума",
    "aliases": [],
    "family": "ivory plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-210",
    "index": 210,
    "name": "Kleptomania",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (13)",
    "incubation": "1 день",
    "effects": "Отрав; **не может не красть** (при возможности — обязан украсть); 1 Ист; помеха Харизме",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Клептомания",
    "aliases": [],
    "family": "kleptomania",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Термин найден в Types of Insanity. Это происхождение названия / темы, а не подтверждение правил заразной болезни в каталоге."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-211",
    "index": 211,
    "name": "Leper's Curse",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **утрата боли**: не чувствует урон (но получает его); 1 Ист; при 3-й стадии — **Обездвижен** (немеют конечности)",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проклятие прокажённого",
    "aliases": [],
    "family": "leper's curse",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-212",
    "index": 212,
    "name": "Lockjaw / Tetanus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости**; скорость −10 фт; не может говорить; при 3-й стадии — **Обездвижен**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Тризм / столбняк",
    "aliases": [],
    "family": "lockjaw / tetanus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-213",
    "index": 213,
    "name": "Lungrot",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Телосложению**; 1 Ист; при напряжении — 1d6 некротического",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гниение лёгких",
    "aliases": [],
    "family": "lungrot",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "underdark-3-5e",
          "status": "bibliography",
          "scope": "name",
          "locator": "110",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Lungrot",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-214",
    "index": 214,
    "name": "Lycanthropy",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (15)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; 1 Ист; при полнолунии — **обязательная трансформация** (по сюжету)",
    "progression": "Спасбросок в конце ПО",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Ликантропия",
    "aliases": [],
    "family": "lycanthropy",
    "kind": "curse",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-215",
    "index": 215,
    "name": "Malaria",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус комара (14)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **1 Ист**; лихорадка (помеха Телосложению); при 3 провалах — **1d6 некротического в день**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Малярия",
    "aliases": [],
    "family": "malaria",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-216",
    "index": 216,
    "name": "Marsh Fever / Sallar / Typhus",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "3–18 дней",
    "effects": "Отрав; **1 Ист**; помеха Телосложению; сыпь (помеха Харизме)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болотная лихорадка / саллар / тиф",
    "aliases": [],
    "family": "marsh fever / sallar / typhus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Marsh_fever",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-217",
    "index": 217,
    "name": "Megalomania",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (14)",
    "incubation": "1 день",
    "effects": "Отрав; **мания величия** (не может получать помощь, считает себя непобедимым); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мания величия",
    "aliases": [],
    "family": "megalomania",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Термин найден в Types of Insanity. Это происхождение названия / темы, а не подтверждение правил заразной болезни в каталоге."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-218",
    "index": 218,
    "name": "Melancholy",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; не может получать преимущество от вдохновения; помеха Харизме",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Меланхолия",
    "aliases": [],
    "family": "melancholy",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "candidate",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "В старой таблице есть близкая тема, но название каталога не совпадает буквально. Источник адаптации не установлен; термины не объявляются равнозначными."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-219",
    "index": 219,
    "name": "Moon Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Полнолуние (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при полнолунии — **помеха всем проверкам**; не объединять с Moon Frenzy",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лунная лихорадка",
    "aliases": [],
    "family": "moon fever",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-220",
    "index": 220,
    "name": "Moon Frenzy (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам Мудрости**; при «окровавлен» — **вынужден атаковать ближайшего**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лунное бешенство",
    "aliases": [
      "Moon Frenzy"
    ],
    "family": "moon frenzy",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-221",
    "index": 221,
    "name": "Moon Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (16)",
    "incubation": "1 день",
    "effects": "**Массовая ликантропия:** Отрав; 1 Ист; при полнолунии — **обязательная трансформация**; при 3-й стадии — постоянная форма",
    "progression": "3 успеха подряд",
    "treatment": "*Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лунная чума",
    "aliases": [],
    "family": "moon plague",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-222",
    "index": 222,
    "name": "Moontusk Fever (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха спасброскам при «окровавлен»**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка лунного клыка",
    "aliases": [
      "Moontusk Fever"
    ],
    "family": "moontusk fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-223",
    "index": 223,
    "name": "Mosquito Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; помеха Телосложению; при 3 провалах — **1d6 некротического в день**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Комариная лихорадка",
    "aliases": [],
    "family": "mosquito fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-224",
    "index": 224,
    "name": "Multiple Personalities",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при провале 2-го спасброска — **личность меняется** (Мастер выбирает поведение); помеха Харизме",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Множественные личности",
    "aliases": [],
    "family": "multiple personalities",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "candidate",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "В старой таблице есть близкая тема, но название каталога не совпадает буквально. Источник адаптации не установлен; термины не объявляются равнозначными."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-225",
    "index": 225,
    "name": "Pactbroken Curse",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Проклятие (16)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; 1 Ист; при нарушении договора — 1d6 психического; не снимается обычным лечением",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проклятие нарушенного договора",
    "aliases": [],
    "family": "pactbroken curse",
    "kind": "curse",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "forgotten-realms-campaign-guide-4e",
          "status": "bibliography",
          "scope": "rules",
          "locator": "59",
          "evidenceUrl": "https://oneinchsquare.net/2010/07/23/a-comprehensive-list-of-diseases-in-4th-edition/",
          "note": "В указателе 4e название Pact Broken Curse. Исходный смешанный раздел не определяет его редакцию."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-226",
    "index": 226,
    "name": "Panicked Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **зелёная кожа** (помеха Харизме); волдыри (помеха Телосложению); 1d6 некротического в час; при 0 — смерть за день",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Паническая чума",
    "aliases": [],
    "family": "panicked plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Урон",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-227",
    "index": 227,
    "name": "Paranoia",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (14)",
    "incubation": "1 день",
    "effects": "Отрав; **не может получать помощь от союзников** (считает их врагами); 1 Ист; помеха Харизме",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Паранойя",
    "aliases": [],
    "family": "paranoia",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "dungeon-masters-guide-ad-d-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "83",
          "evidenceUrl": "https://s3.amazonaws.com/arena-attachments/804915/348b48a0cbd967122dcb76f5cc6f5a01.pdf",
          "note": "Термин найден в Types of Insanity. Это происхождение названия / темы, а не подтверждение правил заразной болезни в каталоге."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-228",
    "index": 228,
    "name": "Phobia (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (13)",
    "incubation": "1 день",
    "effects": "Отрав; **приобретает фобию**; при столкновении — **Испуган**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Фобия",
    "aliases": [
      "Phobia"
    ],
    "family": "phobia",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-229",
    "index": 229,
    "name": "Pixelating Curse",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Проклятие (16)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; **тело «пикселизируется»** (помеха Харизме); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "3 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проклятие распада",
    "aliases": [],
    "family": "pixelating curse",
    "kind": "curse",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "six-faces-of-death-5e-2014",
          "status": "bibliography",
          "scope": "rules",
          "locator": "Dragon+ №21",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Dragon%2B_21/Six_Faces_of_Death",
          "note": "Приключение из Dragon+, а не источник AD&D. Книжный первоисточник не установлен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-230",
    "index": 230,
    "name": "Plague of Dragons",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **чешуйчатая кожа** (помеха Харизме); 1 Ист; при 3-й стадии — **безумие** (атакует случайную цель)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума драконов",
    "aliases": [],
    "family": "plague of dragons",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "23",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Plague_of_Dragons",
          "note": "Plague of Dragons и Dragons’ Plague — варианты имени; это не подтверждает тождество механик записей каталога."
        },
        {
          "bookId": "the-vilhon-reach-dungeon-master-s-guide-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "13",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Plague_of_Dragons",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-231",
    "index": 231,
    "name": "Plague of Scholars",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; сонливость (**Ошеломлён** при провале); при 3-й стадии — **Без сознания** (кома)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума учёных",
    "aliases": [],
    "family": "plague of scholars",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-232",
    "index": 232,
    "name": "Plague of Terror",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (15)",
    "incubation": "1 день",
    "effects": "Отрав; **массовые галлюцинации** (помеха Восприятию); 1 Ист; при 3-й стадии — **Испуган** всего",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума ужаса",
    "aliases": [],
    "family": "plague of terror",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-233",
    "index": 233,
    "name": "Pox",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **оспины** (помеха Харизме); 1 Ист; при 0 — смерть",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Оспенная болезнь",
    "aliases": [],
    "family": "pox",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-234",
    "index": 234,
    "name": "Prayerbane Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; не может получать божественную магию (молитвы не работают); при 3-й стадии — смерть",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума погибели молитв",
    "aliases": [],
    "family": "prayerbane plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-235",
    "index": 235,
    "name": "Purplethroat Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **горло фиолетовое** (не может говорить); 1 Ист; при 3-й стадии — **Без сознания**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума пурпурного горла",
    "aliases": [],
    "family": "purplethroat plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-236",
    "index": 236,
    "name": "Putrescent Anathema",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 некротического в час**; 1 Ист; при смерти — **отравляет землю** (10 фт, Сл 14)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гнилостная анафема",
    "aliases": [],
    "family": "putrescent anathema",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "forgotten-realms-campaign-guide-4e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "194–195",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Putrescent_Anathema",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-237",
    "index": 237,
    "name": "Pyromania",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Психическое (13)",
    "incubation": "1 день",
    "effects": "Отрав; **не может не поджигать** (при возможности — обязан); 1 Ист; помеха Харизме",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пиромания",
    "aliases": [],
    "family": "pyromania",
    "kind": "affliction",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-238",
    "index": 238,
    "name": "Rusting",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **металл ржавеет** в руках (помеха атакам металлическим оружием); 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Ржавление",
    "aliases": [],
    "family": "rusting",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-239",
    "index": 239,
    "name": "Saprophytic Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание спор (16)",
    "incubation": "24 ч",
    "effects": "Отрав; **1 Ист**; при провале 2-го спасброска — **Ошеломлён**; при 3-м — превращение в **слизь** под контролем Мастера",
    "progression": "3 успеха подряд",
    "treatment": "*Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Сапрофитная чума",
    "aliases": [],
    "family": "saprophytic plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Превращение"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-240",
    "index": 240,
    "name": "Scaleflake",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа шелушится** (помеха Харизме); 1 Ист; сопротивление 5 холоду",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Отслоение чешуи",
    "aliases": [],
    "family": "scaleflake",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-241",
    "index": 241,
    "name": "Scaleshed / Wyrm-molt",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **сбрасывает чешую** (помеха Харизме); 1 Ист; при 3-й стадии — **Обездвижен** (мышцы слабеют)",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Драконья линька",
    "aliases": [],
    "family": "scaleshed / wyrm-molt",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-242",
    "index": 242,
    "name": "Scurvy",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Дефицит (12)",
    "incubation": "1d4 нед.",
    "effects": "Отрав; **кровоточат дёсны** (помеха Харизме); 1 Ист; раны не заживают (лечение вдвое меньше)",
    "progression": "Еженедельно",
    "treatment": "Витамин C (фрукты)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Цинга",
    "aliases": [],
    "family": "scurvy",
    "kind": "disease",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Недели и дольше",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-243",
    "index": 243,
    "name": "Sea Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; **маслянистый пот** (помеха Скрытности); при 3-й стадии — смерть менее чем за 10 дней",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Морская чума",
    "aliases": [],
    "family": "sea plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "baldur-s-gate-iii-d-d-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Penita",
          "note": "Название встречается в видеоигре; источник механики болезни не установлен."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-244",
    "index": 244,
    "name": "Shaking Fever (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "2 дня",
    "effects": "Отрав; **помеха Ловкости**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясущая лихорадка",
    "aliases": [
      "Shaking Fever"
    ],
    "family": "shaking fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Shaking_fever",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-245",
    "index": 245,
    "name": "Shivering Sickness (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Укус (11)",
    "incubation": "2d6 ч",
    "effects": "Отрав; **1 Ист**; озноб (помеха концентрации)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дрожащая болезнь",
    "aliases": [
      "Shivering Sickness"
    ],
    "family": "shivering sickness",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 11,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-246",
    "index": 246,
    "name": "Silent Death",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Магическая (18)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; **божественная магия не работает**; при 3-й стадии — смерть",
    "progression": "3 успеха подряд",
    "treatment": "Только *Желание*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Тихая смерть",
    "aliases": [],
    "family": "silent death",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски",
      "Желание"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-247",
    "index": 247,
    "name": "Softpox",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа размягчается** (AC −1); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мягкая оспа",
    "aliases": [],
    "family": "softpox",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-248",
    "index": 248,
    "name": "Soot Warts",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (12)",
    "incubation": "1 день",
    "effects": "Отрав; **сажевые бородавки** (помеха Харизме); 1 Ист; преимущество Скрытности в темноте",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Сажевые бородавки",
    "aliases": [],
    "family": "soot warts",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-249",
    "index": 249,
    "name": "Spider Plagues",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **язвы с яйцами**: 1d6 некротического в день; при 3-й стадии — **пауки выползают** (1d6 урона в ход)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Паучьи чумы",
    "aliases": [],
    "family": "spider plagues",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-250",
    "index": 250,
    "name": "Spotted Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **красная кожа, белые пустулы** (помеха Харизме); 1 Ист; помеха равновесию/мышлению/зрению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пятнистая чума",
    "aliases": [],
    "family": "spotted plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Spotted_plague",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-251",
    "index": 251,
    "name": "Stiffstab / Jointstabs",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **суставы деревенеют**: скорость −5 фт; помеха Ловкости; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Суставная ломота",
    "aliases": [],
    "family": "stiffstab / jointstabs",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-252",
    "index": 252,
    "name": "Stoneplague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт с золотом (16)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа каменеет** (скорость −5 фт); 1 Ист; при 3-й стадии — **Окаменел**",
    "progression": "3 успеха подряд",
    "treatment": "Уничтожение руны (сюжет)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Каменная чума",
    "aliases": [],
    "family": "stoneplague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-253",
    "index": 253,
    "name": "Sunset Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (16)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при закате — 1d6 некротического в час; при 3-й стадии — смерть",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Закатная чума",
    "aliases": [],
    "family": "sunset plague",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-254",
    "index": 254,
    "name": "Swamp Fever",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "12 ч",
    "effects": "Отрав; **1 Ист**; помеха Телосложению",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болотная лихорадка",
    "aliases": [],
    "family": "swamp fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-255",
    "index": 255,
    "name": "Talona's Grimace",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **лицо искажается** (помеха Харизме); 1 Ист; при 3-й стадии — **Ошеломлён**",
    "progression": "2 успеха подряд",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Гримаса Талоны",
    "aliases": [],
    "family": "talona's grimace",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Снятие проклятия",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "faiths-avatars-ad-d-2e",
          "status": "confirmed",
          "scope": "spell",
          "locator": "154–155",
          "evidenceUrl": "https://anyflip.com/cmjgl/kpbp/basic/151-194",
          "note": "Болезнь названа в описании Cloud of Pestilence / Талоны. Параметры адаптации не сверены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-256",
    "index": 256,
    "name": "Temples Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; жидкость в лёгких (помеха Телосложению); при 3-й стадии — **Без сознания**",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Храмовая чума",
    "aliases": [],
    "family": "temples plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [
      "disease-257"
    ],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "17",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Temples_Plague",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-257",
    "index": 257,
    "name": "Temples Plague (dup)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **бессимптомное носительство** (заразен, но без штрафов); при переходе в активную фазу — см. №256",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Храмовая чума",
    "aliases": [
      "Temples Plague"
    ],
    "family": "temples plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [
      "disease-256"
    ],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "17",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Temples_Plague",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-258",
    "index": 258,
    "name": "Three Plagues",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (15)",
    "incubation": "1 день",
    "effects": "**Группа:** Мастер выбирает 1 из 3 болезней (по историческому контексту) с её механикой",
    "progression": "По выбранной",
    "treatment": "По выбранной",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Три чумы",
    "aliases": [],
    "family": "three plagues",
    "kind": "event",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [
      "disease-259"
    ],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Three_Plagues",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-259",
    "index": 259,
    "name": "Three Plagues (dup)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (15)",
    "incubation": "1 день",
    "effects": "**Составное событие:** хранить как родительскую запись с подчинёнными вспышками",
    "progression": "—",
    "treatment": "—",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Три чумы",
    "aliases": [
      "Three Plagues"
    ],
    "family": "three plagues",
    "kind": "event",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Three_Plagues",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-260",
    "index": 260,
    "name": "Throat Leeches (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Проглатывание (12)",
    "incubation": "1d6 ч",
    "effects": "**Паразит в горле:** Отрав; 1 Ист; не может говорить",
    "progression": "Спасбросок в конце ПО",
    "treatment": "Медицина 12 или *Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Горловые пиявки",
    "aliases": [
      "Throat Leeches"
    ],
    "family": "throat leeches",
    "kind": "parasite",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "После отдыха"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Часы и ходы",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "tomb-of-annihilation-5e-2014",
          "status": "candidate",
          "scope": "name",
          "locator": "40",
          "evidenceUrl": "https://www.reddit.com/r/dndnext/comments/hn5hag/list_of_5e_diseases/",
          "note": "Требуется сверка печатной страницы; список использован только как указатель к названиям."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-261",
    "index": 261,
    "name": "Tube Wilt",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **древесина/ткани увядают** (помеха Телосложению); 1 Ист; только для растений/трентов",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трубчатое увядание",
    "aliases": [],
    "family": "tube wilt",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-262",
    "index": 262,
    "name": "Unidentified Disease",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Варьируется (13)",
    "incubation": "1 день",
    "effects": "**Placeholder:** Мастер выбирает механику из любого другого заражения",
    "progression": "—",
    "treatment": "—",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Неопределённая болезнь",
    "aliases": [],
    "family": "unidentified disease",
    "kind": "template",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Особое лечение"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-263",
    "index": 263,
    "name": "Vine-Blight",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **лозы прорастают** (помеха Скрытности); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "2 успеха подряд",
    "treatment": "Огонь/ *Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лозовая порча",
    "aliases": [],
    "family": "vine-blight",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-264",
    "index": 264,
    "name": "Wailing Death",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Магическая (17)",
    "incubation": "1 день",
    "effects": "Отрав; **теряет тепло** (1d6 холодового в час); 1 Ист; **сильная боль** (помеха концентрации); обычное лечение не работает",
    "progression": "3 успеха подряд",
    "treatment": "Особое лекарство (сюжет)",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Воющая смерть",
    "aliases": [],
    "family": "wailing death",
    "kind": "disease",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "neverwinter-campaign-setting-4e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "13",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Wailing_Death",
          "note": ""
        },
        {
          "bookId": "neverwinter-nights-d-d-3-0",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Wailing_Death",
          "note": "Видеоигра — самостоятельный источник сюжета, не книга правил."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-265",
    "index": 265,
    "name": "Warrior's Plague",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт с кровью (15)",
    "incubation": "1 день",
    "effects": "Отрав; **боевая ярость** (при уроне — атакует ближайшего); 1 Ист; преимущество Запугиванию",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума воинов",
    "aliases": [],
    "family": "warrior's plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "calimport-ad-d-2e",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Calimport_%28sourcebook%29",
          "note": "Историческая эпидемия упомянута в указателе книги Calimport. Страница не установлена; боевые правила каталога по этой ссылке не подтверждены."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-266",
    "index": 266,
    "name": "Wasting Plague (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (17)",
    "incubation": "1 день",
    "effects": "Отрав; **2 Ист**; максимум хитов −1d8 в день; при 0 — смерть",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чахоточная чума",
    "aliases": [
      "Wasting Plague"
    ],
    "family": "wasting plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-267",
    "index": 267,
    "name": "Whitewasting / Leprosy",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (12)",
    "incubation": "до 5 лет",
    "effects": "Отрав (медленно); **онемение конечностей** (помеха Ловкости); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "Ежемесячно",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Белая чахотка / проказа",
    "aliases": [],
    "family": "whitewasting / leprosy",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Недели и дольше",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-268",
    "index": 268,
    "name": "Wilting",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; помеха Телосложению; только для растений/грибов",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Увядание",
    "aliases": [],
    "family": "wilting",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "unresolved",
      "references": [],
      "note": "Книга не установлена. Название и смешанный исходный раздел сами по себе не подтверждают публикацию.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-269",
    "index": 269,
    "name": "Winterchill Fever (FR)",
    "sourceGroup": "AD&D / AD&D 2e / Ravenloft / Forgotten Realms (134–269)",
    "infection": "Контакт (13)",
    "incubation": "1–6 дней",
    "effects": "Отрав; **1 Ист**; на холоде — 1d6 холодового в час",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Зимняя лихорадка",
    "aliases": [
      "Winterchill Fever"
    ],
    "family": "winterchill fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "power-of-faerun-3-5e",
          "status": "bibliography",
          "scope": "lore",
          "locator": "93–94",
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Winterchill_fever",
          "note": "Библиографическая привязка лора. Смешанный исходный раздел AD&D / Forgotten Realms не подтверждает редакцию механики."
        },
        {
          "bookId": "ed-greenwood-presents-elminster-s-forgotten-realms",
          "status": "candidate",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://forgottenrealms.fandom.com/wiki/Ed_Greenwood_Presents_Elminster%27s_Forgotten_Realms",
          "note": "Упоминание в книге лора; не ссылка на отдельный статблок болезни. Для Winterchill в указателе встречается вариант Windchill — требуется уточнение имени."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-270",
    "index": 270,
    "name": "Blightburn Sickness PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт с кристаллом (15)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **1d6 некротического в час**; 1 Ист; кожа покрывается ожогами (помеха Харизме)",
    "progression": "3 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болезнь губительного ожога",
    "aliases": [
      "Blightburn Sickness"
    ],
    "family": "blightburn sickness",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "kobolds-of-golarion-pathfinder-1e",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://www.d20pfsrd.com/gamemastering/afflictions/diseases/diseases-paizo-inc/blightburn-sickness/",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-271",
    "index": 271,
    "name": "Blinding Sickness PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Питьё (16)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **Ослеплён**; 1 Ист; при 3 провалах — слепота постоянна",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепящая болезнь",
    "aliases": [
      "Blinding Sickness"
    ],
    "family": "blinding sickness",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "140",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-272",
    "index": 272,
    "name": "Bubonic Plague PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Укус/вдыхание (17)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; бубоны (помеха Телосложению); при 3 провалах — 1d6 некротического в час",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Бубонная чума",
    "aliases": [
      "Bubonic Plague"
    ],
    "family": "bubonic plague",
    "kind": "disease",
    "transmissionTags": [
      "Укус",
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "140",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-273",
    "index": 273,
    "name": "Cackle Fever PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Вдыхание (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Мудрости**; 1 Ист; при стрессе — **Недееспособен** от смеха 1 мин",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Хохочущая лихорадка",
    "aliases": [
      "Cackle Fever"
    ],
    "family": "cackle fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "140",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-274",
    "index": 274,
    "name": "Dementia Dust",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Вдыхание (14)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Интеллекту**; 1 Ист; не может использовать сложные способности; **обычное лечение не работает**",
    "progression": "1 раз в неделю",
    "treatment": "Только *Высшее восстановление*/*Heal*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Пыль безумия",
    "aliases": [],
    "family": "dementia dust",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Особое правило"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "140",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-275",
    "index": 275,
    "name": "Demon Fever PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d6 в день**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Демоническая лихорадка",
    "aliases": [
      "Demon Fever"
    ],
    "family": "demon fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "140",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-276",
    "index": 276,
    "name": "Devil Chills PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (14)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **помеха Силы**; 1 Ист; озноб (помеха концентрации)",
    "progression": "3 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дьявольский озноб",
    "aliases": [
      "Devil Chills"
    ],
    "family": "devil chills",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-277",
    "index": 277,
    "name": "Filth Fever PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (12)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **помеха Ловкости и Телосложения**; 1 Ист",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грязевая лихорадка",
    "aliases": [
      "Filth Fever"
    ],
    "family": "filth fever",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-278",
    "index": 278,
    "name": "Ghast Fever PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Укус (15)",
    "incubation": "1 день",
    "effects": "Отрав; максимум хитов −1d6 в день; при смерти — **поднимается как гаст**",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка гаста",
    "aliases": [
      "Ghast Fever"
    ],
    "family": "ghast fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "bestiary-pathfinder-1e",
          "status": "candidate",
          "scope": "creature",
          "locator": "Ghoul / Ghast",
          "evidenceUrl": "https://pathfinder.d20srd.org/bestiary/ghoul.html",
          "note": "Ghast рассматривается в связи с Ghoul Fever. Отдельное имя Ghast Fever и его механика требуют проверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-279",
    "index": 279,
    "name": "Ghoul Fever PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Укус (14)",
    "incubation": "1 день",
    "effects": "Отрав; максимум хитов −1d6 в день; при смерти — **поднимается как гуль**",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка гуля",
    "aliases": [
      "Ghoul Fever"
    ],
    "family": "ghoul fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "candidate",
      "references": [
        {
          "bookId": "bestiary-pathfinder-1e",
          "status": "candidate",
          "scope": "creature",
          "locator": "Ghoul / Ghast",
          "evidenceUrl": "https://pathfinder.d20srd.org/bestiary/ghoul.html",
          "note": "Ghast рассматривается в связи с Ghoul Fever. Отдельное имя Ghast Fever и его механика требуют проверки."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-280",
    "index": 280,
    "name": "Leprosy PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (12)",
    "incubation": "1 день",
    "effects": "Отрав; **онемение конечностей** (помеха Ловкости); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Проказа",
    "aliases": [
      "Leprosy"
    ],
    "family": "leprosy",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-281",
    "index": 281,
    "name": "Mindfire PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Вдыхание (12)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Интеллекту**; 1 Ист; в бою — *Замешательство*",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Огонь разума",
    "aliases": [
      "Mindfire"
    ],
    "family": "mindfire",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 12,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-282",
    "index": 282,
    "name": "Mummy Rot PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (20)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; максимум хитов −1d6 в день; обычные спасброски не лечат",
    "progression": "Ежедневный спасбросок",
    "treatment": "*Снятие проклятия* + *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мумиёвая гниль",
    "aliases": [
      "Mummy Rot"
    ],
    "family": "mummy rot",
    "kind": "curse",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Ежедневно"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 20,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-283",
    "index": 283,
    "name": "Mental Disease Track",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Система (—)",
    "incubation": "—",
    "effects": "**Трек:** Healthy → Carrier → Weakened → Impaired → Befuddled → Deranged → Comatose → Dead; на стадиях падают DC, доступные уровни заклинаний и способность действовать",
    "progression": "По стадиям",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трек ментальной болезни",
    "aliases": [],
    "family": "mental disease track",
    "kind": "track",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Не определён",
    "infectionDc": null,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "138–139",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": "Общие треки, а не самостоятельные болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-284",
    "index": 284,
    "name": "Physical Disease Track",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Система (—)",
    "incubation": "—",
    "effects": "**Трек:** Healthy → Carrier → Weakened → Impaired → Disabled → Bedridden → Comatose → Dead; состояния суммируются при провалах",
    "progression": "По стадиям",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трек физической болезни",
    "aliases": [],
    "family": "physical disease track",
    "kind": "track",
    "transmissionTags": [
      "Особый способ"
    ],
    "impactTags": [
      "Особые эффекты"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Не определён",
    "infectionDc": null,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Справочный материал: сначала выберите или создайте конкретную механику заражения."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "138–139",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": "Общие треки, а не самостоятельные болезни."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-285",
    "index": 285,
    "name": "Red Ache PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (15)",
    "incubation": "1d3 дня",
    "effects": "Отрав; **помеха Силы**; 1 Ист; кожа красная (помеха Харизме)",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Красная ломота",
    "aliases": [
      "Red Ache"
    ],
    "family": "red ache",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-286",
    "index": 286,
    "name": "Shakes PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (13)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости**; 1 Ист; не может совершать тонкую работу",
    "progression": "2 успеха подряд",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Трясучка",
    "aliases": [
      "Shakes"
    ],
    "family": "shakes",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 13,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-287",
    "index": 287,
    "name": "Slimy Doom PF1",
    "sourceGroup": "Pathfinder 1e (270–287)",
    "infection": "Контакт (14)",
    "incubation": "1 день",
    "effects": "Отрав; **максимум хитов −1d4 в день**; 1 Ист; при 3 провалах — постоянное истощение",
    "progression": "2 успеха подряд",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слизистая погибель",
    "aliases": [
      "Slimy Doom"
    ],
    "family": "slimy doom",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния"
    ],
    "progressionTags": [
      "Успехи подряд"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Спасброски"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "В поле прогрессии не указан интервал проверок: согласуйте его с остальным описанием."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "pathfinder-unchained-pathfinder-1e",
          "status": "confirmed",
          "scope": "rules",
          "locator": "141",
          "evidenceUrl": "https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-288",
    "index": 288,
    "name": "Blueblisters",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **синие волдыри** (помеха Харизме); 1 Ист; при вскрытии — 1d6 кислотного",
    "progression": "Стадии 1–3",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Синие волдыри",
    "aliases": [],
    "family": "blueblisters",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "ruins-of-gauntlight-pathfinder-2e",
          "status": "confirmed",
          "scope": "name",
          "locator": "44",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Pathfinder Adventure Path №163: Abomination Vaults, часть 1."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-289",
    "index": 289,
    "name": "Fungal Rot",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Вдыхание спор (16)",
    "incubation": "1 день",
    "effects": "Отрав; **грибок прорастает** (помеха Телосложению); 1 Ист; при 3-й стадии — **Обездвижен**",
    "progression": "Стадии 1–3",
    "treatment": "Огонь/ *Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грибковая гниль",
    "aliases": [],
    "family": "fungal rot",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга",
      "Особое средство"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "hands-of-the-devil-pathfinder-2e",
          "status": "confirmed",
          "scope": "name",
          "locator": "18",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Pathfinder Adventure Path №164: Abomination Vaults, часть 2."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-290",
    "index": 290,
    "name": "Ghast Fever PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Укус (17)",
    "incubation": "1 день",
    "effects": "Отрав; максимум хитов −1d6 в день; при смерти — **поднимается как гаст**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка гаста",
    "aliases": [
      "Ghast Fever"
    ],
    "family": "ghast fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "bestiary-pathfinder-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "169",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-291",
    "index": 291,
    "name": "Ghoul Fever PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Укус (15)",
    "incubation": "1 день",
    "effects": "Отрав; максимум хитов −1d6 в день; при смерти — **поднимается как гуль**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Лихорадка гуля",
    "aliases": [
      "Ghoul Fever"
    ],
    "family": "ghoul fever",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Снижение максимума хитов",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "bestiary-pathfinder-2e",
          "status": "bibliography",
          "scope": "creature",
          "locator": "168",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-292",
    "index": 292,
    "name": "Guano Fungus",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; споры в лёгких (помеха Телосложению); при 3-й стадии — **1d6 некротического в час**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Грибок гуано",
    "aliases": [],
    "family": "guano fungus",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-show-must-go-on-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": null,
          "evidenceUrl": "https://pf2.d20pfsrd.com/disease/",
          "note": "Pathfinder Adventure Path №151: Extinction Curse, часть 1."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-293",
    "index": 293,
    "name": "Scarlet Leprosy",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **алая кожа** (помеха Харизме); 1 Ист; онемение конечностей (помеха Ловкости); при 3-й стадии — **Обездвижен**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Алая проказа",
    "aliases": [],
    "family": "scarlet leprosy",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-294",
    "index": 294,
    "name": "Velstrac Tetanus",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости**; скорость −10 фт; при 3-й стадии — **Обездвижен** (мышечная ригидность)",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Столбняк вельстрака",
    "aliases": [],
    "family": "velstrac tetanus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "hands-of-the-devil-pathfinder-2e",
          "status": "confirmed",
          "scope": "name",
          "locator": "12",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Pathfinder Adventure Path №164: Abomination Vaults, часть 2."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-295",
    "index": 295,
    "name": "Waterborne Zombie Rot",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Питьё (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; при смерти — **поднимается как зомби**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление* до смерти",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Водная зомби-гниль",
    "aliases": [],
    "family": "waterborne zombie rot",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Превращение",
      "Опасный исход"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "book-of-the-dead-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "197",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": ""
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-296",
    "index": 296,
    "name": "Blackfrost",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Проклятие (27)",
    "incubation": "1 день",
    "effects": "**Проклятие:** Отрав; **4d6 холодового** на 1-й стадии; слабость к холоду; **Drained** (понижение уровня) до снятия",
    "progression": "Стадии 1–3",
    "treatment": "*Снятие проклятия*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чёрный мороз",
    "aliases": [],
    "family": "blackfrost",
    "kind": "curse",
    "transmissionTags": [
      "Магия"
    ],
    "impactTags": [
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Снятие проклятия"
    ],
    "pace": "Дни",
    "infectionDc": 27,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "dreamers-of-the-nameless-spires-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "76",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Pathfinder Adventure Path №189: Gatewalkers, часть 3."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-297",
    "index": 297,
    "name": "Blightburn Sickness PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (32)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **Drained** (понижение уровня); **Sickened**; 1d6 некротического в час; долгое ухудшение",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болезнь губительного ожога",
    "aliases": [
      "Blightburn Sickness"
    ],
    "family": "blightburn sickness",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 32,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "treasure-vault-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "45",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": ""
        },
        {
          "bookId": "treasure-vault-remastered-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "45",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Найдено также переиздание; первенство этой публикации не утверждается."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-298",
    "index": 298,
    "name": "Blinding Sickness PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Питьё/укус (23)",
    "incubation": "1 день",
    "effects": "Отрав; **Enfeebled** (помеха Силе); 1 Ист; **Ослеплён** на 2-й стадии; смерть на 3-й",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Слепящая болезнь",
    "aliases": [
      "Blinding Sickness"
    ],
    "family": "blinding sickness",
    "kind": "disease",
    "transmissionTags": [
      "Укус",
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 23,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "119",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "89",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-299",
    "index": 299,
    "name": "Bog Rot PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (15)",
    "incubation": "1 день",
    "effects": "Отрав; **ступни гниют**: скорость −5 фт; при 3-й стадии — **Обездвижен**",
    "progression": "Стадии 1–3",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Болотная гниль",
    "aliases": [
      "Bog Rot"
    ],
    "family": "bog rot",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-300",
    "index": 300,
    "name": "Bone Chill",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (20)",
    "incubation": "1 день",
    "effects": "Отрав; **Clumsy** (помеха Ловкости); 1 Ист; холод не лечится; при 3-й стадии — **Парализован**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Костяной холод",
    "aliases": [],
    "family": "bone chill",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 20,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-301",
    "index": 301,
    "name": "Brain Worms",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Укус (28)",
    "incubation": "1 день",
    "effects": "**Паразит в мозге:** Отрав; **Stupefied** (помеха Интеллекту); **Confusion** на 2-й стадии; **Без сознания** на 3-й, затем смерть",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Мозговые черви",
    "aliases": [],
    "family": "brain worms",
    "kind": "parasite",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы",
      "Опасный исход"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 28,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "119",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "89",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-302",
    "index": 302,
    "name": "Bubonic Plague PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Укус/вдыхание (17)",
    "incubation": "1 день",
    "effects": "Отрав; **Fatigued** (1 Ист, не снимается, пока болезнь активна); **Enfeebled**; **Persistent bleed** (1d6 в ход)",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Бубонная чума",
    "aliases": [
      "Bubonic Plague"
    ],
    "family": "bubonic plague",
    "kind": "disease",
    "transmissionTags": [
      "Укус",
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 17,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-303",
    "index": 303,
    "name": "Choking Death",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Вдыхание (22)",
    "incubation": "1 день",
    "effects": "Отрав; **Drained**; 1 Ист; **потеря речи** на 2-й стадии; смерть на 3-й",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Удушающая смерть",
    "aliases": [],
    "family": "choking death",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Опасный исход"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 22,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-304",
    "index": 304,
    "name": "Crimson Ooze",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **1d6 кислотного в час**; 1 Ист; тело покрывается слизью (помеха Скрытности)",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Багровая слизь",
    "aliases": [],
    "family": "crimson ooze",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "119",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "89",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-305",
    "index": 305,
    "name": "Dysentery PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Питьё (15)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; обезвоживание (помеха Телосложению); не может восстанавливать Ист от отдыха",
    "progression": "Стадии 1–3",
    "treatment": "*Малое восстановление* + вода",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Дизентерия",
    "aliases": [
      "Dysentery"
    ],
    "family": "dysentery",
    "kind": "disease",
    "transmissionTags": [
      "Вода и пища"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Малое восстановление",
      "Особое средство"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "cult-of-cinders-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "71",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Pathfinder Adventure Path №146: Age of Ashes, часть 2."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-306",
    "index": 306,
    "name": "Malaria PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Укус (16)",
    "incubation": "1d4 дня",
    "effects": "Отрав; **1 Ист**; лихорадка (помеха Телосложению); при 3-й стадии — **1d6 некротического в день**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Малярия",
    "aliases": [
      "Malaria"
    ],
    "family": "malaria",
    "kind": "disease",
    "transmissionTags": [
      "Укус"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-307",
    "index": 307,
    "name": "Medusa Plague",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (18)",
    "incubation": "1 день",
    "effects": "Отрав; **кожа каменеет** (скорость −5 фт); 1 Ист; при 3-й стадии — **Окаменел**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление* до окаменения",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Чума медузы",
    "aliases": [],
    "family": "medusa plague",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 18,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "the-medusa-plague-dragonlance",
          "status": "bibliography",
          "scope": "lore",
          "locator": null,
          "evidenceUrl": "https://dragonlance.fandom.com/wiki/The_Medusa_Plague_%28Novel%29",
          "note": "Роман Mary Kirchoff (1994), а не книга правил Pathfinder 2e. Механика окаменения в каталоге этим источником не подтверждена."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-308",
    "index": 308,
    "name": "Nightmare Fever",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Психическое (16)",
    "incubation": "1 день",
    "effects": "Отрав; **кошмары** (не может получать преимущество от отдыха); 1 Ист; при 3-й стадии — **Испуган** всего",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Кошмарная лихорадка",
    "aliases": [],
    "family": "nightmare fever",
    "kind": "disease",
    "transmissionTags": [
      "Психическое воздействие"
    ],
    "impactTags": [
      "Истощение",
      "Состояния"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "119",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-309",
    "index": 309,
    "name": "Scarlet Fever",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Вдыхание (15)",
    "incubation": "1 день",
    "effects": "Отрав; **алая сыпь** (помеха Харизме); 1 Ист; при 3-й стадии — **1d6 некротического в день**",
    "progression": "Стадии 1–3",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Алая лихорадка",
    "aliases": [],
    "family": "scarlet fever",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы",
      "Урон"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Дни",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-310",
    "index": 310,
    "name": "Sewer Haze",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Вдыхание (14)",
    "incubation": "1 день",
    "effects": "Отрав; **1 Ист**; помеха Восприятию (запах); при 3-й стадии — **Ошеломлён**",
    "progression": "Стадии 1–3",
    "treatment": "*Малое восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Канализационная дымка",
    "aliases": [],
    "family": "sewer haze",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Малое восстановление"
    ],
    "pace": "Дни",
    "infectionDc": 14,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "bibliography",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "119",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-311",
    "index": 311,
    "name": "Tetanus PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Контакт (16)",
    "incubation": "1 день",
    "effects": "Отрав; **помеха Ловкости**; скорость −10 фт; при 3-й стадии — **Обездвижен**",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Столбняк",
    "aliases": [
      "Tetanus"
    ],
    "family": "tetanus",
    "kind": "disease",
    "transmissionTags": [
      "Контакт"
    ],
    "impactTags": [
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Дни",
    "infectionDc": 16,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение.",
      "Уточните значение терминов состояний для правил вашей игры."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  },
  {
    "id": "disease-312",
    "index": 312,
    "name": "Tuberculosis PF2",
    "sourceGroup": "Pathfinder 2e / Dragonlance (288–312)",
    "infection": "Вдыхание (15)",
    "incubation": "1d4 нед.",
    "effects": "Отрав; **максимум хитов −1d6 в месяц**; 1 Ист; кашель (помеха Скрытности)",
    "progression": "Стадии 1–3",
    "treatment": "*Высшее восстановление*",
    "status": "Авторская адаптация; официальный источник и лор не подтверждены",
    "nameRu": "Туберкулёз",
    "aliases": [
      "Tuberculosis"
    ],
    "family": "tuberculosis",
    "kind": "disease",
    "transmissionTags": [
      "Воздух и споры"
    ],
    "impactTags": [
      "Истощение",
      "Снижение максимума хитов",
      "Состояния",
      "Модификаторы"
    ],
    "progressionTags": [
      "Стадии"
    ],
    "treatmentTags": [
      "Восстановление высшего круга"
    ],
    "pace": "Недели и дольше",
    "infectionDc": 15,
    "relatedIds": [],
    "readiness": "review",
    "questions": [
      "Требуется решение мастера о развитии болезни и последствиях проверок; доступно ручное ведение."
    ],
    "mechanics": {
      "mode": "manual",
      "trigger": "manual",
      "intervalMinutes": null,
      "dc": null,
      "target": 3,
      "failureHpDice": null,
      "effectIntervalMinutes": null,
      "effectDice": null,
      "effectLabel": ""
    },
    "sourceIndex": {
      "status": "confirmed",
      "references": [
        {
          "bookId": "gamemastery-guide-pathfinder-2e",
          "status": "bibliography",
          "scope": "name",
          "locator": "118",
          "evidenceUrl": "https://pathfinder2e.org/browse/afflictions/index.html",
          "note": "Книжное название и страница по SRD-указателю. Механика авторской адаптации отличается и не сверена."
        },
        {
          "bookId": "gm-core-pathfinder-2e-remaster",
          "status": "confirmed",
          "scope": "name",
          "locator": "88",
          "evidenceUrl": "https://2e.aonprd.com/Diseases.aspx",
          "note": "Также найдено переиздание названия в Remaster. Это не доказывает, что исходная адаптация взята из этого переиздания."
        }
      ],
      "note": "Установлено присутствие названия или темы в источнике. Это не подтверждает происхождение и точность авторской механики каталога.",
      "checkedOn": "2026-10-31"
    }
  }
];

export const diseaseEntries: DiseaseEntry[] = applyReviewedDiseaseConversions(importedDiseaseEntries);
