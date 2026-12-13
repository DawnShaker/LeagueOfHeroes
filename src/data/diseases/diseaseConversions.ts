import type { DiseaseConversion, DiseaseDcConversion, DiseaseEntry, DiseaseTextFields } from '../../types/diseases/disease';
import { pf2AuthorDiseaseDc, referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';
import { abilityDiseaseConversions } from './diseaseAbilityConversions.ts';
import { unchainedPrimaryConversions } from './diseaseUnchainedConversions.ts';
import { vileDiseaseConversions } from './diseaseVileConversions.ts';
import { fourELevelConversions } from './diseaseFourELevelConversions.ts';
import { fourEFormulaConversions } from './diseaseFourEFormulaConversions.ts';
import { fourEFixedConversions, fortitudeAttack, fourEThresholds, fourEExposure, original4e } from './diseaseFourEFixedConversions.ts';
import { fourETracks } from './diseaseFourETracks.ts';
import { fourESpecial } from './diseaseFourESpecial.ts';
import { pf2StageConversions } from './diseasePf2Stages.ts';
import { DISEASE_SUPPLEMENT_VERSION } from './diseaseConversionRules.ts';
import { contagionConversions } from './diseaseContagion.ts';
import { fiveELegacyConversions } from './diseaseFiveELegacy.ts';
import { fiveECompletion } from './diseaseFiveECompletion.ts';
import { realmsConversions } from './diseaseRealms.ts';
import { classicConversions } from './diseaseClassic.ts';
import { settingConversions } from './diseaseSettings.ts';
import { reviewDiseaseCitations } from './diseaseCitations.ts';
import { indexConversions } from './diseaseIndexReview.ts';
import { loreConversions } from './diseaseLoreReview.ts';
import { DISEASE_EVIDENCE_VERSION, DISEASE_BALANCE_VERSION, DISEASE_LORE_VERSION, DISEASE_FIVE_E_REVIEW_VERSION, DISEASE_PATHFINDER_VERSION, DISEASE_LEGACY_REVIEW_VERSION, DISEASE_FOUR_E_REVIEW_VERSION, DISEASE_AUDIT_VERSION, DISEASE_SOURCE_VERSION, DISEASE_INDEX_VERSION, DISEASE_SETTINGS_VERSION } from './diseaseConversionRules.ts';

export const DISEASE_CONVERSION_VERSION = 'disease-2024-2026-12-12-v1';
export const LATEST_DISEASE_CONVERSION_VERSION = DISEASE_EVIDENCE_VERSION;
export type ReviewedOverride = Pick<DiseaseEntry, 'infection' | 'incubation' | 'effects' | 'progression' | 'treatment' | 'infectionDc' | 'impactTags' | 'progressionTags' | 'treatmentTags' | 'pace'> & {
    source: DiseaseConversion['source'];
    changes: string[];
    ruleIds: string[];
    dc: DiseaseDcConversion[];
    version?: string;
    initialStage?: number;
    mechanics?: DiseaseEntry['mechanics'];
    family?: string;
    kind?: DiseaseEntry['kind'];
    abilityLoss?: DiseaseConversion['abilityLoss'];
    variantId?: string;
    track?: DiseaseConversion['track'];
    fourELevel?: DiseaseConversion['fourELevel'];
    questions?: string[];
    transmissionTags?: string[];
    sourceIndex?: DiseaseEntry['sourceIndex'];
    name?: string;
};

const magicCure = '«Высшее восстановление» может прекратить эту болезнь по специальному правилу конверсии. Потерянные текущие хиты и смерть этим не отменяются.';
const brainWormsDraftDc = pf2AuthorDiseaseDc(11, 28);
const blightburnDraftDc = pf2AuthorDiseaseDc(15, 32);
// Explicit disease-save profiles supersede the creature calculator's drafts.
const brainWormsDc = referenceDiseaseDc(28, 21, 5);
function blightburnEffects(third: string, fourth: string): string {
    return `**Стадия 1 (1 день):** Истощение жизненной силы 1.\n**Стадия 2 (1 день):** Истощение жизненной силы 1 и Тошнота 1.\n**Стадия 3 (${third}):** значения обоих эффектов 2.\n**Стадия 4 (${fourth}):** значения обоих эффектов 3.\n**Стадия 5 (1 год):** значение Истощения жизненной силы повышается на 1, в том числе при повторном применении этой стадии; прежняя Тошнота сохраняется. Эти два эффекта не уменьшаются от отдыха, снижения стадии или естественного окончания болезни: сохраняйте наибольшие полученные значения до магического лечения. Уровни персонажа не теряются; отдельного почасового некротического урона нет.`;
}
const blightburnDc = referenceDiseaseDc(32, 25, 5);

// Only individually reviewed entries are overridden. Imported source rows stay intact.
export const reviewedDiseaseConversions: Record<string, ReviewedOverride> = {
    ...contagionConversions,
    ...fiveELegacyConversions,
    ...indexConversions,
    ...settingConversions,
    ...loreConversions,
    ...classicConversions,
    ...fiveECompletion,
    ...realmsConversions,
    'disease-108': {
        version: DISEASE_SUPPLEMENT_VERSION,
        source: {
            id: '35-haunting-conscience', edition: 'D&D 3.5', locator: 'Book of Exalted Deeds, с. 35, табл. 3–3 и с. 89, Affliction',
            url: 'https://ardaf.neocities.org/ddbooks/bookofexalteddeeds.pdf#page=35',
            summary: 'Сверхъестественный недуг злых существ. Вдыхание, Fortitude 16, инкубация 1к3 дня, повреждение Мудрости 1к4 плюс бонус Харизмы и надбавка за тип цели. Заклинание Affliction пропускает инкубацию и задаёт начальную Сл заклинателя. Магическое снятие требует проверки уровня заклинателя.',
        },
        infection: 'Действует только на существ злого мировоззрения. При вдыхании в осквернённом злом существом святилище — спасбросок Телосложения Сл 15. Вариант заклинания Affliction при касании использует Сл заклинателя и сразу вызывает приступ при провале. В таком случае отметьте окончание инкубации сразу.',
        incubation: '1d3 дня', infectionDc: 15,
        effects: 'Носителя мучают воспоминания о злодеяниях. При приступе временно снизьте Мудрость на 1к4 плюс положительный модификатор Харизмы носителя. Добавьте 1 для Элементаля или Нежити, 2 для Исчадия, Небожителя или жреца злого божества. Учитывайте только наибольшую надбавку. При Мудрости 0 носитель Без сознания.',
        progression: 'Первый приступ в конце инкубации без спасброска. Через каждые следующие 24 часа спасбросок Телосложения Сл 15. При провале примените приступ и обнулите серию. Два успеха подряд прекращают недуг. Начальный бросок в серию не входит.',
        treatment: 'Для магического снятия «Малым восстановлением» или «Высшим восстановлением» заклинатель дополнительно делает проверку своей заклинательной характеристики с Бонусом мастерства против Сл 15. При провале заклинание потрачено без снятия недуга. Прекращение недуга не возвращает потерянную Мудрость мгновенно.',
        ruleIds: ['ability-loss-3x', 'ability-recovery-3x'],
        dc: [{ purpose: 'Вдыхание и развитие', sourceDc: 16, targetDc: referenceDiseaseDc(16, 6, 5), sourceBonus: 6, targetBonus: 5, method: 'reference-profile', note: 'Fortitude +6 в 3.5 соответствует спасброску Телосложения +5. Для проверки снятия принята та же целевая Сл.' }],
        changes: ['Сцену в святилище определяет мастер. Для Outsider выбраны Исчадия и Небожители. Бонус Харизмы не ниже нуля. Сроки повторных проверок и серия успехов перенесены из общих правил болезней 3.5. Проверка снятия заменяет бросок уровня заклинателя.'],
        impactTags: ['Повреждение характеристик', 'Модификаторы', 'Состояния'], transmissionTags: ['Магия', 'Воздух и споры'],
        progressionTags: ['Ежедневно', 'Успехи подряд'], treatmentTags: ['Спасброски', 'Особый способ', 'Малое восстановление', 'Восстановление высшего круга'], pace: 'Дни',
    },
    'disease-028': {
        version: DISEASE_FOUR_E_REVIEW_VERSION,
        source: original4e(14, 'brain-fluke', 'Forgotten Realms Campaign Guide, с. 103',
            'Уровень 12. Вода джунглей с паразитом. Атака +17 против Fortitude. После extended rest: ≤21 — хуже, 22–26 — без изменений, ≥27 — лучше; проверки на стадиях 1–2. Стадия 1: vulnerable 5 psychic и −2 Will до излечения. Стадия 2: два успешных saving throws для окончания допускающего их charm/fear. Стадия 3: контроль паразита, смерть через две недели.'),
        infection: 'При питье заражённой воды в джунглях сделайте спасбросок Телосложения Сл 20. Провал начинает стадию 1.',
        incubation: 'Мгновенно', infectionDc: 20,
        effects: '**Стадия 1:** усиление психического урона +5; штраф недуга −2 к спасброскам Интеллекта, Мудрости и Харизмы. Оба эффекта сохраняются до излечения, включая более поздние стадии.\n**Стадия 2:** когда эффект Очарования или Испуга допускает спасброски для своего окончания, требуются два успешных спасброска за время этого эффекта, не обязательно подряд. Первый успех сам по себе эффект не прекращает. Иные способы прекращения и исходная предельная длительность сохраняются.\n**Стадия 3:** паразит управляет действиями и перемещением носителя; обычно заставляет есть и отдыхать. Это особое управление болезни; иммунитет к Очарованию блокирует управление, но не размножение паразита. Через 14 суток на этой стадии потомство убивает носителя. Лечение до истечения срока предотвращает этот исход.',
        progression: 'Правило двух порогов: после Продолжительного отдыха на стадии 1 или 2 — спасбросок Телосложения. Ниже 13: стадия +1; 13–17: без изменений; 18+: стадия −1. На стадии 3 естественные проверки прекращаются. При переходе на стадию 0 болезнь и её особые ограничения заканчиваются.',
        treatment: `Естественное выздоровление при достижении стадии 0 либо специальное магическое лечение. ${magicCure}`,
        impactTags: ['Паразиты', 'Модификаторы', 'Контроль', 'Смерть'], progressionTags: ['Стадии', 'После отдыха'],
        treatmentTags: ['Спасброски', 'Медицина', 'Восстановление высшего круга'], pace: 'Часы и ходы',
        ruleIds: ['flat-damage', '4e-stages', '4e-defenses', 'restoration'],
        dc: [fortitudeAttack(17, 24), ...fourEThresholds(12, 22, 27)],
        changes: ['Восстановлены психический тип усиления, штраф к ментальным спасброскам, контроль и срок гибели. Прежние Истощение и помеха Интеллекту убраны.', 'Условия заражения взяты из описания местности и таблицы. Сл 20 рассчитана для героя с бонусом +5 при выбранной защите 24.', 'Переходы двух порогов заменяют необоснованные три успеха подряд. Штраф стадии 1 не влияет на спасбросок Телосложения развития.'],
    },
    'disease-050': {
        version: DISEASE_FOUR_E_REVIEW_VERSION,
        source: original4e(66, 'greater-abyssal-plague', 'Dungeon №192, с. 54–56',
            'Уровень 13. Развитие после extended rest на стадиях 1–3: ≤13 / 14–19 / ≥20. Поражение 10/50/90% тела, потеря 1/1/2 healing surges. На стадиях 2–3: −2 AC, Fortitude, Reflex и vulnerable 5/10 all. Заражающие атаки демонов требуют спасброска после столкновения. После восьми часов рядом с больным нужна проверка Endurance 14 или 20 по стадии в конце следующего длительного отдыха. Стадия 4: смерть и три abyssal plague swarms.'),
        infection: 'Если атака демона прямо передаёт Великую чуму Бездны, в конце столкновения сделайте спасбросок Телосложения Сл 15. Отдельно после 8 часов рядом с больным сделайте спасбросок Телосложения в конце следующего Продолжительного отдыха. Сл 5 при контакте со стадией 1–2, Сл 11 при контакте со стадией 3. Любой провал начинает стадию 1. Уже заболевший не проверяет заражение повторно.',
        incubation: 'Мгновенно', infectionDc: null, transmissionTags: ['Контакт', 'Рана или укус'],
        effects: '**Стадия 1:** поражено около 10% тела; сокращение запаса восстановления 1.\n**Стадия 2:** поражено около 50%; сокращение запаса восстановления 1; −2 КД и спасброскам Силы, Ловкости, Телосложения; усиление любого урона +5.\n**Стадия 3:** поражено около 90%; сокращение запаса восстановления 2; те же штрафы −2; усиление любого урона +10. Эффекты новой стадии заменяют предыдущие.\n**Стадия 4:** носитель умирает; возникают три демонических роя. Для игры используйте три блока «Рой насекомых» 2024, заменив только тип существа на Исчадие. Это авторская замена отсутствующего блока 4e, не исходные характеристики abyssal plague swarm.',
        progression: 'На стадиях 1–3 после Продолжительного отдыха — правило двух порогов: ниже 5 — стадия +1; 5–10 — без изменений; 11+ — стадия −1. Штраф защиты на стадиях 2–3 не применяется к этой проверке. Стадия 0 излечивает; стадия 4 конечная. Отдельного почасового урона нет.',
        treatment: `Естественное достижение стадии 0 либо специальное магическое лечение. ${magicCure}`,
        impactTags: ['Модификаторы', 'Снижение восстановления', 'Смерть'], progressionTags: ['Стадии', 'После отдыха'],
        treatmentTags: ['Спасброски', 'Медицина', 'Восстановление высшего круга'], pace: 'Часы и ходы',
        ruleIds: ['flat-damage', 'healing-reserve', '4e-stages', '4e-defenses', 'restoration'],
        dc: [...fourEThresholds(13, 14, 20), ...[14, 20].map((sourceDc, i): DiseaseDcConversion => ({ purpose: `Передача со стадии ${i ? '3' : '1–2'}`, method: 'reference-profile', sourceDc, targetDc: referenceDiseaseDc(sourceDc, 14, 5), sourceBonus: 14, targetBonus: 5, note: 'Тот же эталон Endurance уровня 13: +14 → спасбросок +5. Низкая целевая Сл сохранена без искусственного повышения до 10.' })), { ...fourEExposure, purpose: 'Заражающая атака демона' }],
        changes: ['Восстановлены четыре стадии, передача после восьми часов, ресурс восстановления и усиление урона. Убраны не подтверждённые исходным блоком Poisoned, Истощение, почасовой урон и помеха Скрытности.', 'Финальные рои заменены прямо указанным блоком 2024. Это изменение опасности финала, а не конверсия статблока 4e.', 'Fortitude в 4e не уменьшает Endurance. Для проверки развития исключён штраф защиты. Время рядом с носителем учитывайте и вне отдыха. При разных стадиях за этот срок проект использует наибольшую Сл.'],
    },
    'disease-060': {
        version: DISEASE_FOUR_E_REVIEW_VERSION,
        source: original4e(33, 'mindfire', 'Dungeon Master’s Guide 4e, с. 50',
            'Уровень 16. Атака +18 против Will. После extended rest на стадиях 1–2: ≤19 / 20–24 / ≥25. Vulnerable 10 psychic до излечения; на стадии 2 при переходе в bloodied — dazed и ongoing 10 psychic, один save ends both. Конечная стадия 3 — dazed.'),
        infection: 'После вдыхания заражённого материала сделайте спасбросок Мудрости Сл 17. Провал начинает стадию 1. Воздушный путь выбран проектом.',
        incubation: 'Мгновенно', infectionDc: 17,
        effects: '**Стадия 1:** усиление психического урона +10, сохраняется до излечения.\n**Стадия 2:** каждый переход от более половины максимума хитов к половине или ниже вызывает Оглушённость и периодические 10 психического урона в начале каждого своего хода. В конце каждого своего хода — спасбросок Мудрости Сл 15; успех прекращает оба эффекта этого приступа. Повторный приступ не складывает урон или ограничения. Усиление +10 применяется и к этому психическому урону.\n**Стадия 3:** постоянная Оглушённость до излечения; завершение приступа не снимает её. Уже начавшийся периодический урон продолжается до успешного спасброска приступа или излечения.',
        progression: 'На стадиях 1–2 после Продолжительного отдыха — правило двух порогов: ниже 9 — стадия +1; 9–13 — без изменений; 14+ — стадия −1. Стадия 0 прекращает болезнь и приступ; на стадии 3 проверки развития заканчиваются.',
        treatment: `Естественное достижение стадии 0 либо специальное магическое лечение. ${magicCure}`,
        impactTags: ['Модификаторы', 'Состояния', 'Урон'], progressionTags: ['Стадии', 'После отдыха'],
        treatmentTags: ['Спасброски', 'Медицина', 'Восстановление высшего круга'], pace: 'Часы и ходы',
        ruleIds: ['flat-damage', 'dazed', '4e-stages', 'restoration'],
        dc: [fortitudeAttack(18, 28, 'Will'), ...fourEThresholds(16, 20, 25), { ...fourEExposure, purpose: 'Окончание приступа', note: 'Обычный saving throw 4e 10+ заменён спасброском Мудрости Сл 15: при бонусе +5 шанс также 55%. Это отдельная проверка, не развитие болезни.' }],
        changes: ['Восстановлены приступ при пересечении половины хитов, периодический урон и конечное ограничение действий. Убраны прежние Poisoned, Истощение и помеха Интеллекту.', 'Dazed описан отдельным ограничением действий; Stunned не используется. Фиксированные 10 урона сохранены с явным применением усиления: это опасный приступ, не оценка равной опасности двух систем.'],
    },
    'disease-068': {
        version: DISEASE_FOUR_E_REVIEW_VERSION,
        source: original4e(41, 'rot-grub-infestation', 'Monster Manual 3, с. 167 и The Book of Vile Darkness, т. 2, с. 39',
            'Уровень 4. Rot Grub Hunger подвергает заражению цель в состоянии bloodied. У ловушки достаточно начать ход в яме. После extended rest на стадиях 1–2: ≤11 / 12–17 / ≥18. Стадия 1: −1 healing surge, vulnerable 5 necrotic. Стадия 2: −2 healing surges, −4 skills. Стадия 3: смерть; Small/Medium становится rot grub zombie.'),
        infection: 'После атаки зомби Rot Grub Hunger проверьте, осталась ли у цели половина максимума хитов или меньше. Если да, она подверглась заражению, даже при промахе. В яме с личинками достаточно начать ход внутри при любом числе хитов. После одного или нескольких таких воздействий сделайте в конце столкновения один спасбросок Телосложения Сл 15. Провал начинает стадию 1.',
        incubation: 'Мгновенно', infectionDc: 15,
        effects: '**Стадия 1:** сокращение запаса восстановления 1; усиление некротического урона +5.\n**Стадия 2:** сокращение запаса восстановления 2; штраф недуга −4 ко всем проверкам навыков. Эти эффекты заменяют стадию 1: усиление некротического урона прекращается.\n**Стадия 3:** смерть. Тело Маленького или Среднего носителя немедленно оживает как Зомби (блок 2024) под управлением мастера; это выбранный аналог rot grub zombie, без переноса его отдельного статблока 4e.',
        progression: 'На стадиях 1–2 после Продолжительного отдыха: ниже 7 — стадия +1; 7–12 — без изменений; 13+ — стадия −1. Стадия 0 излечивает; стадия 3 конечная. На стадии 2 примените −4 к собственному броску развития ровно один раз, поскольку в 4e это проверка навыка Endurance. Помощник применяет штраф к Медицине, только если он сам на стадии 2.',
        treatment: `Естественное достижение стадии 0 либо специальное магическое лечение. ${magicCure} Огонь и проверка Медицины Сл 12 из другой версии rot grub автоматически не применяются.`,
        impactTags: ['Паразиты', 'Модификаторы', 'Снижение восстановления', 'Смерть', 'Превращение'], progressionTags: ['Стадии', 'После отдыха'],
        treatmentTags: ['Спасброски', 'Медицина', 'Восстановление высшего круга'], pace: 'Часы и ходы',
        ruleIds: ['flat-damage', 'healing-reserve', '4e-stages', '4e-defenses', 'restoration'],
        dc: [fourEExposure, ...fourEThresholds(4, 12, 18)],
        changes: ['Восстановлены некротический тип усиления, стадии, ресурс восстановления и исход. Общая уязвимость, периодический некротический урон, Poisoned и Истощение из прежней строки убраны.', 'Способы удаления личинок из других редакций не смешаны с треком 4e. Превращение в Зомби не применяется автоматически к существам других размеров.'],
    },
    'disease-296': {
        version: DISEASE_PATHFINDER_VERSION,
        source: { id: 'pf2-legacy-blackfrost', edition: 'PF2 Legacy', url: 'https://pdfcoffee.com/gatewalkers-ap-3-of-3-dreamers-of-the-nameless-spires-pdf-free.html', locator: 'Gatewalkers #3: Dreamers of the Nameless Spires, с. 76', summary: 'Blackfrost, проклятие 10-го уровня с признаком болезни. Fortitude DC 27. Инкубация не указана. Стадия 1: 4d6 cold, 1 минута; 2: weakness cold 5 и drained 1, 1 день; 3: weakness cold 10 и drained 2, 1 день. До снятия curse нельзя опустить стадию ниже 1 или лечить урон болезни. Смерть от холода под curse: blackfrost dead через 24 часа.' },
        infection: 'Воздействие источника проклятия — спасбросок Телосложения Сл 14 по специальному правилу трека PF2. Само наличие больного рядом не задаёт заражение; источник воздействия определяет сцена.',
        incubation: 'Мгновенно', infectionDc: 14,
        effects: '**Стадия 1 (1 минута):** 4d6 урона холодом при получении стадии и при её повторном применении после проверки.\n**Стадия 2 (1 день):** усиление урона холодом +5; Истощение жизненной силы 1.\n**Стадия 3 (1 день):** усиление урона холодом +10; Истощение жизненной силы 2. Значения заменяются при смене стадии, не складываются.\nПока проклятие не снято, хиты, потерянные от болезни, не восстанавливаются: отмечайте эти потери отдельно. Умерший от урона холодом под проклятием через 24 часа оживает как Зомби 2024 с иммунитетом к холоду, под управлением мастера. Это явно выбранный аналог blackfrost dead.',
        progression: 'Специальный трек PF2. Спасбросок Телосложения Сл 14, после интервала текущей стадии применяется правило четырёх исходов. Максимальная стадия 3 повторяется при дальнейшем ухудшении. Пока проклятие не снято, улучшение не опускает стадию ниже 1; на оставшейся стадии 1 снова применяется её урон. После снятия проклятия стадия 0 доступна. Значение Истощения жизненной силы соответствует стадии; при снижении возвращается только максимум хитов.',
        treatment: '«Снятие проклятия» либо выбор снятия проклятия у «Высшего восстановления» снимает печать, но не саму болезнь. После этого доступны естественное достижение стадии 0 или отдельное применение «Высшего восстановления» для прекращения болезни. Снятие печати разрешает лечить потерянные хиты; само их не восстанавливает.',
        impactTags: ['Проклятие', 'Урон', 'Снижение максимума хитов', 'Модификаторы', 'Превращение'], progressionTags: ['Стадии'],
        treatmentTags: ['Снятие проклятия', 'Спасброски', 'Восстановление высшего круга'], pace: 'Часы и ходы',
        ruleIds: ['flat-damage', 'pf2-stages', 'drained', 'restoration'],
        dc: [{ purpose: 'Заражение и развитие', method: 'reference-profile', sourceDc: 27, targetDc: 14, sourceBonus: 18, targetBonus: 5, note: 'На с. 76 указан уровень проклятия 10. По шкале PF2 Лиги выбраны уровень 10, экспертное владение +4, Телосложение +3 и предмет +1. При +18 против 27 и +5 против 14 требуется 9+. Одинаковые штрафы от Истощения жизненной силы сохраняют все четыре исхода.' }],
        changes: ['Убрана ошибочная потеря уровня от Drained; числовая weakness сохранена усилением холодового урона. Неподтверждённая дневная инкубация убрана.', 'Восстановлены интервалы стадий, запрет лечения и снижение стадии только после снятия проклятия. Одно Remove Curse больше не объявляется полным излечением.', 'После сверки уровня проклятия Сл 17 заменена на 14. Финальный статблок заменён Зомби 2024 с явно добавленным иммунитетом.'],
    },
    'disease-297': {
        source: { id: 'pf2-aon-blightburnsickness-28', edition: 'PF2, Treasure Vault Remastered', url: 'https://2e.aonprd.com/Diseases.aspx?ID=24', locator: 'Treasure Vault (Remastered), с. 45, блок со Saving Throw DC 32', summary: 'Типичный уровень 15, Fortitude DC 32, onset 1d4 дня. Стадии: drained 1 (день); drained 1/sickened 1 (день); 2/2 (неделя); 3/3 (месяц); drained +1 (год). Drained и sickened снимаются только магией. Вариант Vaultlines с пустым Saving Throw сюда не подмешан.' },
        infection: `Воздействие кристалла blightburn или его излучения — спасбросок Телосложения Сл ${blightburnDc} по специальному правилу трека PF2. Конкретную область воздействия задаёт источник радиации.`,
        incubation: '1d4 дня', infectionDc: blightburnDc,
        effects: blightburnEffects('1 неделя', '1 месяц'),
        progression: `Сл ${blightburnDc}; специальный трек PF2 с четырьмя исходами и пятью стадиями. Проверка через интервал текущей стадии; новый интервал начинается после результата. На стадии 5 ухудшение повторяет её эффект, затем следующий интервал — год. Стадия 0 прекращает саму болезнь, но не сохранённые последствия Истощения жизненной силы и Тошноты.`,
        treatment: 'Специальное применение «Высшего восстановления» прекращает болезнь и снимает созданные ею Истощение жизненной силы и Тошноту, включая оставшиеся после естественного выздоровления. Сначала восстанавливается максимум хитов; текущие хиты лечатся отдельно. Обычный отдых эти два эффекта не снимает.',
        impactTags: ['Снижение максимума хитов', 'Модификаторы'], progressionTags: ['Стадии'],
        treatmentTags: ['Спасброски', 'Восстановление высшего круга'], pace: 'Дни',
        ruleIds: ['pf2-stages', 'drained', 'sickened', 'restoration'],
        dc: [{ purpose: 'Заражение и развитие', method: 'reference-profile', sourceDc: 32, targetDc: blightburnDc, sourceBonus: 25, targetBonus: 5, note: `Эталон PF2: уровень 15 + экспертное владение Fortitude 4 + Телосложение 4 + предметный бонус 2 = +25. При целевом +5 Сл 12 сохраняет требуемые 7+ и все четыре исхода, включая при одинаковом штрафе Drained/Тошноты. Это выбранный профиль, не универсальный персонаж PF2. Калькулятор существ дал бы ${blightburnDraftDc}; он не учитывает последующее ухудшение бонуса. Полный риск смерти с потерей хитов отдельно не рассчитан.` }],
        changes: ['Выбран конкретный вариант Treasure Vault со Сл 32; отдельный вариант с пустой Сл и иными интервалами не смешан с ним.', 'Восстановлены пять стадий с разными интервалами и магически снимаемыми последствиями. Исправлена трактовка Drained как потери уровня.', 'Sickened описан числовым штрафом и запретом добровольного питья; Poisoned автоматически не добавляется. Штрафы Drained и Тошноты к одному броску не суммируются.'],
    },
    'disease-301': {
        source: { id: 'pf2-aon-brainworms', edition: 'PF2 Remaster', url: 'https://2e.aonprd.com/Diseases.aspx?ID=38', locator: 'GM Core, с. 89', summary: 'Уровень 11, Fortitude DC 28, onset 1 день, Virulent. Шесть стадий по дню: stupefied 2; то же и confused на раунд при провале Will после урона; stupefied 3/confused на минуту; stupefied 4/confused; unconscious; смерть. Атаки confused — передающие болезнь укусы. Два успеха подряд уменьшают стадию на 1, критический успех — сразу на 1.' },
        infection: `Укус заражённого носителя — спасбросок Телосложения Сл ${brainWormsDc} по специальному правилу трека PF2. После провала — инкубация; повторные укусы уже заражённого не ускоряют трек.`,
        incubation: '1 день', infectionDc: brainWormsDc,
        effects: `**Стадия 1:** Помрачение 2.\n**Стадия 2:** Помрачение 2; при каждом отдельном получении урона — спасбросок Мудрости Сл ${brainWormsDc}, провал вызывает Спутанность на один раунд. Штраф Помрачения применяется к этому спасброску.\n**Стадия 3:** Помрачение 3; тот же триггер, но Спутанность длится 1 минуту.\n**Стадия 4:** Помрачение 4 и постоянная Спутанность, пока действует стадия.\n**Стадия 5:** состояние «Без сознания».\n**Стадия 6:** смерть. Каждая из стадий 1–5 имеет интервал один день. Новая стадия заменяет прежние эффекты. Укус при Спутанности передаёт эту болезнь по правилу заражения.`,
        progression: `Сл ${brainWormsDc}; специальный трек PF2, но с Virulent: обычный успех не меняет стадию, второй обычный успех подряд уменьшает её на 1 и обнуляет серию. Критический успех сразу уменьшает стадию на 1, а не на 2, и обнуляет серию. Провал повышает стадию на 1, критический провал — на 2; оба сбрасывают серию. Учитываются только проверки развития, не спасброски Мудрости после урона. Стадия 0 излечивает. На стадии 6 проверки прекращаются.`,
        treatment: `Естественное достижение стадии 0 либо специальное магическое лечение. ${magicCure}`,
        impactTags: ['Паразиты', 'Модификаторы', 'Состояния', 'Смерть'], progressionTags: ['Стадии', 'Успехи подряд'],
        treatmentTags: ['Спасброски', 'Восстановление высшего круга'], pace: 'Дни',
        ruleIds: ['pf2-stages', 'stupefied', 'pf2-confusion', 'restoration'],
        dc: [{ purpose: 'Заражение, развитие и приступ Спутанности', method: 'reference-profile', sourceDc: 28, targetDc: brainWormsDc, sourceBonus: 21, targetBonus: 5, note: `Эталон PF2: уровень 11 + мастерское владение Fortitude 6 + Телосложение 3 + предметный бонус 1 = +21. При целевом +5 Сл 12 сохраняет требуемые 7+ и четыре исхода всего трека Virulent. Калькулятор существ дал бы ${brainWormsDraftDc}: при +5 вероятность конечной стадии была бы 71,63% вместо 14,67% исходной модели. Это калибровка Fortitude для выбранного профиля; совпадение шансов каждого старого Will не заявляется. Помрачение не штрафует спасбросок Телосложения развития.` }],
        changes: ['Восстановлены все шесть стадий, Virulent и передача укусами. Прежняя трёхстадийная строка обрывала трек и теряла отличия успеха и критического успеха.', 'Stupefied сохранён отдельным описанным ментальным штрафом и риском срыва заклинаний, а не общей помехой Интеллекту. Спутанность использует таблицу поведения «Смятения» 2024: это выбранная замена поведения PF2.', 'Заражение и развитие используют особые четыре исхода, вторичный спасбросок после урона — обычный успех/провал 2024.'],
    },
    ...abilityDiseaseConversions,
    ...unchainedPrimaryConversions,
    ...vileDiseaseConversions,
    ...fourELevelConversions,
    ...fourEFormulaConversions,
    ...fourEFixedConversions,
    ...fourETracks,
    ...fourESpecial,
    ...pf2StageConversions,
};

const treasureVault = reviewedDiseaseConversions['disease-297'];
export const vaultlinesVariant: ReviewedOverride = {
    ...treasureVault, variantId: 'pf2-vaultlines', version: DISEASE_PATHFINDER_VERSION,
    source: { id: 'pf2-aon-blightburnsickness', edition: 'PF2 Remaster · Vaultlines', locator: 'Pathfinder №225, Vaultlines, с. 209',
        url: 'https://2e.aonprd.com/Diseases.aspx?ID=45',
        summary: 'Болезнь 15-го уровня с признаком Radiation. Поле Saving Throw в Archives of Nethys пустое. После 1к4 дней инкубации первые четыре стадии длятся по суткам. Стадия 5 длится год. Drained и Sickened снимает только магия.' },
    effects: blightburnEffects('1 день', '1 день'),
    dc: [{ purpose: 'Заражение и развитие', method: 'design', sourceDc: null, targetDc: blightburnDc,
        note: 'В доступном тексте нет исходной Сл. Лига использует Телосложение и ту же игровую Сл 12, что в адаптации Treasure Vault. При бонусе +5 требуется 7+.' }],
    changes: ['Сл 12 выбрана Лигой. Стадии 3 и 4 проходят за двое суток при двух последовательных обычных провалах. Это быстрее, чем в Treasure Vault.'],
};

export function applyReviewedDiseaseConversions(entries: DiseaseEntry[]): DiseaseEntry[] {
    return entries.map(entry => {
        const override = reviewedDiseaseConversions[entry.id];
        return override ? applyDiseaseConversion(entry, override) : reviewDiseaseCitations(entry);
    });
}

const lockjawAdvice = 'Без помощи для спасброска Мудрости Сл 25 нужен бонус хотя бы +5. Для естественного улучшения нужен бонус спасброска Телосложения хотя бы +2. Учитывайте запас по Ловкости отдельно. Помощник с Медициной от +2 может дать достижимый порог улучшения даже герою с +0. На стадии 3 уход уже не помогает. До сцены уточните доступность магического лечения.';
const balanceGuidance: Partial<Record<number, string>> = {
    57: lockjawAdvice, 212: lockjawAdvice,
    88: 'Сл 22 требует бонуса хотя бы +2, а улучшение при Сл 23 требует +3. Даже при +5 риск дойти до смертельной стадии после заражения около 75% без лечения по одной шкале. Урон по 25 в начале хода может вывести героя из строя раньше. Уход с Медициной +5 снижает риск по шкале примерно до 35%. Броски против периодического урона делает сам герой. Обсудите возможность немедленного снятия болезни.',
    154: 'У губительной зависимости после насыщения Сл повышается с 19 до 21. Без помощи нужен бонус спасброска Телосложения хотя бы +1. Пересчитайте его при потере Телосложения.',
    270: 'Для Сл 21 нужен итоговый бонус не ниже +1. Сверяйте его заново после потерь Телосложения. Успешная Медицина помощника даёт +4 к одной проверке. При невозможности естественного выздоровления остаётся магическое лечение.',
    301: 'Учитывайте стадию входа после инкубации. Обычный провал начинает стадию 1, критический — стадию 2. По правилу Virulent обычные успехи для снижения на одну стадию считаются парами.',
};

export function applyDiseaseConversion(entry: DiseaseEntry, override: ReviewedOverride): DiseaseEntry {
        if (entry.conversion)
            throw new Error(`Конверсия ${entry.id} уже применена.`);
        const { source, changes, ruleIds, dc, version, abilityLoss, variantId, track, fourELevel, questions, ...fields } = override;
        const previousAdaptation: DiseaseTextFields = {
            infection: entry.infection, incubation: entry.incubation, effects: entry.effects,
            progression: entry.progression, treatment: entry.treatment, status: entry.status,
        };
        const guidance = balanceGuidance[entry.index];
        return reviewDiseaseCitations({
            ...entry, ...fields,
            ...(fields.name && fields.name !== entry.name ? { aliases: [...new Set([...entry.aliases, entry.name])] } : {}),
            status: 'Конверсия 2024: авторская переработка по указанному оригиналу; не официальная версия 5.5e',
            readiness: 'review',
            questions: [...(guidance && !variantId ? [guidance] : []), ...(questions ?? ['Эта механика ведётся вручную: записывайте стадию, интервалы и особые счётчики в заметках и журнале случая. Автоматическая модель стадий 0–3 и серия успехов её не воспроизводят.'])],
            mechanics: fields.mechanics ?? { mode: 'manual', trigger: 'manual', intervalMinutes: null, dc: null, target: 1, failureHpDice: null, effectIntervalMinutes: null, effectDice: null, effectLabel: '' },
            conversion: { version: version ?? DISEASE_CONVERSION_VERSION, reviewedOn: version === DISEASE_EVIDENCE_VERSION || version === DISEASE_BALANCE_VERSION || version === DISEASE_LORE_VERSION || version === DISEASE_FIVE_E_REVIEW_VERSION || version === DISEASE_PATHFINDER_VERSION || version === DISEASE_LEGACY_REVIEW_VERSION || version === DISEASE_FOUR_E_REVIEW_VERSION || version === DISEASE_AUDIT_VERSION || version === DISEASE_SOURCE_VERSION || version === DISEASE_SETTINGS_VERSION || version === DISEASE_INDEX_VERSION ? '2026-12-13' : '2026-12-12', target: '5.5e / 2024', source, changes, ruleIds, dc, previousAdaptation, ...(abilityLoss ? { abilityLoss } : {}), ...(variantId ? { variantId } : {}), ...(track ? { track } : {}), ...(fourELevel ? { fourELevel } : {}) },
        });
}
