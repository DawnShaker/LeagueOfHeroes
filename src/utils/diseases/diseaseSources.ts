import sourceCatalog from '../../data/diseases/diseaseSources.json' with { type: 'json' };
import type { DiseaseEntry, DiseaseSourceBook, DiseaseSourceIndex, DiseaseSourceReference, DiseaseSourceStatus } from '../../types/diseases/disease';

function publication(id: string, title: string, edition: string, kind: DiseaseSourceBook['kind'] = 'book', issue?: string): DiseaseSourceBook {
    return { id, title, code: diseaseBookCode(title), edition, kind, ...(issue ? { issue } : {}) };
}
const novel = (id: string, title: string) => publication(id, title, 'Забытые Королевства', 'novel');

export const diseaseSourceBooks: DiseaseSourceBook[] = [
    publication('north-daggerford', 'The North: Guide to the Savage Frontier', 'AD&D 2e'),
    publication('polyhedron-55', 'Polyhedron', 'AD&D 2e', 'magazine', '55'),
    publication('anauroch-fr13', 'Anauroch', 'AD&D 2e'),
    publication('minrothad', 'The Minrothad Guilds', 'BECMI'),
    publication('dmgr3', 'Arms and Equipment Guide', 'AD&D 2e'),
    publication('dragon-40', 'Dragon Magazine', 'AD&D 1e', 'magazine', '40'),
    publication('dragon-15', 'Dragon Magazine', 'OD&D', 'magazine', '15'),
    publication('candlekeep-14', 'Questions for Ed Greenwood', 'Вне редакций', 'article', '2014'),
    novel('whisper-of-waves', 'Whisper of Waves'),
    publication('priest-compendium-1', 'Priest’s Spell Compendium Volume 1', 'AD&D 2e'),
    publication('wormwood-55', 'The Wormwood Mutiny', 'Pathfinder 1e'),
    publication('vaultlines-225', 'Vaultlines', 'Pathfinder 2e Remaster', 'book', '225'),
    publication('core-pf1', 'Pathfinder RPG Core Rulebook', 'Pathfinder 1e'),
    publication('fr-adventures', 'Forgotten Realms: Adventures in Faerûn', '5e 2024'),
    publication('phb-2024', 'Player’s Handbook', '5e 2024'),
    publication('monster-manual-5e-2024', 'Monster Manual', '5e 2024'),
    publication('monsters-of-the-multiverse-5e-2014', 'Mordenkainen Presents: Monsters of the Multiverse', '5e 2014'),
    publication('phb-35', 'Player’s Handbook', '3.5e'),
    publication('ua-35', 'Unearthed Arcana', '3.5e'),
    publication('fr-set', 'Forgotten Realms Campaign Set', 'AD&D 1e'),
    publication('daggerdale', 'Doom of Daggerdale', 'AD&D 2e'),
    publication('lamp', 'Secrets of the Lamp', 'AD&D 2e'),
    publication('ecologies', 'Elminster’s Ecologies', 'AD&D 2e'),
    publication('dragon-362', 'Dragon Magazine', '3.5e', 'magazine', '362'),
    publication('dragon-375', 'Dragon Magazine', '4e', 'magazine', '375'),
    publication('elder-elemental-eye', 'The Elder Elemental Eye', '4e'),
    publication('dungeon-93', 'Dungeon Magazine', '3.0e', 'magazine', '93'),
    publication('sardolphyn', 'The Sardolphyn Gambit', 'Вне редакций', 'article'),
    publication('candlekeep-07', 'Questions for Ed Greenwood', 'Вне редакций', 'article', '2007'),
    novel('hero', 'Hero'), novel('rage', 'The Rage'), novel('shadowbane', 'Shadowbane'),
    novel('murder', 'Murder in Cormyr'), novel('floodgate', 'The Floodgate'),
    novel('rune', 'The Gilded Rune'), novel('spine', 'The Spine of the World'),
    ...sourceCatalog.books as DiseaseSourceBook[],
    { id: 'monstrous-manual-ad-d-2e', title: 'Monstrous Manual', code: 'MM', edition: 'AD&D 2e', kind: 'book' },
    { id: 'monster-manual-3-5e', title: 'Monster Manual', code: 'MM', edition: '3.5e', kind: 'book' },
    { id: 'monster-manual-4e', title: 'Monster Manual', code: 'MM', edition: '4e', kind: 'book' },
    { id: 'book-of-sorrows-fan', title: 'The Book of Sorrows', code: 'tBoS', edition: 'AD&D 2e / фанатский сборник', kind: 'book' },
    { id: 'quest-snake-mother', title: 'Quest for the Snake Mother', code: 'QftSM', edition: 'AD&D 2e', kind: 'book' },
    { id: 'acquisitions-incorporated', title: 'Acquisitions Incorporated', code: 'AI', edition: '5e 2014', kind: 'book' },
    { id: 'candlekeep-mysteries', title: 'Candlekeep Mysteries', code: 'CM', edition: '5e 2014', kind: 'book' },
    { id: 'kara-tur-eastern-realms', title: 'Kara-Tur: The Eastern Realms', code: 'KTtER', edition: 'AD&D 2e', kind: 'book' },
    { id: 'polyhedron-57', title: 'Polyhedron', issue: '57', code: 'P', edition: 'AD&D 2e', kind: 'magazine' },
    { id: 'anauroch-3-5e', title: 'Anauroch: The Empire of Shade', code: 'AtEoS', edition: '3.5e', kind: 'book' },
];
export const diseaseSourceIndexes = sourceCatalog.entries as Record<string, DiseaseSourceIndex>;
const booksById = new Map(diseaseSourceBooks.map(book => [book.id, book]));
export const sourceStatusLabels: Record<DiseaseSourceStatus, string> = {
    confirmed: 'Найдено в тексте источника',
    bibliography: 'По библиографическому указателю',
    candidate: 'Предположительный источник',
    unresolved: 'Источник не установлен',
};
export const sourceKindLabels: Record<DiseaseSourceBook['kind'], string> = {
    book: 'Книга', magazine: 'Журнал', article: 'Статья / приложение', novel: 'Роман', game: 'Видеоигра',
};
export const sourceScopeLabels: Record<DiseaseSourceReference['scope'], string> = {
    name: 'Название болезни', lore: 'Лор / упоминание', creature: 'Существо / способность', spell: 'Заклинание', rules: 'Правила / термин',
};
/** Preserve existing core abbreviations. Other words contribute one initial;
 * articles, conjunctions and prepositions (as in "of") use lowercase initials.
 * Edition is a separate field. Ampersand means "and"; issue numbers stay separate. */
