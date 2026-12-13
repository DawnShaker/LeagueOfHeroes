import type { DiseaseConversion, DiseaseDcConversion } from '../../types/diseases/disease';
import type { ReviewedOverride } from './diseaseConversions';
import { referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';

export const DISEASE_FOUR_E_FIXED_VERSION = 'disease-2024-2026-12-12-v7';

export const original4e = (id: number, slug: string, locator: string, summary: string): DiseaseConversion['source'] => ({
    id: `4e-${id}`, edition: 'D&D 4e', locator, summary,
    url: `https://www.dyasdesigns.com/dnd4e/static-site/disease/disease${id}-${slug}.html`,
});
export const fourEThresholds = (level: number, lower: number, upper: number): DiseaseDcConversion[] => {
    // Trained Endurance (+5), Constitution +3, half level; target Constitution save +5.
    const sourceBonus = Math.floor(level / 2) + 8;
    return [[lower, 'Нижний порог развития'], [upper, 'Верхний порог развития']].map(([dc, purpose]) => ({
        purpose: String(purpose), method: 'reference-profile', sourceDc: Number(dc),
        targetDc: referenceDiseaseDc(Number(dc), sourceBonus, 5), sourceBonus, targetBonus: 5,
        note: `Эталон 4e: Endurance +${sourceBonus} (½ уровня ${level}, обучение +5, Телосложение +3); целевой спасбросок +5. Сохраняется число на d20 для этого профиля; сравнение двух порогов не заменяется серией успехов.`,
    }));
};
export const fourEExposure: DiseaseDcConversion = {
    purpose: 'Первичное заражение', method: 'reference-profile', sourceDc: 10, targetDc: 15,
    sourceBonus: 0, targetBonus: 5,
    note: 'Обычный saving throw 4e после столкновения: 10+ без модификатора, 55% успеха. В этой конверсии — спасбросок Телосложения Сл 15; с +5 также 55%. Это отдельная калибровка заражения, не Endurance развития.',
};

type FixedSpec = Pick<ReviewedOverride, 'effects' | 'transmissionTags' | 'impactTags' | 'ruleIds' | 'changes'> & {
    source: DiseaseConversion['source'];
    thresholds: [level: number, lower: number, upper: number];
    exposure: DiseaseDcConversion | null;
    infection: (dc: number | null) => string;
    extraDc?: DiseaseDcConversion[];
    treatment?: string;
};

function fixed({ source, thresholds, exposure, infection, extraDc = [], treatment = '', ...spec }: FixedSpec): ReviewedOverride {
    const checks = fourEThresholds(...thresholds);
    const [low, high] = checks.map(item => item.targetDc);
    const [level, lower, upper] = thresholds;
    const infectionDc = exposure?.targetDc ?? null;
    return {
        ...spec,
        version: DISEASE_FOUR_E_FIXED_VERSION,
        source: { ...source, summary: `Уровень ${level}. Пороги Endurance после длительного отдыха на стадиях 1–2 — ${lower} и ${upper}. ${source.summary}` },
        infection: infection(infectionDc), infectionDc,
        incubation: 'Мгновенно',
        progression: `В конце Продолжительного отдыха на стадии 1 или 2 сделайте спасбросок Телосложения. Итог ниже ${low} повышает стадию на 1, ${low}–${high - 1} оставляет её прежней, ${high} и выше уменьшает на 1. На стадии 3 проверки прекращаются.`,
        treatment: `Стадия 0 или «Высшее восстановление» по приложенному правилу прекращает болезнь.${treatment ? ' ' + treatment : ''}`,
        pace: 'Дни',
        progressionTags: ['Стадии', 'После отдыха'],
        treatmentTags: ['Спасброски', 'Медицина', 'Восстановление высшего круга'],
        ruleIds: ['4e-stages', ...spec.ruleIds, 'restoration'],
        dc: [...(exposure ? [exposure] : []), ...checks, ...extraDc],
    };
}

// A disease attack hits on equality. Reverse the die so the patient rolls to avoid it.
export function fortitudeAttack(attack: number, defense: number, against: 'Fortitude' | 'Will' = 'Fortitude'): DiseaseDcConversion {
    const needed = 22 - (defense - attack);
    return {
        purpose: 'Первичное заражение', method: 'design', sourceDc: null, targetDc: needed + 5,
        note: `Вместо атаки +${attack} против принятой для расчёта ${against} ${defense} носитель делает спасбросок ${against === 'Will' ? 'Мудрости' : 'Телосложения'}. При бонусе +5 результат ${needed}+ на d20 даёт тот же шанс избежать заражения, что промах в 4e. Это выбор профиля проекта.`,
    };
}

const noHealing = 'Все Кости Хитов недоступны для лечения. Носитель не может восстанавливать хиты, в том числе от отдыха и магии. Временные хиты разрешены.';
const healingAfter = 'Снятие запрета на лечение само по себе не возвращает хиты.';
const fieldsExposure: DiseaseDcConversion = {
    purpose: 'Пребывание на полях смерти', method: 'reference-profile', sourceDc: 16,
    sourceBonus: 12, targetBonus: 5, targetDc: referenceDiseaseDc(16, 12, 5),
    note: 'Endurance Сл 16 при бонусе +12 на 8-м уровне требует 4+ на кубике. У спасброска с бонусом +5 сразу и в последующие дни та же граница.',
};
type FeverSpec = {
    source: [number, string, string];
    thresholds: FixedSpec['thresholds'];
    trigger: string;
    exposure: 'bite' | 'fields' | 'harpy' | 'guard';
    keepReserve: boolean;
};

function fever({ source, thresholds, trigger, exposure, keepReserve }: FeverSpec): ReviewedOverride {
    const fields = exposure === 'fields';
    const guard = exposure === 'guard';
    const transmission = fields ? 'Пришельцы проверяют Endurance Сл 16 спустя несколько часов и далее ежедневно. Выздоровление или неделя без заражения дают защиту на этих полях.'
        : guard ? 'Укус стража сразу передаёт болезнь.' : 'После столкновения один спасбросок от заражения.';
    const defense = 'Штраф −2 к КД и спасброскам Силы, Ловкости и Телосложения.';
    return fixed({
        source: original4e(...source, `${trigger}. ${transmission} На стадии 1 потерян один healing surge. На стадии 2 −2 к AC, Fortitude и Reflex${keepReserve ? ' и потеря одного surge' : ' без потери surge'}. На стадии 3 те же штрафы, нет surges и восстановления хитов.`),
        thresholds,
        exposure: fields ? fieldsExposure : guard ? null : fourEExposure,
        infection: dc => {
            if (fields) return `Персонаж, прибывший извне, совершает спасбросок Телосложения Сл ${dc} через 4 часа на полях смерти (Charnel Fields) и затем за каждый следующий день пребывания. Провал начинает стадию 1. После выздоровления или семи дней подряд на этих полях без заражения носитель больше не заражается этой болезнью здесь.`;
            if (guard) return `${trigger}. При попадании сразу наступает стадия 1. Отдельного спасброска заражения нет. В человеческом облике страж не кусает.`;
            return `${trigger}. Если атака попала, в конце столкновения сделайте один спасбросок Телосложения Сл ${dc} независимо от числа попаданий, передающих эту болезнь. Провал начинает стадию 1.`;
        },
        effects: `**Стадия 1:** сокращение запаса восстановления 1.\n**Стадия 2:** ${keepReserve ? 'Сокращение запаса восстановления остаётся равным 1.' : 'Ограничение одной Кости Хитов снимается.'} ${defense} Штраф этой болезни не применяется к её собственной проверке развития.\n**Стадия 3:** ${defense} ${noHealing}`,
        treatment: healingAfter,
        transmissionTags: [fields ? 'Особый способ' : exposure === 'harpy' ? 'Контакт' : 'Рана или укус'],
        impactTags: ['Кости Хитов', 'Модификаторы', 'Снижение восстановления'],
        ruleIds: ['healing-reserve', '4e-defenses'],
        changes: [
            fields ? 'Несколько часов для игры определены как четыре. Защита действует только на этих полях. Отдельно отмечайте дни пребывания и полученную защиту.'
                : guard ? 'В блоке Wererat Sewer Guard сказано о заражении от попадания. Сл 16 прежней адаптации убрана.'
                : 'Для заражения и изменения стадии используются разные броски. Выздоровление определяется текущей стадией.',
            'В 4e штраф Fortitude не снижал Endurance. Для сохранения вероятностей сделано исключение для проверки развития именно этой болезни. На остальные спасброски штраф действует.',
        ],
    });
}

export const fourEFixedConversions: Record<string, ReviewedOverride> = {
    'disease-034': fever({
        source: [64, 'charnel-fields-filth-fever', 'Neverwinter Campaign Setting, с. 220, Charnel Fields, Rot and Ruin'],
        thresholds: [8, 12, 16], trigger: 'Поля смерти (Charnel Fields)', exposure: 'fields', keepReserve: true,
    }),
    'disease-040': fever({
        source: [19, 'dire-rat-filth-fever', 'Monster Vault, с. 298, Dire Rat'],
        thresholds: [1, 8, 12], trigger: 'Укус лютой крысы (Dire Rat)', exposure: 'bite', keepReserve: true,
    }),
    'disease-044': fever({
        source: [21, 'feral-wererat-filth-fever', 'Dungeon №185, с. 40, Feral Wererat'],
        thresholds: [5, 10, 15], trigger: 'Укус одичавшей крысы-оборотня (Feral Wererat) в облике крысы или гибрида', exposure: 'bite', keepReserve: true,
    }),
    'disease-046': fever({
        source: [23, 'filth-fever', 'Dungeon №181, с. 55, The Slaver’s Stone'],
        thresholds: [5, 12, 17], trigger: 'Бросок грязи гарпии (Fling Filth) или другая атака, прямо передающая эту лихорадку', exposure: 'harpy', keepReserve: false,
    }),
    'disease-052': fever({
        source: [26, 'greater-otyugh-filth-fever', 'Monster Vault, с. 232–233, Charnel Otyugh и Neo-Otyugh'],
        thresholds: [11, 13, 19], trigger: 'Заражающий укус отьюга (Rotting Bite у Charnel Otyugh или Massive Maw of Decay у Neo-Otyugh)', exposure: 'bite', keepReserve: true,
    }),
    'disease-056': fever({
        source: [29, 'lesser-otyugh-filth-fever', 'Monster Vault, с. 231, Otyugh'],
        thresholds: [7, 11, 16], trigger: 'Заражающий укус обычного отьюга (Diseased Bite)', exposure: 'bite', keepReserve: true,
    }),
    'disease-073': fever({
        source: [43, 'sewer-fever', 'Dungeon Master’s Guide 2, с. 206, Wererat Sewer Guard'],
        thresholds: [13, 18, 23], trigger: 'Укус крысы-оборотня, стража канализации (Wererat Sewer Guard)', exposure: 'guard', keepReserve: false,
    }),
    'disease-078': fever({
        source: [92, 'slight-filth-fever', 'Dungeon №211, Filth Rat'],
        thresholds: [1, 8, 12], trigger: 'Укус грязевой крысы (Filth Rat)', exposure: 'bite', keepReserve: true,
    }),
    'disease-090': fever({
        source: [11, 'wererat-filth-fever', 'Monster Vault, с. 194, Scurrying Wererat'],
        thresholds: [3, 9, 13], trigger: 'Укус крысы-оборотня (Scurrying Wererat) в облике крысы или гибрида', exposure: 'bite', keepReserve: true,
    }),
    'disease-047': fixed({
        source: original4e(24, 'filth-plague', 'Eberron Campaign Guide, с. 121 и Dungeon №177, с. 20, Carrion Tribe Plaguebearer',
            'Заражающие атаки вызывают проверку +17 против Fortitude. На стадии 1 теряется один surge. На стадии 2 атаки и скорость получают −2. На стадии 3 атаки −4, slowed, +5 урона от наносящих урон атак, нет surges и лечения. Падение до 0 хитов вызывает смерть и заражает всех в пределах 5 клеток.'),
        thresholds: [14, 24, 29], exposure: fortitudeAttack(17, 25),
        infection: dc => `После попадания заражающей атакой чумоносца (Bone Sword или Filthy Splash, включая вторичное попадание) в конце столкновения сделайте один спасбросок Телосложения Сл ${dc}. Провал начинает стадию 1. При гибели другого носителя по правилу стадии 3 заражение происходит сразу без броска.`,
        effects: `**Стадия 1:** сокращение запаса восстановления 1.\n**Стадия 2:** −2 к броскам атаки. Все скорости снижены на 10 футов, минимум 0. Ограничение одной Кости Хитов снимается.\n**Стадия 3:** −4 к броскам атаки, каждая скорость не выше 10 футов. Каждая атака, наносящая носителю урон, наносит дополнительно 5 урона по приложенному правилу усиления. Примените прибавку один раз при нанесении урона самой атакой, без повторов за последующий периодический урон. ${noHealing} Если хиты носителя на этой стадии опускаются до 0, он сразу умирает и его тело разрывается. Все восприимчивые существа в пределах 25 футов сразу получают стадию 1 без броска. Уже идущая болезнь не начинается заново.`,
        treatment: healingAfter + ' Лечение не воскрешает погибшего.',
        transmissionTags: ['Рана или укус', 'Контакт', 'Особый способ'],
        impactTags: ['Кости Хитов', 'Модификаторы', 'Урон', 'Снижение восстановления', 'Смерть'],
        ruleIds: ['healing-reserve', 'flat-damage'],
        changes: ['Первичная передача атакой и заражение при гибели различаются. Стадия 3 сама по себе не убивает.', 'Восстановлена фиксированная прибавка +5 от атак. Удвоения всего урона нет. Дистанции пересчитаны по 5 футов за клетку.'],
    }),
    'disease-026': fixed({
        source: original4e(13, 'blinding-sickness', 'Dungeon Master’s Guide, с. 49, с исправлением порогов 4e',
            'Частый источник — загрязнённая вода. Атака +12 против Fortitude. Стадия 1 отнимает один surge до излечения. На стадии 2 у существ дальше 10 клеток есть concealment. На стадии 3 носитель ослеплён.'),
        thresholds: [9, 15, 20], exposure: fortitudeAttack(12, 21),
        infection: dc => `Выпив заражённой воды, сделайте спасбросок Телосложения Сл ${dc} один раз за сцену. При провале наступает стадия 1.`,
        effects: '**Стадия 1:** сокращение запаса восстановления 1 до излечения, включая стадии 2 и 3.\n**Стадия 2:** носитель совершает с Помехой броски атаки по существам дальше 50 футов, если полагается на зрение.\n**Стадия 3:** носитель Ослеплён. Эффект стадии 2 прекращается.',
        treatment: 'Если эффект снимает только состояние Ослеплённый, зрение возвращается. Стадия 3 и ограничение Кости Хитов остаются до лечения болезни. Слепота возникает при входе на стадию.',
        transmissionTags: ['Вода и пища'], impactTags: ['Кости Хитов', 'Модификаторы', 'Слепота'],
        ruleIds: ['healing-reserve'],
        changes: ['Использованы исправленные пороги 15 и 20. Ограничение одной Кости Хитов длится до излечения.', 'Для concealment выбрана Помеха только на атаки, зависящие от зрения. Отдельно определено снятие слепоты.'],
    }),
    'disease-030': fixed({
        source: original4e(16, 'cackle-fever', 'Dungeon Master’s Guide, с. 49, с исправлением порогов 4e',
            'Атака +16 против Fortitude. До излечения день начинается без action points, при переходе в bloodied наступают смех и dazed до успешного спасброска. Стадия 2 запрещает получать и тратить action points. На стадии 3 кататония запрещает действия.'),
        thresholds: [12, 17, 22], exposure: fortitudeAttack(16, 24),
        infection: dc => `После непосредственного контакта с носителем во время приступа в конце сцены сделайте один спасбросок Телосложения Сл ${dc}. Провал начинает стадию 1. Это условие контакта выбрано для конверсии.`,
        effects: '**Стадия 1 и далее до излечения:** в начале каждого дня после получения утренних ресурсов носитель теряет Героическое вдохновение. Каждый раз, когда его хиты падают с уровня выше половины максимума до половины или ниже, начинается приступ смеха с Оглушённостью по правилу dazed. В конце каждого своего хода носитель может прекратить приступ спасброском Телосложения Сл 15. Приступы не складываются.\n**Стадия 2:** также нельзя получать или тратить Героическое вдохновение.\n**Стадия 3:** кататония. Носитель не может перемещаться, совершать действия, Бонусные действия и Реакции. Отдельный запрет стадии 2 снимается. Окончание приступа не снимает кататонию.',
        transmissionTags: ['Контакт'], impactTags: ['Состояния', 'Контроль', 'Особые эффекты'],
        ruleIds: ['dazed'],
        extraDc: [{ ...fourEExposure, purpose: 'Окончание приступа', note: 'Каждый ход 10+ без бонуса в 4e соответствует Сл 15 с бонусом +5.' }],
        changes: ['Взяты исправленные пороги 17 и 22. Условие приступа проверяется при пересечении границы хитов.', 'Героическое вдохновение выбрано как замена action points. Оно позволяет перебросить кость, его игровая ценность отличается от дополнительного действия 4e.'],
    }),
    'disease-074': fixed({
        source: original4e(44, 'shakes', 'Dungeon Master’s Guide, с. 50, с исправлением порогов 4e',
            'Атака +18 против Fortitude. Скорость −1 до излечения. На стадии 2 slowed, на стадии 3 immobilized.'),
        thresholds: [14, 18, 23], exposure: fortitudeAttack(18, 25),
        infection: dc => `После прямого контакта с носителем в конце сцены сделайте один спасбросок Телосложения Сл ${dc}. Провал начинает стадию 1. Способ передачи выбран для конверсии.`,
        effects: '**Стадия 1 и далее до излечения:** каждая скорость уменьшается на 5 футов, минимум 0.\n**Стадия 2:** после этого уменьшения ограничьте каждую скорость 10 футами.\n**Стадия 3:** все скорости равны 0 и не могут увеличиваться. Это не мешает телепортации и принудительному перемещению. Действия и Реакции доступны.',
        transmissionTags: ['Контакт'], impactTags: ['Модификаторы', 'Контроль'],
        ruleIds: [],
        changes: ['Исправление 4e заменило пороги первого издания 27 и 29 на 18 и 23.', 'Сохранено ограничение передвижения без дополнительных последствий Паралича.'],
    }),
};
