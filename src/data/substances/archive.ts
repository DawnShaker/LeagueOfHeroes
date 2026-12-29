// Полный исторический набор для воспроизведения сравнения. Страница этот модуль не импортирует.
import { sourceRows } from './catalog.ts';
import { collectFamilies, type RecordRow } from './history.ts';
import { pathfinder } from './pathfinder.ts';
import { pathfinderExtras } from './pathfinderExtras.ts';
import { pathfinderTwo } from './pathfinderTwo.ts';

const pathfinderAntidotes: RecordRow[] = [
  ...([
    ['pf1', 'Ultimate Equipment · Alchemical Remedies', 'https://www.legacy.aonprd.com/ultimateEquipment/gear/alchemicalRemedies.html'],
  ] as const).map(([edition, title, url]): RecordRow => ({
    id: 'antitoxin', name: 'Противоядие', english: 'Antitoxin', edition, title, url,
    group: 'Защита', price: '50 зм', summary: 'Защита от яда на час',
    effect: 'На час даёт алхимический бонус +5 к спасброскам Стойкости против яда.',
    risk: 'Само по себе не прекращает уже действующее отравление.',
  })),
  ...([
    ['pf2', 'Core Rulebook · с. 546'],
    ['pf2r', 'Player Core 2 · с. 286 и GM Core · с. 245–246'],
  ] as const).map(([edition, title]): RecordRow => ({
    id: 'antitoxin', name: 'Противоядие', english: 'Antidote', edition, title,
    group: 'Защита', price: 'от 3 зм', summary: 'Защита от ядов на 6 часов',
    effect: 'Предметный бонус к Стойкости против ядов на 6 часов. На 1-м уровне +2 за 3 зм, на 6-м +3 за 35 зм, на 10-м +4 за 160 зм.',
    risk: 'Высшая версия 14-го уровня за 675 зм даёт +4 и немедленный спасбросок против одного действующего яда уровня 14 или ниже.',
  })),
];

export const archivedSurvey = collectFamilies([
  ...sourceRows, ...pathfinderAntidotes, ...pathfinder, ...pathfinderExtras, ...pathfinderTwo,
]);
export const surveyVersions = archivedSurvey.flatMap(item=>item.versions);
