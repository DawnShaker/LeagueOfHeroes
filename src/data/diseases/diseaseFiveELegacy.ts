import type { ReviewedOverride } from './diseaseConversions';
import { DISEASE_BALANCE_VERSION, DISEASE_SUPPLEMENT_VERSION } from './diseaseConversionRules.ts';

type LegacySpec = Pick<ReviewedOverride, 'infection' | 'effects' | 'progression' | 'impactTags' | 'changes'> & {
    source: [id: string, locator: string, url: string, summary: string];
    dc: number;
    daily?: 'rat' | 'dog' | 'otyugh';
    treatment?: string;
    treatmentTags?: string[];
    transmissionTags?: string[];
    rules?: string[];
    incubation?: string;
    pace?: string;
    progressionTags?: string[];
};

function legacy(s: LegacySpec): ReviewedOverride {
    const [id, locator, url, summary] = s.source;
    return {
        version: s.daily ? DISEASE_BALANCE_VERSION : DISEASE_SUPPLEMENT_VERSION,
        ...(s.daily ? {
            mechanics: {
                mode: s.daily === 'otyugh' ? 'successes' : 'manual', target: 1,
                trigger: s.daily === 'rat' ? 'manual' : 'interval',
                intervalMinutes: s.daily === 'rat' ? null : 1440,
                dc: s.daily === 'rat' ? null : s.dc, failureHpDice: s.daily === 'rat' ? null : '1d10',
                effectIntervalMinutes: s.daily === 'rat' ? 1440 : null,
                effectDice: s.daily === 'rat' ? '1d6' : null,
                effectLabel: s.daily === 'rat' ? 'Суточная потеря максимума хитов' : '',
                ...(s.daily === 'rat' ? { effectKind: 'max-hp' as const } : {}),
            },
            questions: ['Журнал напоминает о последствиях каждые 24 часа. Сверяйте потерю с максимумом хитов героя. При нуле отметьте исход вручную.'],
        } : {}),
        source: { id: '5e-' + id, edition: 'D&D 5e (2014)', locator, url, summary },
        infection: s.infection, infectionDc: s.dc, incubation: s.incubation ?? 'Мгновенно',
        effects: s.effects, progression: s.progression,
        treatment: s.treatment ?? 'Примените «Малое восстановление» по специальному правилу этой карточки.',
        treatmentTags: s.treatmentTags ?? ['Малое восстановление'],
        transmissionTags: s.transmissionTags ?? ['Рана или укус'],
        progressionTags: s.progressionTags ?? ['Ежедневно'], pace: s.pace ?? 'Дни',
        impactTags: s.impactTags, ruleIds: s.rules ?? [], changes: s.changes,
        dc: [{ purpose: 'Воздействие', method: 'design', sourceDc: s.dc, targetDc: s.dc,
            note: 'Фиксированная Сл из блока 5e 2014 сохраняется при переносе в 2024. Бросок атаки разрешается отдельно, если его требует источник.' }],
    };
}

