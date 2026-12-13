import type { ReviewedOverride } from './diseaseConversions';
import type { DiseaseDcConversion, DiseaseSourceReference } from '../../types/diseases/disease';
import { diseaseSourceBook, diseaseSourceIndexes } from '../../utils/diseases/diseaseSources.ts';
import { referenceDiseaseDc } from '../../utils/diseases/diseaseConversion.ts';
import { DISEASE_SETTINGS_VERSION as version } from './diseaseConversionRules.ts';

export function reference(purpose: string, sourceDc: number, sourceBonus: number, note: string): DiseaseDcConversion {
    return { purpose, sourceDc, sourceBonus, targetBonus: 5, method: 'reference-profile',
        targetDc: referenceDiseaseDc(sourceDc, sourceBonus, 5), note };
}

export function design(purpose: string, targetDc: number, note: string): DiseaseDcConversion {
    return { purpose, sourceDc: null, targetDc, note, method: 'design' };
}

export function cited(index: number, bookId: string, locator: string, evidenceUrl: string,
    scope: DiseaseSourceReference['scope'], note: string, status: DiseaseSourceReference['status'] = 'confirmed') {
    const old = diseaseSourceIndexes['disease-' + index].references.filter(r => r.bookId !== bookId);
    return { status, note, checkedOn: '2026-12-13', references: [
        { bookId, locator, evidenceUrl, scope, note, status }, ...old,
    ] };
}

type EntrySpec = Pick<ReviewedOverride, 'infection' | 'incubation' | 'effects' | 'progression' | 'treatment' | 'changes' | 'impactTags' | 'transmissionTags'> &
    Partial<ReviewedOverride> & {
        index: number;
        bookId: string;
        edition: string;
        locator: string;
        url: string;
        summary: string;
        scope?: DiseaseSourceReference['scope'];
        confidence?: DiseaseSourceReference['status'];
    };

export function setting({ index, bookId, edition, locator, url, summary, scope = 'rules', confidence = 'confirmed', ...spec }: EntrySpec): ReviewedOverride {
    const book = diseaseSourceBook(bookId);
    if (!book) throw new Error('Неизвестный источник ' + bookId);
    const note = confidence === 'bibliography' ? 'Сверено по справочному пересказу. Оригинал целиком не проверен.'
        : scope === 'lore' ? 'Подтверждено упоминание в мире кампании. Числа сценария выбраны для каталога.'
        : 'Выбран указанный опубликованный профиль. Происхождение прежних авторских чисел не установлено.';
    return {
        version, infectionDc: null, dc: [], ruleIds: [], pace: 'Дни', progressionTags: ['Особое'], treatmentTags: ['Особый способ'],
        source: { id: spec.variantId === 'lycanthropy-spell-2e' ? spec.variantId : 'settings-' + index, edition, locator: book.title + ', ' + locator, summary, url },
        sourceIndex: cited(index, bookId, locator, url, scope, note, confidence),
        ...spec,
    };
}
