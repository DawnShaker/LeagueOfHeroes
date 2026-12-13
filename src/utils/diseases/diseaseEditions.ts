import type { DiseaseEntry } from '../../types/diseases/disease';

export function diseaseEditionLabel(entry: DiseaseEntry): string {
    const { name, sourceGroup, conversion } = entry;
    // BoVD 3.0 originally sat in the imported 3.5 section.
    if (conversion?.source.edition.startsWith('D&D 3.0') || sourceGroup.startsWith('D&D 3.0e'))
        return 'D&D 3.0';
    if (sourceGroup.startsWith('D&D 3.5e') || conversion?.source.edition.startsWith('D&D 3.5')) return 'D&D 3.5';
    if (conversion?.source.edition === 'D&D 5e (2014)') return 'D&D 5e (2014)';
    if (conversion?.source.edition.startsWith('D&D 4e')) return 'D&D 4e';
    if (sourceGroup.startsWith('D&D 5e')) return conversion?.source.edition === 'D&D 2024' || /\b2024$/.test(name) ? 'D&D 2024' : 'D&D 5e (2014)';
    if (sourceGroup.startsWith('D&D 4e')) return 'D&D 4e';
    if (conversion?.source.edition.startsWith('AD&D 2e,')) return 'AD&D 2e';
    if (conversion?.source.edition === 'AD&D 1e' || conversion?.source.edition === 'AD&D 2e') return conversion.source.edition;
    if (sourceGroup.startsWith('AD&D')) return conversion?.source.edition ?? 'AD&D / Forgotten Realms';
    if (sourceGroup.startsWith('Pathfinder 1e')) {
        if (conversion?.source.edition === 'PF1 Unchained') return 'Pathfinder 1e Unchained';
        return 'Pathfinder 1e';
    }
    if (entry.id === 'disease-307') return 'Dragonlance (роман)';
    if (sourceGroup.startsWith('Pathfinder 2e'))
        return name.includes('Remaster') || conversion?.source.edition.includes('Remaster')
            ? 'Pathfinder 2e Remaster'
            : 'Pathfinder 2e';
    return sourceGroup;
}

const editionPriority = [
    'D&D 3.5', 'D&D 3.0', 'D&D 2024', 'D&D 5e (2014)', 'D&D 4e', 'AD&D 2e', 'AD&D 1e', 'D&D BECMI', 'OD&D', 'AD&D / Forgotten Realms',
    'Pathfinder 1e', 'Pathfinder 1e Unchained', 'Pathfinder 2e Remaster', 'Pathfinder 2e',
];
const ranks = new Map(editionPriority.map((edition, i) => [edition, i]));
const isArchive = (entry: DiseaseEntry): boolean => /\(dup\)$/.test(entry.name);

export function compareDiseaseEditions(a: DiseaseEntry, b: DiseaseEntry): number {
    return Number(isArchive(a)) - Number(isArchive(b))
        || (ranks.get(diseaseEditionLabel(a)) ?? editionPriority.length) - (ranks.get(diseaseEditionLabel(b)) ?? editionPriority.length)
        || a.index - b.index;
}

/** Pick one entry per family after the caller has applied search and filters. */
export function preferredDiseaseEntries(entries: readonly DiseaseEntry[]): DiseaseEntry[] {
    const preferred = new Map<string, DiseaseEntry>();
    for (const entry of entries) {
        const current = preferred.get(entry.family);
        if (!current || compareDiseaseEditions(entry, current) < 0) preferred.set(entry.family, entry);
    }
    return [...preferred.values()];
}
