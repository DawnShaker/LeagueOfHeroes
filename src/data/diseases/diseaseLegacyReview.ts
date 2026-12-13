import type { DiseaseEntry, DiseaseSourceReference } from '../../types/diseases/disease';

const elminster = 'ed-greenwood-presents-elminster-s-forgotten-realms';
const knownAfflictions = 'https://pdfcoffee.com/ed-greenwood-presents-elminsterx27s-forgetten-realmspdf-pdf-free.html';
const calimport = 'https://files.spawningpool.net/docs/Vault2.0.-.TTRPG-Gamebooks/Dungeons%20%26%20Dragons%20%5Bmulti%5D/AD%26D%202nd%20Edition/Forgotten%20Realms/Calimport.pdf#page=24';
const names: Partial<Record<number, string>> = {
    139: 'Featherlung', 149: 'Shaking Plague', 160: 'Blacklung fever', 161: 'Blacktongue', 186: 'Featherlung',
    193: 'Darkrot', 201: 'Green rot / Scaly death', 214: 'Lycanthropy', 216: 'Marsh fever и Sallar',
    244: 'Shaking fever', 250: 'Spotted plague', 267: 'Whitewasting',
};
function lore(bookId: string, locator: string, evidenceUrl: string, note: string): DiseaseSourceReference {
    return { bookId, locator, evidenceUrl, note, status: 'confirmed', scope: 'lore' };
}
const grey = lore('al-qadim-cities-of-bone-campaign-guide-ad-d-2e', 'с. 16, The Grey Jungle',
    'https://files.spawningpool.net/docs/Vault2.0.-.TTRPG-Gamebooks/Dungeons%20%26%20Dragons%20%5Bmulti%5D/AD%26D%202nd%20Edition/Al-Qadim/Cities%20of%20Bone.pdf#page=18',
    'Подтверждено описание опасности в джунглях. Страница по указателю. Проверки взяты из Ruined Kingdoms.');
const feather = lore('forgotten-realms-campaign-setting-running-the-realms-ad-d-2e', 'с. 23, Procampur',
    'https://housegriffon.com/RPG/Games/DnD/add2/ForgottenRealms/Campaign%20Setting%20Box%20Set%20Revised.pdf#page=155',
    'Описана вспышка в Прокампуре. Числа карточки взяты из Power of Faerûn.');
const other: Partial<Record<number, DiseaseSourceReference>> = {
    139: feather, 186: feather, 140: grey, 202: grey,
    149: lore('power-of-faerun-3-5e', 'с. 93–94, The Three Plagues', 'https://studylib.net/doc/25922529/power-of-faerun',
        'Shaking Plague прямо отличают от Shaking Fever. Упоминание в перечне не подтверждает параметры вспышки Калимпорта.'),
    192: { bookId: 'monstrous-compendium-kara-tur-appendix-ad-d-2e', locator: 'с. 19, Shikki-gaki',
        scope: 'creature', status: 'confirmed', evidenceUrl: 'https://www.completecompendium.com/appendix/gaki/print/',
        note: 'Текст AD&D сверен в Compendium, номер страницы по указателю. Отдельный вариант с потерей хитов каждый час.' },
    230: lore('calimport-ad-d-2e', 'с. 23, Dragons’ Plague, 1019 ЛД', calimport,
        'Для сравнения приведена другая вспышка, №180. Последствия и проценты потерь населения относятся к Калимпорту.'),
    264: lore('neverwinter-campaign-setting-4e', 'с. 13, History of Conflict', 'https://anyflip.com/kpthp/gqfx/basic',
        'Подтверждены вспышка 1372 ЛД и последствия для города. Пагинация по указателю.'),
};

// A glossary mention does not supply a DC. Never carry extra titles into a selected spell or creature variant.
export function reviewLegacyPublications(entry: DiseaseEntry): DiseaseEntry {
    const { index, conversion, sourceIndex } = entry;
    if (!conversion || conversion.variantId) return entry;
    const extra: DiseaseSourceReference[] = [];
    const citation = other[index], name = names[index];
    if (citation) extra.push(citation);
    if (name) extra.push(lore(elminster, 'с. 41, Known Afflictions', knownAfflictions,
        'Найдено упоминание ' + name + '. Числа конверсии по перечню названий не проверяются.'));
    if (index === 269) extra.push({ ...lore(elminster, 'с. 41, Known Afflictions', knownAfflictions,
        'У Гринвуда напечатано Windchill fever. Тождество с Winterchill Fever из Power of Faerûn не установлено.'), status: 'candidate' });
    if (!extra.length) return entry;
    const references = sourceIndex.references.slice();
    for (const ref of extra) {
        const i = references.findIndex(r => r.bookId === ref.bookId);
        if (i < 0) references.push(ref);
        else if (i > 0) references[i] = ref;
    }
    return { ...entry, sourceIndex: { ...sourceIndex, references, checkedOn: '2026-12-13' } };
}
