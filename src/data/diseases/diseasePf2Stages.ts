import type { ReviewedOverride } from './diseaseConversions';
import { referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';
import { DISEASE_PATHFINDER_VERSION, DISEASE_SOURCE_VERSION, DISEASE_SUPPLEMENT_VERSION } from './diseaseConversionRules.ts';

export const DISEASE_PF2_STAGE_VERSION = 'disease-2024-2026-12-12-v10';
type Spec = {
    source: [slug: string, aon: number, level: number, dc: number, book: string];
    summary: string;
    exposure: string;
    onset: string;
    transmission: string[];
    effects: string[];
    impact: string[];
    rules?: string[];
    changes: string[];
    cure?: string;
    virulent?: true;
    lethal?: true;
    intervals?: string;
    penalties?: number[];
    url?: string;
    sourceId?: string;
    will?: boolean;
    creature?: boolean;
};
const core = 'GM Core, с. 88';
const hands = 'Pathfinder №164, Hands of the Devil';
const paralysis = 'Парализован.';
const carrier = 'Носитель без симптомов.';
const cannotSpeak = 'Нельзя говорить, включая вербальные компоненты заклинаний.';
export const gmGuideUrl = 'https://pathfinder2.dragonlash.com/rules/gamemastery-guide/tools/afflictions/diseases/';
const exposureNote = 'Способ воздействия выбран для игры. В блоке болезни универсальное условие заражения не задано.';
const tetanus = ['Неуклюжесть 1.', 'Неуклюжесть 2. ' + cannotSpeak, 'Паралич со спазмами. Носитель Парализован.', 'Смерть.'];
const weeks = 'На стадии 1 проверка через неделю, на стадиях 2–3 через сутки.';
function undeadFever(ghast: boolean): Spec {
    const dice = ghast ? '3к8' : '2к6';
    const half = dice + ' некротического урона. Восстановление хитов из любых источников уменьшается вдвое с округлением вниз.';
    const none = dice + ' некротического урона. Лечение не приносит пользы.';
    return {
        source: ghast ? ['ghastfever', 219, 2, 16, 'Bestiary, с. 169, Ghast'] : ['ghoulfever', 218, 1, 15, 'Bestiary, с. 168, Ghoul'],
        sourceId: ghast ? 'pf2-legacy-ghastfever' : 'pf2-legacy-ghoulfever',
        creature: true, onset: 'Мгновенно', transmission: ['Рана или укус'],
        exposure: ghast ? 'Попадание укусом гаста.' : 'Попадание укусом гуля.',
        summary: `Первые сутки носительство. На стадиях 2–5 по ${dice} отрицательного урона, лечение на 2–3 вдвое слабее, на 4–5 не помогает. Стадия 6 убивает, в следующую полночь жертва восстаёт как ${ghast ? 'ghast' : 'ghoul'}.`,
        effects: [carrier, half, half, none, none, `Смерть. В ближайшую следующую полночь жертва восстаёт как ${ghast ? 'Гаст' : 'Гуль'} 2024 под управлением мастера.`],
        lethal: true, impact: ['Урон', 'Снижение восстановления', 'Смерть', 'Превращение'],
        changes: ['Сл и уровень взяты из блока базового существа. Паралич от самой атаки разрешается отдельно. Отрицательный урон заменён некротическим. Правило PF1 о числе Костей Хитов здесь не применяется.'],
    };
}

const legacy = 'https://pathfinder2e.org/browse/afflictions/index.html#';
export const pf2Supplement: Record<string, Spec> = {
    'disease-290': undeadFever(true),
    'disease-291': undeadFever(false),
    'disease-292': {
        source: ['guanofungus', 0, 3, 18, 'Pathfinder №151, The Show Must Go On, Guano Fungus'],
        sourceId: 'pf2-guano-fungus', url: 'https://pf2.d20pfsrd.com/disease/guano-fungus/',
        summary: 'Контакт. Летучие мыши невосприимчивы. Enfeebled 1–3 не уменьшается до излечения. На 3 Sickened не ниже 1, затем потеря сознания и смерть.',
        onset: 'Мгновенно', exposure: 'Контакт с поражённым грибком гуано. Летучие мыши невосприимчивы.', transmission: ['Контакт'],
        effects: ['Слабость 1.', 'Слабость 2.', 'Слабость 3 и Тошнота 1.', 'Без сознания.', 'Смерть.'],
        intervals: 'Проверяйте раз в сутки. До излечения сохраняйте наибольшую полученную Слабость и возникшую Тошноту даже при смене стадии.',
        rules: ['pf2-enfeebled', 'pf2-locked-sickened'], penalties: [0, 0, 1, 1], lethal: true,
        impact: ['Модификаторы', 'Состояния', 'Смерть'],
        changes: ['Исходный блок найден в PF2 SRD. Нижняя граница Тошноты 1 в этой конверсии сохраняется до окончания болезни.'],
    },
    'disease-295': {
        source: ['waterbornezombierot', 0, 1, 16, 'Book of the Dead, с. 197'],
        sourceId: 'pf2-legacy-waterbornezombierot', url: 'https://anyflip.com/mysbp/ewjq/basic/151-200',
        summary: 'В печатном профиле отдельной инкубации нет. Сутки носительства, затем три стадии по 1к6 отрицательного урона. Он не лечится до излечения. Смерть и немедленное превращение в plague zombie.',
        onset: 'Мгновенно', exposure: 'Питьё из осквернённого источника или питаемой им реки.', transmission: ['Вода и пища'],
        effects: [carrier, ...Array<string>(3).fill('1к6 некротического урона. Этот урон не заживает до излечения.'), 'Смерть. Немедленно восстаёт чумный зомби под управлением мастера. Используйте Зомби 2024. Его останки могут осквернять воду.'],
        lethal: true, rules: ['pf2-unhealed'], impact: ['Урон', 'Снижение восстановления', 'Смерть', 'Превращение'],
        changes: ['В электронном указателе указан Onset 1 час. Выбрана версия книги без этой задержки. Первый эффект выбранной стадии применяется сразу. Снижение Сл в источнике не влияет на проверки уже заражённых.', 'Отрицательный урон заменён некротическим. Выбран профиль Зомби 2024 с передачей через воду. Ожидания до полуночи нет.'],
    },
    'disease-303': {
        source: ['chokingdeath', 34, 6, 22, core],
        summary: 'Сутки инкубации. Охриплость, Drained 1, затем Drained 2 с потерей речи, смерть.',
        onset: '1 день', exposure: 'Контакт с очагом удушающей смерти, указанным мастером.', transmission: ['Контакт'],
        effects: ['Охриплость без механических ограничений.', 'Истощение жизненной силы 1.', 'Истощение жизненной силы 2. ' + cannotSpeak, 'Смерть.'],
        penalties: [0, 1, 2], rules: ['drained'], lethal: true, impact: ['Снижение максимума хитов', 'Модификаторы', 'Состояния', 'Смерть'],
        changes: [exposureNote, 'Потеря речи наступает на третьей стадии. Drained определяется текущей стадией.'],
    },
    'disease-304': {
        source: ['crimsonooze', 39, 15, 34, 'GM Core, с. 89'],
        summary: 'Поражена кисть. Clumsy 1–3, кровотечение при использовании руки, затем Stupefied 2–3 и потеря функции кисти. На 5 Confused не снимается уроном. На 6 смерть. До 4 доступно особое излечение.',
        exposure: 'Касание багровой слизи кистью. Отметьте поражённую кисть.', onset: 'Мгновенно', transmission: ['Контакт'],
        effects: ['Неуклюжесть 1.', 'Неуклюжесть 2. Использование поражённой кисти вызывает продолжающееся кровотечение 3к6.',
            'Неуклюжесть 2 и Помрачение 2. Поражённой кистью нельзя пользоваться.',
            'Неуклюжесть 3 и Помрачение 3. Функция кисти утрачена навсегда, включая время после излечения.',
            'Спутанность при багровой слизи. Получение урона её не снимает.', 'Смерть.'],
        cure: 'До первого достижения стадии 4 утрата поражённой конечности также прекращает болезнь. Отметьте достижение стадии 4 даже после отката. Восстановление утраченной функции требует отдельного эффекта «Регенерации».',
        rules: ['pf2-clumsy', 'stupefied', 'pf2-bleed', 'pf2-crimson-confusion'], virulent: true, lethal: true,
        impact: ['Модификаторы', 'Урон', 'Состояния', 'Стойкие последствия', 'Смерть'],
        changes: ['Для постоянной потери функции выбрана «Регенерация». Спутанность не передаёт болезнь укусом. Пропуск стадии при критическом провале не применяет эффект пропущенной стадии.'],
    },
    'disease-305': {
        source: ['dysentery', 0, 4, 19, 'Pathfinder №146, Cult of Cinders, с. 71'],
        sourceId: 'pf2-legacy-dysentery', url: legacy + 'dysentery',
        summary: 'После суток инкубации Sickened 1 до излечения. На второй стадии добавляется Fatigued.',
        onset: '1 день', exposure: 'Питьё воды из указанного мастером очага.', transmission: ['Вода и пища'],
        effects: ['Тошнота 1.', 'Тошнота 1 и Усталость PF2.'], penalties: [1, 1], rules: ['pf2-locked-sickened', 'pf2-fatigue'],
        impact: ['Модификаторы', 'Утомлённость'], changes: [exposureNote, 'Критический провал заражения сразу выводит на последнюю стадию после инкубации. Она обратима.'],
    },
    'disease-308': {
        source: ['nightmarefever', 37, 8, 25, 'GM Core, с. 89'],
        summary: 'Оккультный недуг. Урон от кошмаров и Fatigued сохраняются до излечения. На стадиях 3–4 при рубящем уроне дополнительный Will против страха или паралича. На 5 потеря сознания.',
        onset: 'Мгновенно', exposure: 'Пробуждение после сверхъестественного кошмара, указанного мастером.', transmission: ['Магия'], will: true,
        effects: ['2к6 рубящего урона и Усталость PF2.', '4к6 рубящего урона и Усталость PF2.',
            '4к6 рубящего урона и Усталость PF2. При любом рубящем уроне, включая этот, спасбросок Мудрости против Сл болезни. При провале или критическом провале Страх 2.',
            '6к6 рубящего урона и Усталость PF2. При любом рубящем уроне, включая этот, такой же спасбросок Мудрости. При любом провале носитель Парализован до конца своего следующего хода.',
            '6к6 рубящего урона и потеря сознания до выхода со стадии.'],
        intervals: 'Проверяйте раз в сутки. Урон самой болезни не заживает, возникшая Усталость сохраняется до излечения. Дополнительные спасброски не меняют стадию. В варианте с дробящим или колющим уроном замените тип и для урона, и для условия дополнительного броска.',
        rules: ['pf2-unhealed', 'pf2-fatigue', 'pf2-dream-fear'], penalties: [1, 1, 1, 1],
        impact: ['Урон', 'Утомлённость', 'Снижение восстановления', 'Состояния'],
        changes: [exposureNote, 'Использована длительность паралича из GM Core. Для последней стадии без указанного интервала приняты сутки. Will перенесён на Мудрость.'],
    },
};
export const pf2Specs: Record<string, Spec> = {
    ...pf2Supplement,
    'disease-288': {
        source: ['blueblisters', 42, 3, 17, 'Pathfinder №163, Ruins of Gauntlight, с. 44'],
        summary: 'Sickened 1, затем дополнительно Drained 1. На 3 Sickened 2 и Drained 1, на 4 оба равны 2. Тошнота не уменьшается до излечения.',
        onset: '1 день', exposure: 'Контакт с очагом синих волдырей в приключении.', transmission: ['Контакт'],
        effects: ['Тошнота 1.', 'Тошнота 1 и Истощение жизненной силы 1.', 'Тошнота 2 и Истощение жизненной силы 1.', 'Тошнота 2 и Истощение жизненной силы 2.'],
        intervals: 'На стадиях 1–2 проверяйте через сутки, на 3–4 через неделю.', virulent: true, penalties: [1, 1, 2, 2],
        impact: ['Модификаторы', 'Снижение максимума хитов'], rules: ['pf2-locked-sickened', 'drained'],
        changes: [exposureNote, 'Значение Drained определяется текущей стадией, при его снижении возвращается только максимум хитов.'],
    },
    'disease-289': {
        source: ['fungalrot', 44, 6, 22, hands + ', с. 18'],
        summary: 'Sickened 1–3, на 2 и 3 дополнительно Slowed 1 и 2. Затем бессознательное состояние и смерть. Значение Sickened не уменьшается.',
        onset: '1 час', exposure: 'Попадание в облако спор грибковой гнили.', transmission: ['Воздух и споры'],
        effects: ['Тошнота 1.', 'Тошнота 2. Нельзя совершать Бонусные действия.', 'Тошнота 3. В свой ход можно только переместиться или совершить одно действие. Бонусные действия недоступны.', 'Без сознания.', 'Смерть.'],
        lethal: true, penalties: [1, 2, 3, 3], impact: ['Модификаторы', 'Состояния', 'Смерть'], rules: ['pf2-locked-sickened'],
        changes: [exposureNote, 'Во второй стадии источник пропускает интервал. Взяты сутки, как на соседних стадиях. Slowed перенесено ограничением действий.'],
    },
    'disease-293': {
        source: ['scarletleprosy', 32, 4, 19, core],
        summary: '2d6 дробящего урона на 1–2. При получении Wounded на 2 дополнительно +1. На 3 урон 4d6, лечения нет. Урон болезни не лечится до её окончания.',
        onset: '1 день', exposure: 'Контакт с источником алой проказы, отмеченным мастером.', transmission: ['Контакт'],
        effects: ['2к6 дробящего урона.', '2к6 дробящего урона. Если носитель восстанавливает хиты после падения до 0, отметьте рану. При следующем падении до 0 до излечения начните с одного проваленного спасброска от смерти и снимите отметку. Больше одной отметки не бывает.',
            '4к6 дробящего урона. Никаким способом нельзя восстановить хиты на этой стадии. На всех стадиях записывайте урон самой болезни как незаживающий до излечения.'],
        rules: ['pf2-unhealed'], virulent: true, impact: ['Урон', 'Снижение восстановления', 'Опасный исход'],
        changes: [exposureNote, 'Добавочное Wounded заменено отметкой риска при следующем падении до 0. Последняя стадия продолжает наносить урон при повторах.'],
    },
    'disease-294': {
        source: ['velstractetanus', 43, 6, 21, hands + ', с. 12'],
        summary: 'Clumsy 1, затем Clumsy 2 и немота. Далее паралич и смерть.',
        onset: '1d4 дня', exposure: 'Рана от цепи вельстрака, передающей этот недуг.', transmission: ['Рана или укус'],
        effects: [tetanus[0], tetanus[1], paralysis, 'Смерть.'], intervals: weeks, virulent: true, lethal: true,
        impact: ['Модификаторы', 'Состояния', 'Смерть'], rules: ['pf2-clumsy'],
        changes: ['Для вельстрака сохранены особая инкубация и Virulent. После инкубации первая стадия длится неделю.'],
    },
    'disease-298': {
        source: ['blindingsickness', 35, 7, 23, 'GM Core, с. 89'],
        summary: 'Бессимптомное носительство, Enfeebled 1 и 2, затем Enfeebled 2 с постоянной слепотой, Enfeebled 4, потеря сознания, смерть.',
        onset: 'Мгновенно', exposure: 'Питьё заражённой воды или укус существа, передающего слепящую болезнь.', transmission: ['Вода и пища', 'Рана или укус'],
        effects: [carrier, 'Слабость 1.', 'Слабость 2.', 'Слабость 2. Носитель Ослеплён бессрочно, в том числе после излечения.', 'Слабость 4.', 'Без сознания.', 'Смерть.'],
        lethal: true, rules: ['pf2-enfeebled'], impact: ['Модификаторы', 'Слепота', 'Состояния', 'Смерть'],
        cure: 'Возникшую слепоту снимайте отдельным эффектом, устраняющим Ослепление.',
        changes: ['Первые сутки без симптомов входят в стадию 1. При прыжке с 3 сразу на 5 слепота пропущенной стадии не возникает.'],
    },
    'disease-299': {
        source: ['bogrot', 26, 0, 13, core],
        summary: 'Clumsy 1. Затем дополнительно −5 футов скорости. На 3 Clumsy 2 и −10 футов скорости. В источнике отдельно упомянута утрата поражённых конечностей.',
        onset: '1 день', exposure: 'Продолжительное путешествие с промокшими ногами по заражённому болоту.', transmission: ['Контакт'],
        effects: ['Неуклюжесть 1.', 'Неуклюжесть 1. Скорость ходьбы −5 футов, минимум 0.', 'Неуклюжесть 2. Скорость ходьбы −10 футов, минимум 0.'],
        rules: ['pf2-clumsy'], impact: ['Модификаторы'],
        cure: 'Если в ходе приключения персонаж лишается всех поражённых конечностей, болезнь также заканчивается.',
        changes: ['В записи AoN перед Clumsy 2 повторён номер третьей стадии. Применено указанное при состоянии значение 2.'],
    },
    'disease-300': {
        source: ['bonechill', 33, 5, 20, core],
        summary: 'Clumsy 1–3. На 2 урон холодом не лечится до излечения. На 3–4 холодная погода на категорию опаснее. На 4 паралич.',
        onset: '1 день', exposure: 'Раненый герой находится под действием продолжающегося урона холодом. Для игры раненым считается тот, кто в этой сцене уже падал до 0 хитов.', transmission: ['Стихийный урон'],
        effects: ['Неуклюжесть 1.', 'Неуклюжесть 2. С этого момента до излечения записывайте получаемый урон холодом как незаживающий.',
            'Неуклюжесть 3. Обычный мороз для носителя считается экстремальным холодом. При уже экстремальном холоде спасброски от погоды совершаются с Помехой.', paralysis + ' Сохраняется повышенная опасность холода стадии 3.'],
        rules: ['pf2-clumsy', 'pf2-unhealed'], impact: ['Состояния', 'Модификаторы', 'Снижение восстановления'],
        changes: ['Перенос Wounded и градаций холода задан проектом. Проверки на стадии 4 продолжаются.'],
    },
    'disease-302': {
        source: ['bubonicplague', 31, 3, 17, core],
        summary: 'Fatigued до излечения. Затем добавляется Enfeebled 2. На 3 Enfeebled 3 и каждые 1d20 минут приступ persistent bleed 1d6.',
        onset: '1 день', exposure: 'Событие заражения бубонной чумой в приключении.', transmission: ['Особый способ'],
        effects: ['Усталость PF2 до излечения.', 'Усталость PF2 и Слабость 2.', 'Усталость PF2 и Слабость 3. Через каждые 1к20 минут начинается кровотечение. В конце каждого своего хода получите 1к6 рубящего урона, затем бросьте к20 без модификаторов. При 15 и выше кровотечение прекращается. Вне боя ход равен 6 секундам. Одновременные кровотечения не складываются.'],
        penalties: [1, 1, 1], rules: ['pf2-fatigue', 'pf2-enfeebled'], impact: ['Модификаторы', 'Урон'],
        changes: [exposureNote, 'Новые приступы возникают только на стадии 3. Начатое кровотечение заканчивается отдельным броском.'],
    },
    'disease-306': {
        source: ['malaria', 30, 2, 16, core],
        summary: 'Sickened 1, затем 2. С третьей стадии сохраняется повторение болезни через 1d4 месяца даже после излечения. Далее потеря сознания и смерть.',
        onset: '10 дней', exposure: 'Укус насекомого, передающего эту болезнь в приключении.', transmission: ['Укус'],
        effects: ['Тошнота 1.', 'Тошнота 2.', 'Тошнота 2. Запишите рецидив. После окончания болезни каждые 1к4 месяца начинается новый эпизод со стадии 1 без проверки заражения и инкубации. Пока эпизод активен, новый не накладывается.', 'Без сознания.', 'Смерть.'],
        penalties: [1, 2, 2, 2], rules: ['pf2-locked-sickened'], lethal: true, impact: ['Модификаторы', 'Состояния', 'Смерть', 'Стойкие последствия'],
        cure: 'Завершение текущего эпизода не отменяет уже записанные рецидивы.',
        changes: ['Для повторных эпизодов проект задаёт момент начала и стадию. Отдельно фиксируйте дату в календаре кампании.'],
    },
    'disease-309': {
        source: ['scarletfever', 27, 1, 13, core],
        summary: 'Sickened 1, затем 2, затем 3 с потерей речи. Финал — смерть. Уменьшать Sickened до излечения нельзя.',
        onset: '2 дня', exposure: 'Контакт с очагом скарлатины по сценарию мастера.', transmission: ['Контакт'],
        effects: ['Тошнота 1.', 'Тошнота 2.', 'Тошнота 3. ' + cannotSpeak, 'Смерть.'],
        rules: ['pf2-locked-sickened'], penalties: [1, 2, 3], lethal: true, impact: ['Модификаторы', 'Состояния', 'Смерть'], changes: [exposureNote],
    },
    'disease-310': {
        source: ['sewerhaze', 36, 7, 23, 'GM Core, с. 89'],
        summary: 'Stupefied 2. Затем добавляется Drained 2. На 3 оба состояния равны 3.',
        onset: '3 дня', exposure: 'Воздействие канализационной дымки в отмеченной мастером области.', transmission: ['Воздух и споры'],
        effects: ['Помрачение 2.', 'Помрачение 2 и Истощение жизненной силы 2.', 'Помрачение 3 и Истощение жизненной силы 3.'],
        penalties: [0, 2, 3], rules: ['stupefied', 'drained'], virulent: true, impact: ['Модификаторы', 'Снижение максимума хитов'],
        changes: [exposureNote, 'Оба значения соответствуют текущей стадии. Помрачение само по себе не штрафует спасбросок Телосложения.'],
    },
    'disease-311': {
        source: ['tetanus', 28, 1, 14, core],
        summary: 'Clumsy 1, затем Clumsy 2 и потеря речи. На 3 паралич со спазмами. На 4 смерть.',
        onset: '10 дней', exposure: 'Воздействие болезни через открытую рану в приключении.', transmission: ['Рана или укус'],
        effects: tetanus, intervals: weeks, lethal: true, rules: ['pf2-clumsy'], impact: ['Модификаторы', 'Состояния', 'Смерть'],
        changes: ['Применяется обычное снижение стадий PF2. Два успеха подряд требуются только варианту вельстрака.'],
    },
    'disease-312': {
        source: ['tuberculosis', 29, 1, 15, core],
        summary: 'Недельные стадии. Носитель, затем кашель с flat check 5, затем 15 и Fatigued. Потеря сознания и смерть.',
        onset: '1 нед.', exposure: 'Воздействие сюжетного очага туберкулёза.', transmission: ['Особый способ'],
        effects: [carrier, 'Из-за кашля перед заклинанием с Концентрацией или активацией предмета, требующей Концентрации, бросьте к20 без модификаторов. При результате ниже 5 действие потрачено впустую, ячейка и заряд сохраняются.',
            'Усталость PF2 и тот же бросок от кашля, теперь требуется 15 и выше.', 'Без сознания.', 'Смерть.'],
        intervals: 'Интервал каждой стадии до смерти — неделя.', lethal: true, rules: ['pf2-fatigue'], penalties: [0, 0, 1, 0],
        impact: ['Модификаторы', 'Состояния', 'Смерть'], changes: [exposureNote, 'Признак concentrate приближён к требованию Концентрации в 2024. Эти понятия не полностью совпадают. Бросок без бонуса не пересчитывается как спасбросок.'],
    },
};

function convert(id: string, s: Spec): ReviewedOverride {
    const [slug, aon, level, dc, book] = s.source;
    const proficiency = level < 3 ? 2 : 4;
    const item = level >= 7 ? 1 : 0;
    const sourceBonus = level + proficiency + 3 + item;
    const targetDc = referenceDiseaseDc(dc, sourceBonus, 5);
    const ability = s.will ? 'Мудрости' : 'Телосложения';
    const url = s.url ?? (s.creature ? 'https://2e.aonprd.com/Monsters.aspx?ID=' + aon + '&NoRedirect=1' : 'https://2e.aonprd.com/Diseases.aspx?ID=' + aon);
    const exposure = id === 'disease-295'
        ? ' После удаления останков из источника за каждый полный час уменьшайте Сл нового заражения на 1. Через 1–5 часов это Сл 14, 13, 12, 11 и 10 соответственно. Через 6 часов вода безопасна. Для уже заболевших Сл развития остаётся 15. Стадия действует сразу.'
        : ' Примените эффекты после инкубации.';
    const timing = s.intervals ?? 'Интервал между проверками — сутки.';
    const virulence = s.virulent
        ? ' Virulent. Первый обычный успех сохраняет стадию, два обычных успеха подряд снижают её на 1. Критический успех сразу снижает на 1. После снижения стадии или любого провала обнулите серию.'
        : '';
    return {
        version: id === 'disease-295' ? DISEASE_SOURCE_VERSION : id in pf2Supplement ? DISEASE_SUPPLEMENT_VERSION : DISEASE_PF2_STAGE_VERSION,
        source: { id: s.sourceId ?? 'pf2-aon-' + slug, url,
            edition: book.startsWith('GM Core') ? 'PF2 Remaster' : 'PF2', locator: book,
            summary: `Уровень${s.creature ? ' существа' : ''} ${level}, ${s.will ? 'Will' : 'Fortitude'} ${dc}${s.virulent ? ', Virulent' : ''}. ${s.summary}` },
        infection: `${s.exposure} Спасбросок ${ability} Сл ${targetDc} по четырём исходам PF2. При провале начните со стадии 1, при критическом провале со стадии 2. При добавлении случая выберите результат воздействия.${exposure}`,
        incubation: s.onset, infectionDc: targetDc,
        effects: s.effects.map((effect, i) => `**Стадия ${i + 1}:** ${effect}`).join('\n'),
        progression: `${timing} Спасбросок ${ability} Сл ${targetDc} по четырём исходам PF2.${virulence} ${s.lethal ? 'После смерти проверки прекращаются.' : 'На последней стадии проверки продолжаются. Дальнейшее ухудшение повторяет её эффект.'}`,
        treatment: 'Стадия 0 или «Высшее восстановление» по приложенному правилу прекращает болезнь.' + (s.cure ? ' ' + s.cure : ''),
        transmissionTags: s.transmission, impactTags: s.impact, progressionTags: s.virulent ? ['Стадии', 'Успехи подряд'] : ['Стадии'],
        pace: 'Дни', treatmentTags: ['Спасброски', 'Восстановление высшего круга'],
        dc: [{ purpose: 'Заражение и развитие', method: 'reference-profile', sourceDc: dc, targetDc, sourceBonus, targetBonus: 5,
            note: `Эталон PF2 +${sourceBonus}. Уровень ${level}, владение +${proficiency}, ${s.will ? 'Мудрость' : 'Телосложение'} +3, предмет +${item}. У героя 2024 принят бонус +5. Четыре исхода сохраняются при одинаковом штрафе к броску.` }],
        changes: s.changes, ruleIds: ['pf2-stages', ...(s.rules ?? []), 'restoration'],
    };
}

// A different onset or trigger warrants a separate playable profile.
const tuberculosis = pf2Specs['disease-312'];
const sewerHaze = pf2Specs['disease-310'];
const preRemaster: Record<string, Spec> = {
    'disease-306': {
        source: ['malaria', 0, 7, 23, 'Pathfinder №146, Cult of Cinders, с. 71'],
        url: legacy + 'malaria', sourceId: 'pf2-legacy-malaria',
        summary: 'Две суточные стадии. Сначала Fatigued, которое сохраняется до излечения. Затем Enfeebled 1. Отдельного рецидива нет.',
        exposure: 'Укус насекомого во время стоянки в джунглях.', onset: '1к6 + 6 дней', transmission: ['Укус'],
        effects: ['Усталость PF2 до излечения.', 'Слабость 1. Сохраняйте Усталость PF2, если она уже возникла.'],
        rules: ['pf2-fatigue', 'pf2-enfeebled'], impact: ['Модификаторы', 'Утомлённость'],
        changes: ['При критическом провале заражения начните со стадии 2 после инкубации. Эффекты пропущенной стадии 1 не возникают. При снижении до стадии 1 Усталость возникает и сохраняется до излечения.'],
    },
    'disease-310': {
        ...sewerHaze, source: ['sewerhaze', 0, 7, 23, 'Gamemastery Guide, с. 119'],
        url: gmGuideUrl, sourceId: 'pf2-legacy-sewerhaze', onset: '2 дня',
        changes: [...sewerHaze.changes, 'В Gamemastery Guide инкубация занимает двое суток. В GM Core срок увеличен до трёх суток.'],
    },
    'disease-312': {
        ...tuberculosis, source: ['tuberculosis', 0, 1, 15, 'Gamemastery Guide, с. 118'],
        url: gmGuideUrl, sourceId: 'pf2-legacy-tuberculosis',
        summary: 'Недельные стадии. После носительства кашель мешает заклинаниям с вербальным компонентом и предметам с командным словом. На стадии 2 требуется flat check 5, на стадии 3 уже 15 и добавляется Fatigued. Затем потеря сознания и смерть.',
        effects: [carrier, 'Перед заклинанием с вербальным компонентом или активацией предмета командным словом бросьте к20 без модификаторов. При результате ниже 5 действие потрачено впустую, ячейка и заряд сохраняются.', ...tuberculosis.effects.slice(2)],
        changes: [exposureNote, 'Проверяется необходимость говорить. Концентрация сама по себе кашель не вызывает. На третьей стадии порог броска от кашля повышается до 15.'],
    },
};

export const pf2LegacyVariants: Record<string, ReviewedOverride> = Object.fromEntries(
    Object.entries(preRemaster).map(([id, spec]) => {
        const result = convert(id, spec);
        result.version = DISEASE_PATHFINDER_VERSION;
        result.variantId = spec.sourceId;
        result.source.edition = id === 'disease-306' ? 'PF2 · Cult of Cinders' : 'PF2 · Gamemastery Guide';
        return [id, result];
    }),
);

export const pf2StageConversions: Record<string, ReviewedOverride> = Object.fromEntries(
    Object.entries(pf2Specs).map(([id, spec]) => [id, convert(id, spec)]),
);
