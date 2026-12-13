import type { ReviewedOverride } from './diseaseConversions';
import { DISEASE_REALMS_VERSION } from './diseaseConversionRules.ts';
import { referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';

const power = 'https://housegriffon.com/RPG/Games/DnD/dd3.x/ForgottenRealms/Power%20of%20Faerun.pdf#page=95';
const underdark = 'https://forum.nwnights.ru/uploads/rulebooks/Forgotten_Realms/Underdark.pdf#page=111';
const routes = {
    inhaled: ['Вдыхание', 'Воздух и споры'], injury: ['Ранение', 'Рана или укус'],
    ingested: ['Проглатывание', 'Вода и пища'], contact: ['Контакт', 'Контакт'],
};
type Row = [indices: number[], name: string, route: keyof typeof routes, dc: number, onset: string, loss: string, note?: string];
const rows: Row[] = [
    [[139, 186], 'Featherlung', 'inhaled', 19, '1d3 дня', '1к6 Телосложения'],
    [[148, 244], 'Shaking Fever', 'contact', 13, '2 дня', '1к4 Ловкости', 'Это одна из Пяти лихорадок. Shaking Plague относится к Трём чумам и не использует этот профиль.'],
    [[153, 269], 'Winterchill Fever', 'inhaled', 12, '1d6 дня', '1к4 Телосложения'],
    [[160], 'Blacklung Fever', 'inhaled', 16, '1 день', '1к4 Телосложения'],
    [[161], 'Blacktongue', 'ingested', 18, '1d4 дня', '1к4 Ловкости'],
    [[193], 'Darkrot', 'injury', 12, '1 день', '1к6 Ловкости', 'Риск после колотой или резаной раны без обработки более 24 часов. При провале требуется второй спасбросок против потери конечности.'],
    [[201], 'Green Rot', 'injury', 20, '1 день', '1к6 Интеллекта', 'Scaly Death — магическая болезнь Талоны.'],
    [[216], 'Marsh Fever', 'injury', 15, '3d6 дней', '1к6 Телосложения', 'Перенос от мелких вредителей к млекопитающим. Вероятность носительства у вредителя 2%.'],
    [[250], 'Spotted Plague', 'contact', 16, '1 день', '1к4 Харизмы'],
    [[267], 'Whitewasting', 'contact', 18, '5 лет', '1к6 Ловкости'],
    [[213], 'Lungrot', 'inhaled', 20, '1d4 ч', '1к4 Телосложения и 1к3 Силы', 'Характерна для дышащих воздухом в древних руинах Подземья. Только магическое излечение.'],
    [[240], 'Scaleflake', 'contact', 15, '1d3 дня', '1к4 Харизмы', 'Чаще поражает водных и рептилоидных существ.'],
    [[247], 'Softpox', 'contact', 28, '1 день', '−1 к естественной броне или потеря 10 хитов при её отсутствии'],
];
function convert(row: Row, index: number): ReviewedOverride {
    const [indices, name, route, dc, incubation, loss, note = ''] = row;
    const deep = [213, 240, 247].includes(index);
    const soft = index === 247, lung = index === 213, dark = index === 193;
    const bonus = soft ? 14 : 6;
    const target = referenceDiseaseDc(dc, bonus, 5);
    const original = `${name}. ${routes[route][0]}, Fortitude ${dc}. Инкубация — ${incubation}. Приступ — ${loss}. ${note}`.trim();
    const source = {
        id: '35-' + (deep ? 'underdark-' : 'power-') + name.toLowerCase().replaceAll(' ', '-'),
        url: deep ? underdark : power, edition: 'D&D 3.5, Forgotten Realms',
        locator: (deep ? 'Underdark, таблица 7–2' : 'Power of Faerûn, с. 93–94, Diseases') + ', ' + name,
        summary: original,
    };
    const exposure = dark ? 'Проверяйте каждую колотую или резаную рану, оставленную без обработки более суток. От этого момента считайте инкубацию.'
        : index === 216 ? 'Для каждого потенциального переносчика бросьте к100 один раз. На 01–02 он заразен. При ранении млекопитающего таким переносчиком требуется бросок.'
        : routes[route][0] + '. ' + note;
    const dcRow = {
        method: 'reference-profile' as const, purpose: 'Заражение и развитие', sourceDc: dc, targetDc: target, sourceBonus: bonus, targetBonus: 5,
        note: soft ? 'Особо высокая Сл 28. Выбран профиль 3.5 уровня 16 с хорошим Fortitude +10 и Телосложением +4. Бонус +14 заменён на +5. Для обоих героев успех на 14+.'
            : 'Профиль 3.5 уровня 3 с хорошим Fortitude +3 и Телосложением +3. Переход с +6 на +5 сохраняет границу на кубике.',
    };
    const complication = dark ? ` При провале заражения или развития сразу сделайте ещё один спасбросок Телосложения Сл ${target}. Второй провал означает потерю конечности. Бросьте к4. 1 — левая нога, 2 — правая, 3 — левая рука, 4 — правая. Повтор уже потерянной конечности перебросьте, если доступна другая. Этот бросок не влияет на серию. Излечение болезни не возвращает конечности. Для этого нужна «Регенерация» или сходная магия.` : '';
    return {
        source, version: DISEASE_REALMS_VERSION, infectionDc: target, incubation,
        ...([240, 247].includes(index) ? { sourceIndex: {
            status: 'confirmed' as const, checkedOn: '2026-12-13', note: 'Проверена строка в таблице 7–2.',
            references: [{ status: 'confirmed' as const, bookId: 'underdark-3-5e', scope: 'rules' as const, locator: source.locator, evidenceUrl: source.url, note: name }],
        } } : {}),
        infection: exposure.trim() + ` Спасбросок Телосложения Сл ${target}. При провале начните инкубацию.` + complication,
        effects: soft ? 'Если ещё остался бонус естественной брони, на каждом приступе уменьшайте его на 1 до 0. С первого приступа без бонуса теряйте вместо этого 10 хитов. Для существа с естественной бронёй бонус равен превышению её КД над 10 + модификатор Ловкости, минимум 0. Надетые доспехи и щит не меняются.'
            : `При каждом приступе временно снизьте характеристики на ${loss}. ${lung ? 'Бросайте кости отдельно.' : ''}`.trim(),
        progression: `Первый приступ сразу в конце инкубации. Затем каждые 24 часа спасбросок Телосложения Сл ${target}. При провале примените приступ и сбросьте серию. ${lung ? 'Успех пропускает приступ. Болезнь остаётся.' : 'Успех предотвращает приступ, два успеха подряд прекращают болезнь.'}${dark ? ' При провале учитывайте дополнительный бросок из раздела заражения.' : ''}`,
        treatment: (lung ? 'Требуется магия.' : 'Помимо двух успехов доступно магическое лечение.') + ' Используйте «Малое восстановление» или «Высшее восстановление» по приложенному правилу.' +
            (soft ? ' После излечения верните естественную броню. Текущие хиты лечатся отдельно.' : ' Накопленные потери характеристик восстанавливаются отдельно.'),
        impactTags: soft ? ['Модификаторы', 'Урон'] : ['Повреждение характеристик', 'Модификаторы', ...(loss.includes('Телосложения') ? ['Смерть', 'Снижение максимума хитов'] : ['Состояния']), ...(dark ? ['Стойкие последствия'] : [])],
        transmissionTags: [routes[route][1]], progressionTags: ['Ежедневно', ...(lung ? [] : ['Успехи подряд'])],
        treatmentTags: ['Медицина', 'Малое восстановление', 'Восстановление высшего круга', ...(lung ? [] : ['Спасброски'])],
        pace: index === 267 ? 'Недели и дольше' : 'Дни',
        ruleIds: [...(soft ? [] : ['ability-loss-3x', 'ability-recovery-3x']), ...(loss.includes('Телосложения') ? ['ability-hp'] : []), 'ability-treatment', 'ability-disease-care'],
        changes: ['В исходном списке запись находится среди AD&D и материалов сеттингов. Числа взяты из таблицы D&D 3.5. Развитие перенесено из общих правил 3.5 с указанными исключениями.',
            ...(indices.length > 1 ? ['Обе записи каталога ссылаются на одну строку таблицы. Различий исходной механики не обнаружено.'] : []),
            ...(dark ? ['Дополнительный бросок привязан ко всем провалам основной проверки. Повторный выбор уже потерянной конечности уточнён проектом.'] : []),
            ...(soft ? ['Перевод естественной брони и её возврат после излечения выбраны проектом. Снижение и потеря хитов не суммируются на одном приступе.'] : []),
            ...(index === 267 ? ['Пять лет отсчитывайте по календарю кампании. Введите длительность в днях.'] : [])],
        dc: [dcRow, ...(dark ? [{ ...dcRow, purpose: 'Дополнительный бросок при провале' }] : [])],
    };
}
function group(fevers: boolean): ReviewedOverride {
    const name = fevers ? 'Five Fevers' : 'Three Plagues';
    const text = fevers ? 'Пять лихорадок — лихорадка чёрного лёгкого, чёрный язык, болотная, трясущая и зимняя лихорадки.'
        : 'Три чумы — перьевое лёгкое, пятнистая и трясущая чума. Трясущая чума и трясущая лихорадка различаются.';
    return {
        version: DISEASE_REALMS_VERSION, source: { id: fevers ? '35-five-fevers' : '35-three-plagues', edition: 'D&D 3.5, Forgotten Realms',
            locator: 'Power of Faerûn, с. 93–94, ' + name, url: power, summary: text },
        kind: 'event', infectionDc: null, infection: 'Собирательное название. Выберите конкретную болезнь.', incubation: 'Зависит от болезни',
        effects: text, progression: 'Общей проверки развития нет.', treatment: 'См. отдельную карточку болезни.',
        impactTags: ['Справочный материал'], transmissionTags: ['Особый способ'], treatmentTags: [], progressionTags: [], pace: 'Дни',
        changes: [fevers ? 'У каждой из пяти болезней свой профиль заражения.' : 'Для Shaking Plague в таблице нет отдельной строки с параметрами.'], ruleIds: [], dc: [], questions: [],
    };
}
export const realmsConversions: Record<string, ReviewedOverride> = Object.fromEntries([
    ...rows.flatMap(row => row[0].map(index => ['disease-' + index, convert(row, index)])),
    ['disease-187', group(true)], ['disease-258', group(false)], ['disease-259', group(false)],
]);
