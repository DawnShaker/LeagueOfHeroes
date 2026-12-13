import type { AbilityDiseaseProfile, AbilityLossDialect, DiseaseAbility, DiseaseDcConversion } from '../../types/diseases/disease';
import type { ReviewedOverride } from './diseaseConversions';
import { referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';
import { DISEASE_SUPPLEMENT_VERSION } from './diseaseConversionRules.ts';

export const DISEASE_ABILITY_CONVERSION_VERSION = 'disease-2024-2026-12-12-v2';
type Family = 'blindingsickness' | 'cacklefever' | 'demonfever' | 'devilchills' | 'filthfever' | 'mindfire' | 'mummyrot' | 'redache' | 'shakes' | 'slimydoom' | 'bubonicplague' | 'leprosy' | 'ghoul' | 'blightburn';
interface OriginalSpec {
    name: string;
    dc: number;
    progressionDc?: number;
    infection: 'ingested' | 'inhaled' | 'injury' | 'contact' | 'injury/inhaled' | 'contact/inhaled/injury' | 'bite';
    incubation: string;
    damage: { ability: DiseaseAbility; dice: string }[];
    cure: 2 | 3 | null;
    intervalMinutes?: number;
    drain?: DiseaseAbility;
    blind?: boolean;
    fatigue?: boolean;
}
// Individually checked source values. The 3.0 and PF1 exceptions are explicit below.
const families: Record<Family, OriginalSpec> = {
    blindingsickness: { name: 'Blinding Sickness', dc: 16, infection: 'ingested', incubation: '1d3 дня', damage: [{ ability: 'str', dice: '1d4' }], cure: 2, blind: true },
    cacklefever: { name: 'Cackle Fever', dc: 16, infection: 'inhaled', incubation: '1 день', damage: [{ ability: 'wis', dice: '1d6' }], cure: 2 },
    demonfever: { name: 'Demon Fever', dc: 18, infection: 'injury', incubation: '1 день', damage: [{ ability: 'con', dice: '1d6' }], cure: 2, drain: 'con' },
    devilchills: { name: 'Devil Chills', dc: 14, infection: 'injury', incubation: '1d4 дня', damage: [{ ability: 'str', dice: '1d4' }], cure: 3 },
    filthfever: { name: 'Filth Fever', dc: 12, infection: 'injury', incubation: '1d3 дня', damage: [{ ability: 'dex', dice: '1d3' }, { ability: 'con', dice: '1d3' }], cure: 2 },
    mindfire: { name: 'Mindfire', dc: 12, infection: 'inhaled', incubation: '1 день', damage: [{ ability: 'int', dice: '1d4' }], cure: 2 },
    mummyrot: { name: 'Mummy Rot', dc: 20, infection: 'contact', incubation: '1 день', damage: [{ ability: 'con', dice: '1d6' }], cure: null },
    redache: { name: 'Red Ache', dc: 15, infection: 'injury', incubation: '1d3 дня', damage: [{ ability: 'str', dice: '1d6' }], cure: 2 },
    shakes: { name: 'Shakes', dc: 13, infection: 'contact', incubation: '1 день', damage: [{ ability: 'dex', dice: '1d8' }], cure: 2 },
    slimydoom: { name: 'Slimy Doom', dc: 14, infection: 'contact', incubation: '1 день', damage: [{ ability: 'con', dice: '1d4' }], cure: 2, drain: 'con' },
    bubonicplague: { name: 'Bubonic Plague', dc: 17, infection: 'injury/inhaled', incubation: '1 день', damage: [{ ability: 'con', dice: '1d4' }, { ability: 'cha', dice: '1' }], cure: 2, fatigue: true },
    leprosy: { name: 'Leprosy', dc: 12, progressionDc: 20, infection: 'contact/inhaled/injury', incubation: '2d4 нед.', damage: [{ ability: 'cha', dice: '1d2' }], cure: 2, intervalMinutes: 10080 },
    blightburn: { name: 'Blightburn Sickness', dc: 22, infection: 'contact', incubation: '1 день', damage: [{ ability: 'con', dice: '1d6' }, { ability: 'cha', dice: '1d6' }], cure: 2 },
    ghoul: { name: 'Ghoul Fever', dc: 13, infection: 'bite', incubation: '1 день', damage: [{ ability: 'con', dice: '1d3' }, { ability: 'dex', dice: '1d3' }], cure: 2 },
};
const attributes: Record<DiseaseAbility, string> = { str: 'Силы', dex: 'Ловкости', con: 'Телосложения', int: 'Интеллекта', wis: 'Мудрости', cha: 'Харизмы' };
const vectors: Record<OriginalSpec['infection'], string> = {
    ingested: 'Проглатывание заражённой пищи или воды', inhaled: 'Вдыхание заражённого материала',
    injury: 'Заражённая рана', contact: 'Контакт с заражённым материалом',
    'injury/inhaled': 'Заражённая рана или вдыхание заражённого материала',
    'contact/inhaled/injury': 'Контакт, вдыхание или заражённая рана', bite: 'Укус носителя ghoul fever',
};
const calibration = (purpose: string, sourceDc: number): DiseaseDcConversion => ({
    purpose, sourceDc, targetDc: referenceDiseaseDc(sourceDc, 6, 5), method: 'reference-profile', sourceBonus: 6, targetBonus: 5,
    note: 'Эталон 3.x/PF1: герой 3-го уровня с хорошим Fortitude +3 и Телосложением +3, итого +6. Целевой герой с Бонусом мастерства +2 и Телосложением +3 имеет +5. Вычитается разница 1, а не применяется универсальное деление старой Сл. Проверки используют текущий бонус; в 2024 нет общего автоуспеха/провала на 20/1, поэтому крайние шансы могут отличаться. Это выбранные профили, не все классы и уровни.',
});

function makeConversion(index: number, family: Family, edition: '3.0' | '3.5' | 'PF1'): [string, ReviewedOverride] {
    const dialect: AbilityLossDialect = edition === 'PF1' ? 'pf1' : 'dnd3';
    const spec: OriginalSpec = structuredClone(families[family]);
    const ghast = index === 278;
    const blightburn = family === 'blightburn';
    if (ghast) spec.dc += 2; // Bestiary, advanced creature template
    if (edition === '3.0' && family === 'demonfever') spec.damage = [{ ability: 'con', dice: '1d8' }];
    if (edition === 'PF1' && family === 'mummyrot') {
        spec.dc = 16; spec.infection = 'injury'; spec.incubation = '1 мин.';
        spec.damage = [{ ability: 'con', dice: '1d6' }, { ability: 'cha', dice: '1d6' }];
    }
    const infectionDc = referenceDiseaseDc(spec.dc, 6, 5);
    const progressionDc = referenceDiseaseDc(spec.progressionDc ?? spec.dc, 6, 5);
    const interval = spec.intervalMinutes ?? 1440;
    const period = interval === 10080 ? '7 суток' : '24 часа';
    const pairedCure = edition === 'PF1' && family === 'mummyrot';
    const sourceId = edition === 'PF1' ? family === 'ghoul' ? 'pf1-ghoul' : `pf1-base-${family}` : `${edition === '3.0' ? '30' : '35'}-${family}`;
    const source = {
        id: sourceId,
        edition: edition === 'PF1' ? family === 'ghoul' ? 'PF1 Bestiary' : 'PF1 Core Rulebook, стандартные болезни' : `D&D ${edition}${edition === '3.0' ? ', DMG (OCR)' : ', SRD'}`,
        url: edition === 'PF1' ? family === 'ghoul' ? 'https://legacy.aonprd.com/bestiary/ghoul.html' : 'https://pathfinder.d20srd.org/coreRulebook/glossary.html' : edition === '3.0' ? 'https://pdfcoffee.com/dungeon-masterx27s-guide-30-ocr-er-pdf-free.html' : 'https://www.d20srd.org/srd/specialAbilities.htm#disease',
        locator: edition === 'PF1' ? family === 'ghoul' ? 'Bestiary → Ghoul → Disease' : `Glossary → Afflictions → ${family === 'mummyrot' ? 'Curses' : 'Diseases'} → ${spec.name}` : edition === '3.0' ? 'DMG 3.0, раздел Disease, с. 74–75, таблица 3–14' : `Special Abilities → Disease → Table: Diseases → ${spec.name}`,
        summary: `${spec.name}: заражение ${spec.infection}; Fortitude DC ${spec.dc}${spec.progressionDc ? `, для развития DC ${spec.progressionDc}` : ''}; инкубация ${spec.incubation}; период ${period}; ${spec.damage.map(d => `${d.dice} ${d.ability.toUpperCase()}`).join(' и ')}. ${spec.cure ? `Для излечения ${spec.cure} успеха подряд.` : pairedCure ? 'Remove curse и remove disease в пределах 1 минуты друг от друга.' : 'Успехи предотвращают потери, но излечивает только магия.'}${spec.blind ? ` После ${edition === 'PF1' ? 'более 2' : '2 и более'} пунктов повреждения Силы дополнительный Fortitude; провал — постоянная слепота.` : ''}${spec.drain ? ' Дополнительный Fortitude при повреждении: 1 пункт становится drain вместо damage.' : ''}${spec.fatigue ? ' Дополнительно fatigued.' : ''}${family === 'ghoul' ? ' Умерший от болезни гуманоид в ближайшую полночь становится ghoul, при 4+ HD — ghast; прежнему гулю не подчиняется.' : ''}`,
    };
    if (blightburn) Object.assign(source, {
        id: 'pf1-blightburn', edition: 'PF1, Kobolds of Golarion',
        url: 'https://www.d20pfsrd.com/gamemastering/afflictions/diseases/diseases-paizo-inc/blightburn-sickness/',
        locator: 'Kobolds of Golarion, с. 29, Blightburn Sickness и версия d20PFSRD',
        summary: 'Контакт в пределах 60 футов, кроме защиты свинцом, футом камня или силовым эффектом. Fortitude 22. В книге для Frequency указано 1/day. В d20PFSRD добавлена строка Onset с тем же значением 1/day. По 1к6 повреждения Телосложения и Харизмы, два успеха подряд.',
    });
    if (ghast) {
        source.locator = 'Bestiary, Ghoul → Ghast и Monster Advancement → Advanced Creature';
        source.summary = 'Гаст использует Ghoul Fever обычного гуля с шаблоном Advanced (+2 к Сл 13). ' + source.summary;
    }
    const abilityLoss: AbilityDiseaseProfile = {
        dialect, damage: spec.damage, infectionDc, progressionDc, intervalMinutes: interval,
        onsetEffect: dialect === 'dnd3' ? 'automatic-damage' : 'saving-throw', cureSuccesses: spec.cure,
        cureMagic: pairedCure ? 'paired-curse-and-disease' : 'restoration',
        ...(spec.blind ? { blindnessThreshold: edition === 'PF1' ? 3 as const : 2 as const } : {}),
        ...(spec.drain ? { drainOnSecondaryFailure: spec.drain } : {}),
        ...(spec.fatigue ? { fatigue: true } : {}),
        ...(family === 'ghoul' ? { ghoulAfterDeath: true } : {}),
    };
    const typeOfLoss = dialect === 'dnd3' ? 'временное снижение значения' : 'временное повреждение по счётчику PF1';
    const effects = [
        `**При каждом приступе:** ${spec.damage.map(d => `${d.dice} ${attributes[d.ability]}`).join(' и ')}; ${typeOfLoss}. Кубы разных характеристик бросаются отдельно. Это не обычный урон хитам и не уровень Истощения. Последствия Телосложения для максимума и текущих хитов считаются отдельно по приложенному правилу.`,
        ...(spec.blind ? [`Если фактически применено ${edition === 'PF1' ? '3 и более' : '2 и более'} пунктов повреждения Силы за один приступ, сделайте дополнительный спасбросок Телосложения Сл ${progressionDc}. Провал даёт состояние «Ослеплённый» без естественного окончания. Дополнительный бросок не влияет на серию выздоровления. Прекращение инфекции не снимает эту слепоту; её можно снять соответствующим эффектом «Малого восстановления» 2024.`] : []),
        ...(spec.drain ? [`Сначала примените весь приступ как временное повреждение ${attributes[spec.drain]}. Если носитель жив, определите уже изменившийся бонус Телосложения и сделайте дополнительный спасбросок Сл ${progressionDc}. При провале 1 из только что применённых временных пунктов переводится в стойкий drain, а не добавляется сверху. Остальные пункты временные; общее количество не меняется. Стойкая потеря не восстанавливается отдыхом и не означает потерю уровня.`] : []),
        ...(spec.fatigue ? ['Каждый провальный приступ также даёт Утомлённость по специальному правилу ниже; она не складывается сама с собой и не штрафует спасброски Телосложения.'] : []),
        ...(family === 'ghoul' ? ['**После смерти:** гуманоид, умерший непосредственно от этой болезни, в ближайшую полночь оживает как Гуль 2024; если до смерти имел не менее 4 Костей Хитов — как Гаст 2024. Прежние классовые способности не переносятся; новый мертвец не подчиняется прежнему гулю. Блоки 2024 — выбранные аналоги, не точные статблоки PF1. Излечение не воскрешает уже погибшего.'] : []),
    ].join('\n');
    const progression = [
        dialect === 'dnd3'
            ? `По окончании инкубации сразу примените один приступ без дополнительного спасброска. Первая проверка развития — через ${period} после него.`
            : `По окончании инкубации сделайте первую проверку Телосложения Сл ${progressionDc}; приступ только при провале. Следующая проверка — через ${period}.`,
        `Затем каждые ${period} — спасбросок Телосложения Сл ${progressionDc}. Успех предотвращает приступ${spec.cure ? `; ${spec.cure} успеха подряд прекращают инфекцию` : ', но не прекращает инфекцию: нужно указанное магическое лечение'}. Провал вызывает приступ${spec.cure ? ' и обнуляет серию' : ''}. Броски заражения и осложнений не считаются успехами серии.`,
        dialect === 'dnd3' ? 'После Продолжительного отдыха возможно суточное восстановление 1 временного пункта в каждой характеристике даже во время инфекции.' : 'До прекращения инфекции естественное восстановление вызванного ею повреждения запрещено; после неё восстанавливается по 1 временному пункту каждой характеристики за сутки после отдыха.',
        'Излечение не обнуляет накопленные потери. Изменение Телосложения меняет бонус последующих проверок; повторный отдых не создаёт лишнего спасброска.',
    ].join(' ');
    const treatment = pairedCure
        ? 'Для прекращения инфекции нужны «Снятие проклятия» и специальное применение «Малого восстановления» для прекращения инфекции в пределах 1 минуты друг от друга, в любом порядке. Одно без другого инфекцию не прекращает. «Высшее восстановление» может заменить одну половину пары, выбрав соответствующий эффект; одно применение не заменяет обе. Восстановление характеристик — отдельный выбор лечения.'
        : `${spec.cure ? `Естественное выздоровление после ${spec.cure} последовательных успешных проверок развития либо ` : 'Успехи не излечивают; требуется ' }специальное применение «Малого восстановления» или «Высшего восстановления» для прекращения инфекции. Другой выбор того же заклинания может восстановить характеристику, но не одновременно завершить болезнь. Стойкий drain снимается «Высшим восстановлением» для одной выбранной характеристики.`;
    const dc = [calibration('Заражение', spec.dc), calibration('Развитие и осложнения', spec.progressionDc ?? spec.dc)];
    const changes = [
        ...(blightburn ? ['В оригинале указан интервал между проверками, отдельного срока Onset нет. Для игры принята инкубация 24 часа до первой проверки. Это допущение проекта.'] : []),
        ...(ghast ? ['Исходная болезнь та же, что у гуля. Сл 15 рассчитана по шаблону гаста. Кости повреждения не изменены.'] : []),
        'Заражение, окончание инкубации, развитие, осложнения и восстановление характеристик разделены. Необоснованные состояния и автоматическое превращение повреждения в урон хитам из прежней адаптации не используются.',
        dialect === 'dnd3' ? 'Сохранено восстановление временных потерь во время болезни; по окончании инкубации первый приступ без нового спасброска, как в общих правилах 3.x.' : blightburn ? 'Использовано стандартное правило повреждений PF1. При бонусе +0 Сл 21 без помощи недостижима.' : 'Выбран стандартный вариант PF1 Core/Bestiary. Трек Unchained не накладывается на ability damage. Сохранены отдельный счётчик повреждения, полные пары пунктов для штрафа и запрет естественного восстановления до излечения.',
        'Сл калибрована по выбранным бонусам +6 → +5; способности и последствия определены для статистик 2024. Объём потерь и пороги осложнений сохранены, а не скрыто заменены Истощением.',
        'Лечение инфекции и восстановление одной характеристики — разные применения. В этой конверсии возврат максимума хитов после восстановления Телосложения сам по себе не лечит текущие хиты.',
        ...(edition === '3.0' ? ['Источник 3.0 проверен по OCR; номер печатной страницы не установлен. Данные не объявлены версией 3.5.'] : []),
        ...(family === 'demonfever' ? [`Сохранён именно этот вариант Demon Fever: ${edition === '3.0' ? '1d8' : '1d6'} Телосложения. Дополнительный провал заменяет один пункт стойким, не добавляет его.`] : []),
        ...(family === 'mummyrot' ? [edition === 'PF1' ? 'Сохранены две поражаемые характеристики, минутная инкубация и парное лечение PF1.' : 'Выбрана общая таблица болезней с DC 20 и 1d6 Con; свойства удара конкретной мумии или версии 5e не подмешаны.'] : []),
        ...(family === 'leprosy' ? ['Сохранены разные Сл заражения и развития (12/20), недельный интервал и 2d4 недели инкубации.'] : []),
    ];
    return [`disease-${String(index).padStart(3, '0')}`, {
        version: ghast || blightburn ? DISEASE_SUPPLEMENT_VERSION : DISEASE_ABILITY_CONVERSION_VERSION, source, changes, ruleIds: [dialect === 'dnd3' ? 'ability-loss-3x' : 'ability-damage-pf1', 'ability-hp', dialect === 'dnd3' ? 'ability-recovery-3x' : 'ability-recovery-pf1', 'ability-treatment', 'ability-disease-checks', 'ability-disease-care', ...(spec.fatigue ? ['ability-fatigue'] : [])],
        dc, abilityLoss, infection: `${blightburn ? 'В пределах 60 футов от кристалла губительного ожога контакт автоматический. Лист свинца, слой камня толщиной 1 фут или силовой барьер блокируют воздействие. При контакте' : ghast ? 'Укус гаста, передающий лихорадку гуля' : vectors[spec.infection]}; немедленный спасбросок Телосложения Сл ${infectionDc}. Успех предотвращает заражение, провал начинает инкубацию.`, incubation: spec.incubation,
        effects, progression, treatment, infectionDc, impactTags: ['Повреждение характеристик', 'Модификаторы', ...(spec.damage.some(d => d.ability === 'con') ? ['Снижение максимума хитов', 'Смерть'] : ['Состояния']), ...(spec.drain ? ['Стойкие последствия'] : []), ...(spec.blind ? ['Слепота'] : []), ...(spec.fatigue ? ['Утомлённость'] : []), ...(pairedCure ? ['Проклятие'] : []), ...(family === 'ghoul' ? ['Превращение'] : [])],
        progressionTags: [interval === 10080 ? 'Еженедельно' : 'Ежедневно', ...(spec.cure ? ['Успехи подряд'] : [])],
        treatmentTags: ['Малое восстановление', 'Восстановление высшего круга', 'Медицина', ...(spec.cure ? ['Спасброски'] : []), ...(pairedCure ? ['Снятие проклятия'] : [])],
        transmissionTags: [...(spec.infection.includes('inhaled') ? ['Воздух и споры'] : []), ...(spec.infection === 'ingested' ? ['Вода и пища'] : []), ...(spec.infection.includes('injury') || spec.infection === 'bite' ? ['Рана или укус'] : []), ...(spec.infection.includes('contact') ? ['Контакт'] : [])],
        pace: spec.incubation.includes('нед') ? 'Недели и дольше' : spec.incubation.includes('мин') ? 'Часы и ходы' : 'Дни',
        questions: ['Повреждение характеристик, стойкие потери, осложнения и восстановление ведутся вручную в заметках и журнале. Этот профиль не меняет лист героя и не пересчитывает его спасброски автоматически. Применяйте состояние нуля и последствия Телосложения по правилам карточки.'],
    }];
}

const coreFamilies: Family[] = ['blindingsickness', 'cacklefever', 'demonfever', 'devilchills', 'filthfever', 'mindfire', 'mummyrot', 'redache', 'shakes', 'slimydoom'];
const threeFive = [97, 99, 101, 102, 105, 113, 115, 117, 118, 119];
const threeZero = [124, 125, 126, 127, 128, 129, 130, 131, 132, 133];
const pfOne: [number, Family][] = [[270, 'blightburn'], [271, 'blindingsickness'], [272, 'bubonicplague'], [273, 'cacklefever'], [275, 'demonfever'], [276, 'devilchills'], [277, 'filthfever'], [278, 'ghoul'], [279, 'ghoul'], [280, 'leprosy'], [281, 'mindfire'], [282, 'mummyrot'], [285, 'redache'], [286, 'shakes'], [287, 'slimydoom']];

export const abilityDiseaseConversions: Record<string, ReviewedOverride> = Object.fromEntries([
    ...coreFamilies.map((family, i) => makeConversion(threeFive[i], family, '3.5')),
    ...coreFamilies.map((family, i) => makeConversion(threeZero[i], family, '3.0')),
    ...pfOne.map(([index, family]) => makeConversion(index, family, 'PF1')),
]);
