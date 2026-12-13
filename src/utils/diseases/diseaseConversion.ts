import type { DiseaseEntry } from '../../types/diseases/disease';
import { diseaseConversionRuleById } from '../../data/diseases/diseaseConversionRules.ts';

/** Project calibration tools. These are not official edition-conversion rules. */
export function diseaseSaveChance(dc: number, bonus: number): number {
    if (!Number.isInteger(dc) || !Number.isInteger(bonus))
        throw new Error('Сл и бонус должны быть целыми числами.');
    return Math.max(0, Math.min(1, (21 + bonus - dc) / 20));
}

/** Preserve the required die result for one explicitly chosen pair of profiles. */
export function referenceDiseaseDc(dc: number, sourceBonus: number, targetBonus: number): number {
    if (![dc, sourceBonus, targetBonus].every(Number.isInteger))
        throw new Error('Для калибровки нужны целые Сл и бонусы.');
    const result = dc - sourceBonus + targetBonus;
    if (result < 1)
        throw new Error('Получен порог ниже 1: нужна отдельная оценка, а не автоматическое ограничение.');
    return result;
}

/** Exact E33 expression from Tyler_Zoro's public DC Calculator, checked 2026-12-12.
 * Deliberately preserves its grouping; see docs/rules-conversion-2024.md.
 */
export function pf2AuthorDiseaseDc(level: number, dc: number): number {
    if (!Number.isInteger(level) || level < -1 || level > 24 || !Number.isInteger(dc) || dc < 1)
        throw new Error('Нужны исходные уровень PF2 (−1…24) и положительная целая Сл.');
    const baseline = level > 20 ? 2 * level : 14 + level + Math.floor(level / 3);
    return Math.round((level + 1) / 3 + 13 * (1 + ((dc - baseline) / baseline) * 5 * 0.15));
}

/** Cases must retain the definitions as well as the names of custom effects. */
export function diseaseEffectsSnapshot(entry: DiseaseEntry): string {
    if (!entry.conversion)
        return entry.effects;
    const rules = entry.conversion.ruleIds.map(id => {
        const rule = diseaseConversionRuleById.get(id);
        if (!rule)
            throw new Error(`Правило конверсии ${id} не найдено.`);
        return `**${rule.title}:** ${rule.body}`;
    });
    return `${entry.effects}\n\nАвторские правила конверсии 2024:\n${rules.join('\n\n')}`;
}
