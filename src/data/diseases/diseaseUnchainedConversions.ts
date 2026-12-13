import type { DiseaseTrackProfile } from '../../types/diseases/disease';
import type { ReviewedOverride } from './diseaseConversions';
import { referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';

export const DISEASE_UNCHAINED_CONVERSION_VERSION = 'disease-2024-2026-12-12-v3';
export const UNCHAINED_SOURCE_URL = 'https://pathfinder.d20srd.org/unchained/gameplay/diseaseAndPoison.html';
interface TrackSpec {
    index: number;
    slug: string;
    name: string;
    dc: number;
    vector: string;
    track: DiseaseTrackProfile['track'];
    cure: DiseaseTrackProfile['cureSuccesses'];
    weekly?: boolean;
    special?: 'blind' | 'permanent' | 'dementia' | 'mummy';
}
const specs: TrackSpec[] = [
    { index: 271, slug: 'blindingsickness', name: 'Blinding Sickness', dc: 16, vector: 'Проглатывание', track: 'physical', cure: 2, special: 'blind' },
    { index: 272, slug: 'bubonicplague', name: 'Bubonic Plague', dc: 17, vector: 'Заражённая рана или вдыхание', track: 'physical', cure: 2 },
    { index: 273, slug: 'cacklefever', name: 'Cackle Fever', dc: 16, vector: 'Вдыхание', track: 'mental', cure: 2 },
    { index: 274, slug: 'dementiadust', name: 'Dementia Dust', dc: 14, vector: 'Вдыхание', track: 'mental', cure: null, weekly: true, special: 'dementia' },
    { index: 275, slug: 'demonfever', name: 'Demon Fever', dc: 18, vector: 'Заражённая рана', track: 'physical', cure: 2, special: 'permanent' },
    { index: 276, slug: 'devilchills', name: 'Devil Chills', dc: 14, vector: 'Заражённая рана', track: 'physical', cure: 3 },
    { index: 277, slug: 'filthfever', name: 'Filth Fever', dc: 12, vector: 'Заражённая рана', track: 'physical', cure: 2 },
    { index: 280, slug: 'leprosy', name: 'Leprosy', dc: 12, vector: 'Контакт, вдыхание или заражённая рана', track: 'leprosy', cure: 2, weekly: true },
    { index: 281, slug: 'mindfire', name: 'Mindfire', dc: 12, vector: 'Вдыхание', track: 'mental', cure: 2 },
    { index: 282, slug: 'mummyrot', name: 'Mummy Rot', dc: 16, vector: 'Заражённая рана', track: 'dual', cure: null, special: 'mummy' },
    { index: 285, slug: 'redache', name: 'Red Ache', dc: 15, vector: 'Заражённая рана', track: 'physical', cure: 2 },
    { index: 286, slug: 'shakes', name: 'Shakes', dc: 13, vector: 'Контакт', track: 'physical', cure: 2 },
    { index: 287, slug: 'slimydoom', name: 'Slimy Doom', dc: 14, vector: 'Контакт', track: 'physical', cure: 2, special: 'permanent' },
];
const label = { physical: 'физическая', mental: 'ментальная', dual: 'физическая и ментальная одновременно', leprosy: 'особая короткая шкала Leprosy' };
const effects: Record<NonNullable<TrackSpec['special']>, string> = {
    blind: 'При входе на ступень 3 дополнительно возникает постоянная слепота. Она сохраняется после отступления шкалы и требует отдельного устранения; новое достижение ступени 3 вызывает её снова.',
    permanent: 'После первого достижения ступени 3 весь пакет штрафов физической ступени 2 сохраняется и при отступлении шкалы, включая выздоровление. Не складывайте его с тем же пакетом активной болезни. Устранение этих последствий описано в правиле лечения.',
    dementia: 'Естественное выздоровление невозможно. Устранение инфекции останавливает шкалу на текущей ступени, но не снимает уже накопленные эффекты. Для их устранения требуется отдельное сильное лечение.',
    mummy: 'Проклятие и болезнь. После заражения сразу ступень 2: носительство пропускается. Обе шкалы имеют общую ступень и одну проверку развития; одинаковые штрафы применяются один раз, различающиеся ограничения действуют вместе. Естественное выздоровление невозможно.',
};

function conversion(spec: TrackSpec): ReviewedOverride {
    const dc = referenceDiseaseDc(spec.dc, 6, 5);
    const period = spec.weekly ? '7 суток' : '24 часа';
    const track: DiseaseTrackProfile = { track: spec.track, dc, intervalMinutes: spec.weekly ? 10080 : 1440, cureSuccesses: spec.cure, startStage: spec.special === 'mummy' ? 2 : 1, endStage: spec.track === 'leprosy' ? 3 : 7 };
    const originalSpecial = {
        blind: 'На impaired — постоянная слепота.',
        permanent: 'С impaired штрафы weakened стойкие до heal/restoration.',
        dementia: 'Cure magic only; remove disease не восстанавливает состояние без greater restoration/heal.',
        mummy: 'Нет latent/carrier; одновременно обе шкалы. Remove curse и remove disease в пределах минуты.',
    };
    return {
        version: DISEASE_UNCHAINED_CONVERSION_VERSION, variantId: `unchained-${spec.slug}`, track,
        source: { id: `pf1-track-${spec.slug}`, edition: 'PF1 Unchained', url: UNCHAINED_SOURCE_URL,
            locator: `Disease and Poison → Diseases / Sample Diseases → ${spec.name}`,
            summary: `${spec.vector}; Fortitude DC ${spec.dc}. Шкала: ${label[spec.track]}; частота ${spec.weekly ? '1/week' : '1/day'}. Onset игнорируется. ${spec.cure ? `${spec.cure} последовательных успеха отступают на одну ступень; провал ухудшает на одну.` : 'Естественного Cure нет.'} Эффекты предыдущих ступеней накапливаются. ${spec.special ? originalSpecial[spec.special] : ''}${spec.track === 'leprosy' ? ' Healthy → Latent/Carrier → Sluggish → Stiffened; последняя ступень конечная.' : ''}` },
        infection: `Путь передачи: ${spec.vector.toLowerCase()}. После воздействия заражённого материала — спасбросок Телосложения Сл ${dc}. Провал начинает ступень ${track.startStage}. Эта шкала заменяет повреждение характеристик и не складывается с ним.`,
        incubation: 'Мгновенно', infectionDc: dc,
        effects: `Шкала: ${label[spec.track]}. ${track.startStage === 1 ? 'Ступень 1 — носительство без штрафов; симптомы начинаются при ухудшении.' : 'Начните сразу со ступени 2 обеих шкал.'} Полные ступени и их накопление определены в особых правилах ниже. ${spec.special ? effects[spec.special] : ''}`,
        progression: `После заражения первая проверка через ${period}, затем каждые ${period}: Телосложение Сл ${dc} с текущими штрафами болезни. Провал повышает ступень на 1 и обнуляет серию. ${spec.cure ? `${spec.cure} успеха подряд понижают ступень на 1 и обнуляют серию; промежуточный успех сохраняет ступень. На ступени 0 болезнь прекращается.` : 'Успех сохраняет ступень; естественное улучшение не происходит.'} ${spec.special === 'mummy' ? 'Ступень 1 пропускается в обоих направлениях.' : ''} На конечной ступени ${track.endStage} проверки прекращаются. Отдельного приступа по истечении Onset нет.`,
        treatment: `Правило «Лечение шкал Unchained» ниже задаёт авторские эффекты заклинаний 2024. ${spec.cure ? 'До конечной ступени возможно естественное пошаговое выздоровление.' : 'Требуется магия.'} ${spec.special === 'mummy' ? 'До конечной ступени нужны «Снятие проклятия» и выбранное устранение болезни «Малым восстановлением» в пределах 1 минуты; одно из них отдельно не останавливает шкалу.' : spec.special === 'dementia' ? 'До конечной ступени «Малое восстановление» останавливает ухудшение, затем «Высшее восстановление» или «Полное исцеление» устраняет накопленные последствия.' : 'До конечной ступени выбранное устранение болезни «Малым восстановлением» возвращает на ступень 0.'} ${spec.special === 'permanent' ? 'Стойкий пакет ступени 2 отдельно снимается «Высшим восстановлением» или «Полным исцелением».' : spec.special === 'blind' ? 'Постоянная слепота отдельно снимается обычным подходящим эффектом 2024; устранение инфекции само по себе её не снимает.' : ''} Конечная ступень Leprosy требует «Исполнения желаний» по специальному правилу; смерть требует подходящего возвращения к жизни.`,
        impactTags: ['Стадии', 'Состояния', ...(spec.track === 'leprosy' ? ['Модификаторы'] : ['Смерть'])],
        progressionTags: ['Стадии', 'Успехи подряд'], treatmentTags: ['Спасброски', 'Восстановление высшего круга'], pace: spec.weekly ? 'Недели' : 'Дни',
        ruleIds: ['unchained-progression', ...(spec.track === 'dual' ? ['unchained-physical', 'unchained-mental'] : [spec.track === 'leprosy' ? 'unchained-leprosy' : `unchained-${spec.track}`]), 'unchained-treatment'],
        dc: [{ purpose: `Заражение и развитие${spec.track === 'physical' || spec.track === 'dual' ? '; также проверки действия физической шкалы' : ''}`, method: 'reference-profile', sourceDc: spec.dc, targetDc: dc, sourceBonus: 6, targetBonus: 5,
            note: 'Эталон PF1: хороший Fortitude +3 и Телосложение +3 на 3-м уровне, итого +6; целевой бонус +5 (мастерство +2, Телосложение +3). Сл уменьшается на 1 для этих профилей. Это не универсальная формула. Штраф −2 с weakened сохранён в проверках развития; крайние 1/20 больше не меняют результат автоматически.' }],
        changes: ['Шкала Unchained выделена в самостоятельную версию и полностью заменяет урон характеристикам Core.', 'Успехи дают пошаговое отступление, а не мгновенное выздоровление. Конечное состояние блокирует обычное лечение.', 'Старые состояния, экономика действий, отсутствие бонусных заклинаний и отрицательные хиты переведены в явно описанные правила 2024; равная боевая опасность не заявляется.'],
        questions: ['Ручной учёт: ступень, серия успехов, следующий срок и стойкие последствия записываются в заметках случая. Общая автоматика стадий 0–3 не используется.'],
    };
}
export const unchainedDiseaseVariants: Record<string, ReviewedOverride> = Object.fromEntries(specs.filter(s => s.index !== 274).map(s => [`disease-${s.index}`, conversion(s)]));
const dementia = conversion(specs.find(s => s.index === 274)!);
function reference(index: 283 | 284): ReviewedOverride {
    const mental = index === 283;
    return {
        version: DISEASE_UNCHAINED_CONVERSION_VERSION,
        source: { id: mental ? 'pf1-track-mental' : 'pf1-track-physical', edition: 'PF1 Unchained', url: UNCHAINED_SOURCE_URL,
            locator: `Diseases → ${mental ? 'Mental' : 'Physical'} Disease Track`, summary: `Справочная ${mental ? 'ментальная' : 'физическая'} шкала из семи ступеней после Healthy. Накапливает предыдущие эффекты; частота, Сл и Cure задаются конкретной болезнью. Конец — смерть. Onset болезни игнорируется.` },
        infection: 'Справочная шкала, самостоятельного заражения нет. Сл и путь передачи берутся из конкретной болезни Unchained.', incubation: 'Не применяется', infectionDc: null,
        effects: 'Полное определение ступеней в особых правилах ниже. Это замена урону характеристикам, а не дополнительный эффект стандартных болезней PF1.',
        progression: 'Провал ухудшает на ступень; выполнение Cure улучшает на ступень. Частота и число успехов определяются болезнью. Конечная ступень прекращает проверки.',
        treatment: 'См. правило лечения Unchained и исключения конкретной болезни. Эта справочная карточка не создаёт случай заражения.',
        impactTags: ['Стадии', 'Состояния', 'Смерть'], progressionTags: ['Стадии'], treatmentTags: ['Спасброски'], pace: 'По болезни',
        ruleIds: ['unchained-progression', mental ? 'unchained-mental' : 'unchained-physical', 'unchained-treatment'], dc: [],
        changes: ['Шкала изложена полностью; числовая Сл не выдумана для справочной записи.', 'Старые состояния заменены отдельными описанными эффектами 2024.'], questions: [],
    };
}
export const unchainedPrimaryConversions: Record<string, ReviewedOverride> = {
    'disease-274': dementia, 'disease-283': reference(283), 'disease-284': reference(284),
};
