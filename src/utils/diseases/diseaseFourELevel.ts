import type { DiseaseDcConversion, DiseaseEntry, FourELevelProfile } from '../../types/diseases/disease';
import { referenceDiseaseDc } from './diseaseConversion.ts';

// Rules Compendium 4e, p. 126. Position 0 represents level 1.
const easy = [8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24];
const moderate = [12, 13, 13, 14, 15, 15, 16, 16, 17, 18, 19, 20, 20, 21, 22, 22, 23, 23, 24, 25, 26, 27, 27, 28, 29, 29, 30, 30, 31, 32];
export const fourELevels = easy.map((_, index) => index + 1);
export const DEFAULT_FOUR_E_LEVEL = 10;
const hard = [19, 20, 21, 21, 22, 23, 23, 24, 25, 26, 27, 28, 29, 29, 30, 31, 31, 32, 33, 34, 35, 36, 37, 37, 38, 39, 39, 40, 41, 42];

export function sunExposure(level: number) {
    if (!isFourELevel(level)) throw new RangeError('Недопустимый уровень Атаса.');
    const attack = level + 2 * Math.ceil(level / 10);
    const defense = 12 + Math.floor(level / 2) + (level <= 10 ? 3 : level <= 20 ? 4 : 6) + Math.ceil(level / 5);
    const targetDc = Math.min(25, 27 + attack - defense);
    const dc: DiseaseDcConversion = {
        purpose: 'Воздействие солнца', method: 'design', sourceDc: null, targetDc,
        note: `Атака Атаса +${attack} против эталонной Fortitude ${defense}. Бросок отражён для защиты с +5. На дневном отдыхе защита получает ещё +4.`,
    };
    const infection = `Раз в световой день для путника или скакуна без припасов в дикой местности Атаса — спасбросок Телосложения Сл ${targetDc}. При дневном Продолжительном отдыхе проверка сохраняется с бонусом +4. Провал начинает стадию 1. Повторный провал у заболевшего отнимает одну доступную Кость Хитов до обычного восстановления, а при отсутствии костей — четверть максимума хитов вниз, минимум 1. Ночное путешествие исключает эту проверку.`;
    return { infection, infectionDc: targetDc, dc };
}

export function isFourELevel(level: number, minLevel = 1): boolean {
    return Number.isInteger(level) && level >= minLevel && level <= fourELevels.length;
}

export function fourELevelThresholds(level: number, formula?: FourELevelProfile['formula']): [DiseaseDcConversion, DiseaseDcConversion] {
    if (!isFourELevel(level)) throw new RangeError('Выберите уровень 4e от 1 до 30.');
    const constitution = formula ? (level <= 10 ? 3 : level <= 20 ? 4 : 6) : 1;
    const sourceBonus = 5 + constitution + Math.floor(level / 2);
    const targetBonus = 5;
    const increment = formula === 'two-thirds-source-level' ? Math.floor(2 * level / 3) : level;
    const original = formula === 'sun' ? [moderate[level - 1], hard[level - 1]]
        : formula ? [10 + increment, 15 + increment] : [easy[level - 1], moderate[level - 1]];
    const origin = formula === 'source-level'
        ? `Исходные пороги 10 + L и 15 + L, L = ${level}.`
        : formula === 'two-thirds-source-level'
            ? `Исходные пороги 10 + ⌊2L/3⌋ и 15 + ⌊2L/3⌋, L = ${level}, прибавка ${increment}.`
            : `Уровень ${level}, таблица Rules Compendium 4e, с. 126.`;
    const note = `${origin} Эталон Endurance +${sourceBonus} (½ уровня вниз, обучение +5, Телосложение +${constitution}) → спасбросок Телосложения +${targetBonus} в 2024. К исходной Сл прибавляется разница эталонных бонусов.`;
    const suffixes = formula === 'sun' ? ['(Moderate)', '(Hard)'] : formula ? ['(сохранение)', '(улучшение)'] : ['(Easy)', '(Moderate)'];
    return [
        { purpose: `Нижний порог развития ${suffixes[0]}`, sourceDc: original[0], targetDc: referenceDiseaseDc(original[0], sourceBonus, targetBonus), sourceBonus, targetBonus, note, method: 'reference-profile' },
        { purpose: `Верхний порог развития ${suffixes[1]}`, sourceDc: original[1], targetDc: referenceDiseaseDc(original[1], sourceBonus, targetBonus), sourceBonus, targetBonus, note, method: 'reference-profile' },
    ];
}

export function fourELevelProgression(profile: FourELevelProfile): string {
    const { level, levelOf, check, savePenalty } = profile;
    const [lower, upper] = fourELevelThresholds(level, profile.formula).map(dc => dc.targetDc);
    const timing = check === 'turn'
        ? 'В конце каждого своего хода на стадиях 1 и 2. Вне боя считайте интервал 6 секунд. Первая проверка проходит через один ход после заражения.'
        : 'В конце Продолжительного отдыха на стадиях 1 и 2. Если заражение произошло в конце этого отдыха, первая проверка развития проходит в конце следующего.';
    const penalty = savePenalty ? ' Примените штраф −2 от текущей стадии к этому спасброску.' : '';
    const tier = profile.usesTier ? ` Категория для эффектов «за категорию»: ${Math.ceil(level / 10)}.` : '';
    const finish = profile.recurringFinalStage
        ? ' На стадии 2 результат ниже верхнего порога оставляет стадию 2 и вызывает незаживающий урон. Результат не ниже верхнего возвращает на стадию 1. При смерти проверки заканчиваются.'
        : ' На стадии 3 проверки развития прекращаются.';
    const worse = profile.recurringFinalStage ? 'стадия +1, максимум 2' : 'стадия +1';
    return `Уровень ${levelOf === 'source' ? 'источника' : 'жертвы'} в шкале 4e: ${level}.${tier} ${timing} Телосложение: ниже ${lower} — ${worse}, ${lower}–${upper - 1} — без изменений, ${upper} и выше — стадия −1.${penalty} Стадия 0 излечивает.${finish}`;
}

/** Materialize the selected level before rendering or copying a case snapshot. */
export function diseaseAtFourELevel(entry: DiseaseEntry, level: number): DiseaseEntry {
    const conversion = entry.conversion;
    if (!conversion?.fourELevel || conversion.fourELevel.level === level) return entry;
    if (!isFourELevel(level, conversion.fourELevel.minLevel)) throw new RangeError('Уровень источника за пределами диапазона этой болезни.');
    const fourELevel = { ...conversion.fourELevel, level };
    const sun = fourELevel.formula === 'sun' ? sunExposure(level) : null;
    return {
        ...entry,
        ...(sun && { infection: sun.infection, infectionDc: sun.infectionDc }),
        progression: fourELevelProgression(fourELevel),
        conversion: {
            ...conversion, fourELevel,
            dc: [...(sun ? [sun.dc] : conversion.dc.slice(0, -2)), ...fourELevelThresholds(level, fourELevel.formula)],
        },
    };
}