const poisoned = 'До излечения носитель Отравлен. При максимуме хитов 0 он умирает.';
const biteRules = ['legacy-poison', 'legacy-hp-loss', 'legacy-cure'];
export const fiveELegacyConversions: Record<string, ReviewedOverride> = {
    'disease-002': legacy({
        source: ['aboleth-cloud', 'Monster Manual, Aboleth, Mucous Cloud и Tentacle', 'https://app.roll20.net/compendium/dnd5e/Monsters%3AAboleth',
            'Два воздействия с разными последствиями. Облако на 1к4 часа меняет дыхание. Щупальце через минуту ограничивает лечение и вызывает кислотный урон вне воды, если не увлажнять кожу. В обоих случаях Constitution 14.'],
        dc: 14, infection: 'Отметьте источник воздействия. Облако под водой действует при касании аболета или попадании по нему рукопашной атакой в пределах 5 футов. Щупальце действует при попадании по жертве. В каждом случае отдельный спасбросок Телосложения Сл 14. В журнале для щупальца укажите инкубацию 1 минуту, для облака оставьте 0.',
        effects: '**Облако.** При провале носитель сразу может дышать только под водой в течение 1к4 часов. На воздухе действуют правила задержки дыхания.\n**Щупальце.** Первую минуту симптомов нет. Затем кожа становится полупрозрачной и скользкой, восстановление хитов возможно только под водой.',
        progression: 'Облако прекращает действовать по истечении срока. После проявления болезни щупальца каждые 10 минут вне водоёма получайте 1к12 кислотного урона, если кожу за этот интервал не увлажнили. Новых спасбросков нет.',
        treatment: 'Для облака и в первую минуту после попадания щупальцем подходит «Малое восстановление» по специальному правилу карточки. Позже болезнь щупальца снимает «Полное исцеление» или иной эффект заклинания от 6-го круга, излечивающий болезни. В этой конверсии такое применение «Полного исцеления» разрешено специально.',
        treatmentTags: ['Малое восстановление', 'Особый способ'], transmissionTags: ['Контакт', 'Рана или укус'],
        impactTags: ['Урон', 'Снижение восстановления', 'Состояния'], rules: ['legacy-cure'], pace: 'Часы и ходы', progressionTags: ['Особое'],
        changes: ['Запишите облако и щупальце двумя случаями, если сработали оба. Для щупальца при создании укажите инкубацию 1 минуту. Для облака отдельно запишите срок дыхательного эффекта.'],
    }),
    'disease-008': legacy({
        daily: 'dog',
        source: ['deathdog', 'Basic Rules, Death Dog, Bite', 'https://www.dndbeyond.com/monsters/16838-death-dog',
            'Укус, Constitution 12. До излечения Poisoned. Каждые 24 часа при провале потеря 1к10 максимума хитов. Нулевой максимум смертелен. Условие выздоровления от успешного броска не задано.'],
        dc: 12, infection: 'После попадания укусом Пса смерти спасбросок Телосложения Сл 12.',
        effects: poisoned, progression: 'Каждые 24 часа спасбросок Телосложения Сл 12. При провале уменьшите максимум хитов на 1к10 до излечения. Успех предотвращает эту потерю и не прекращает болезнь.',
        impactTags: ['Снижение максимума хитов', 'Состояния', 'Смерть'], rules: biteRules,
        changes: ['Удалено автоматическое излечение после двух успехов подряд. Взята версия 2014. У Пса смерти 2024 другой эффект укуса.'],
    }),
    'disease-009': legacy({
        daily: 'rat',
        source: ['rat', 'Basic Rules, Diseased Giant Rat, Bite', 'https://www.dndbeyond.com/monsters/288142-diseased-giant-rat',
            'Укус, Constitution 10. Только магическое восстановление хитов. Каждые 24 часа максимум уменьшается на 1к6 без повторных бросков. При нуле смерть.'],
        dc: 10, infection: 'После попадания укусом больной гигантской крысы спасбросок Телосложения Сл 10.',
        effects: 'Хиты восстанавливаются только магией. При максимуме хитов 0 носитель умирает.',
        progression: 'Каждые 24 часа уменьшайте максимум хитов на 1к6. Повторных спасбросков нет.',
        impactTags: ['Снижение максимума хитов', 'Снижение восстановления', 'Смерть'], rules: ['legacy-hp-loss', 'legacy-cure'],
        changes: ['Убраны Отравление и выздоровление после трёх успехов. Возврат максимума при излечении установлен проектом.'],
    }),
    'disease-012': legacy({
        source: ['frigid', 'Frozen Sick, Frigid Woe', 'https://www.dndbeyond.com/sources/dnd/wa/frozen-sick#FrigidWoe',
            'Вдыхание синих спор, Constitution 11. Через 1к4 дня скорость снижается на 5 футов. Каждые 10 дней при провале ещё −5 футов. При нуле смерть с превращением в ледяную статую. Лечение только особым антидотом.'],
        dc: 11, infection: 'При вдыхании синих спор Эора спасбросок Телосложения Сл 11.', incubation: '1d4 дня',
        effects: 'Озноб, усталость и синие прожилки. Сразу при появлении симптомов уменьшите Скорость на 5 футов. Если именно болезнь снижает её до 0, носитель умирает и становится ледяной статуей.',
        progression: 'Каждые 10 суток с проявления симптомов спасбросок Телосложения Сл 11. Провал снижает Скорость ещё на 5 футов. Успех сохраняет её текущее значение. Временное обездвиживание не вызывает смерть от болезни.',
        treatment: 'Обычное лечение и магия бессильны. Действием выпейте особый антидот из золотого флакона из руин Эйселкросса. Все симптомы и штрафы немедленно исчезают.',
        treatmentTags: ['Особый способ'], transmissionTags: ['Воздух и споры'], progressionTags: ['Особое'],
        impactTags: ['Модификаторы', 'Смерть', 'Превращение'], pace: 'Недели и дольше',
        changes: ['Усталость описательная, без уровня Истощения. Отсчёт десяти суток начинается с проявления болезни.'],
    }),
    'disease-014': legacy({
        source: ['mummy', 'Monster Manual, Mummy и Mummy Lord, Rotting Fist', 'https://www.dndbeyond.com/sources/dnd/basic-rules-2014/monster-stat-blocks-m#Mummy',
            'Проклятие от попадания кулаком. Constitution 12 или 16 у повелителя. Нельзя лечить хиты. Потеря 3к6 максимума каждые сутки, при нуле смерть и прах. Снимается магией против проклятий.'],
        dc: 12, infection: 'После попадания Гниющим кулаком спасбросок Телосложения Сл 12 для Мумии или Сл 16 для Повелителя мумий.',
        effects: 'Проклятая цель не восстанавливает хиты. Если максимум хитов снижается до 0, цель умирает, а тело обращается в прах.',
        progression: 'Каждые 24 часа уменьшайте максимум хитов на 3к6. Дополнительного спасброска нет.',
        treatment: 'Достаточно «Снятия проклятия» или другой магии, снимающей это проклятие.',
        treatmentTags: ['Снятие проклятия'], impactTags: ['Проклятие', 'Снижение максимума хитов', 'Снижение восстановления', 'Смерть'],
        rules: ['legacy-hp-loss'], changes: ['Для фильтра взята Сл обычной мумии. Вторая Сл относится к другому источнику. Обязательное второе заклинание исключено.'],
    }),
    'disease-015': legacy({
        daily: 'otyugh',
        source: ['otyugh', 'Monster Manual, Otyugh, Bite', 'https://roll20.net/compendium/dnd5e/Otyugh',
            'Укус, Constitution 15. До излечения Poisoned. Каждые 24 часа провал снижает максимум хитов на 1к10, успех излечивает. Обнуление максимума смертельно.'],
        dc: 15, infection: 'После попадания укусом отьюга спасбросок Телосложения Сл 15.',
        effects: poisoned, progression: 'Каждые 24 часа спасбросок Телосложения Сл 15. При провале уменьшите максимум хитов на 1к10 до излечения. Первый успех прекращает болезнь.',
        treatment: 'Один успешный повторный спасбросок или «Малое восстановление» по специальному правилу карточки.',
        treatmentTags: ['Спасброски', 'Малое восстановление'], impactTags: ['Снижение максимума хитов', 'Состояния', 'Смерть'],
        rules: biteRules, changes: ['Вместо двух успехов подряд нужен один. Потеря максимума не является отдельным уроном.'],
    }),
};
fiveELegacyConversions['disease-014'].dc.push({
    purpose: 'Повелитель мумий', method: 'design', sourceDc: 16, targetDc: 16,
    note: 'Отдельная Сл Гниющего кулака Повелителя мумий 2014.',
});