export function diseaseBookCode(title: string): string {
    if (title === 'Mordenkainen Presents: Monsters of the Multiverse') return 'MPMM';
    const handbook = /^Player['’]s Handbook(?: (\d+))?$/.exec(title);
    if (handbook) return 'PHB' + (handbook[1] || '');
    const small = new Set(['a','an','the','and','or','nor','but','for','so','yet','as','at','by','from','in','into','of','on','onto','over','to','with','without','versus','vs']);
    const words: string[] = title.replaceAll('&', ' and ').match(/[\p{L}]+(?:['’][\p{L}]+)*|\d+/gu) || [];
    return words.map(word => /^\d+$|^[IVX]+$/.test(word) ? word : small.has(word.toLowerCase()) ? word[0].toLowerCase() : word[0].toUpperCase()).join('');
}
export function diseaseSourceBook(id: string): DiseaseSourceBook | undefined { return booksById.get(id); }
export function diseaseSourceBookLabel(book: DiseaseSourceBook): string {
    return `${book.code}${book.issue ? ` №${book.issue}` : ''} · ${book.edition} — ${book.title}`;
}
// Only printed pagination. Chapter, table, Kindle position, year and PDF offsets are separate locators.
export function diseasePages(locator: string | null): string | null {
    if (!locator) return null;
    const vol = /^(\d+)-(\d+)$/.exec(locator);
    if (vol) return 'т' + vol[1] + '-' + vol[2];
    // A leading number without a page marker must stand alone or end at punctuation.
    const page = /^(\d{1,3}(?:[–-]\d{1,3})?)(?=$|[,;])/u.exec(locator);
    return page?.[1] ?? /(?:\bpp?\.\s*|(?:^|\s)с\.\s*)(\d{1,3}(?:[–-]\d{1,3})?)(?=$|[,; ])/iu.exec(locator)?.[1] ?? null;
}

export function diseaseCitationKey(ref: DiseaseSourceReference): string {
    const b = booksById.get(ref.bookId);
    if (!b) throw new Error('Неизвестная книга ' + ref.bookId);
    const edition = b.kind === 'novel' ? 'роман' : b.kind === 'game' ? 'игра' : b.edition.replace('Pathfinder ', 'PF').replace(' Remaster', 'R')
        .replace('AD&D ', 'AD&D').replace(/^5e /, '5e.').replace('Вне редакций', 'статья').replace('системонезависимый лор', 'лор').split(' / ')[0];
    return edition + '-' + b.code + (b.issue ? '№' + b.issue : '') + '-' + (diseasePages(ref.locator) ?? '?');
}

export function diseaseSourcesSearchText(entry: DiseaseEntry): string {
    return entry.sourceIndex.references.map(ref => {
        const book = booksById.get(ref.bookId);
        return book ? `${diseaseCitationKey(ref)} ${book.title} ${book.code} ${book.code}${book.issue || ''} ${book.edition} ${ref.locator || ''} ${sourceScopeLabels[ref.scope]}` : '';
    }).join(' ');
}
export function diseaseSourceSummary(entry: DiseaseEntry): string {
    const labels = entry.sourceIndex.references.map(ref => {
        const book = booksById.get(ref.bookId);
        return book ? (ref.status === 'candidate' ? '≈ ' : '') + diseaseCitationKey(ref) : '';
    }).filter(Boolean);
    const keys = [...new Set(labels)];
    if (!keys.length) return sourceStatusLabels.unresolved;
    return keys.slice(0, 2).join(' / ') + (keys.length > 2 ? ' +' + (keys.length - 2) : '');
}
/** Book, edition and confidence must describe the same reference. */
export function matchesDiseaseSource(entry: DiseaseEntry, filters: { book: string; edition: string; status: string }): boolean {
    const refs = entry.sourceIndex.references;
    if (!refs.length)
        return filters.book === 'all' && filters.edition === 'all' && (filters.status === 'all' || filters.status === 'unresolved');
    return refs.some(ref => (filters.book === 'all' || ref.bookId === filters.book) &&
        (filters.edition === 'all' || diseaseSourceBook(ref.bookId)?.edition === filters.edition) &&
        (filters.status === 'all' || ref.status === filters.status));
}
