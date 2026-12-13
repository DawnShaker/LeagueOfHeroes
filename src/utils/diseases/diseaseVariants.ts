import type { DiseaseEntry } from '../../types/diseases/disease';
import { loreVariants } from '../../data/diseases/diseaseLoreReview.ts';
import { fiveECreatureVariants } from '../../data/diseases/diseaseFiveEReview.ts';
import { pf2LegacyVariants } from '../../data/diseases/diseasePf2Stages.ts';
import { applyDiseaseConversion, vaultlinesVariant } from '../../data/diseases/diseaseConversions.ts';
import { unchainedDiseaseVariants } from '../../data/diseases/diseaseUnchainedConversions.ts';
import { settingVariants } from '../../data/diseases/diseaseSettings.ts';
import { dmg2014Variants } from '../../data/diseases/diseaseFiveECompletion.ts';

/** Same catalog identity, different source rules. Core and saved cases are untouched. */
export function diseaseEntryVariants(entry: DiseaseEntry): DiseaseEntry[] {
    const legacy = dmg2014Variants[entry.id];
    const setting = settingVariants[entry.id];
    const pf2 = entry.id === 'disease-297' ? vaultlinesVariant : pf2LegacyVariants[entry.id];
    const standard = setting ?? legacy ?? fiveECreatureVariants[entry.id] ?? pf2 ?? unchainedDiseaseVariants[entry.id];
    const overrides = [...(standard ? [standard] : []), ...(loreVariants[entry.id] ?? [])];
    if (!overrides.length) return [];
    const original = { ...entry, ...(entry.conversion?.previousAdaptation ?? {}), conversion: undefined };
    return overrides.map(override => {
        const variant = applyDiseaseConversion(original, override);
        const label = legacy ? '2014' : override.track ? 'Unchained' : override.source.edition;
        variant.name = entry.name + ' (' + label + ')';
        variant.nameRu = (entry.nameRu || entry.name) + ' (' + label + ')';
        return variant;
    });
}
