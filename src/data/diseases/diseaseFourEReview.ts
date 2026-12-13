import type { DiseaseEntry, DiseaseSourceReference } from '../../types/diseases/disease';

const dungeon = (issue: number, pdf: number) =>
    'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dungeon%20Magazine/Dungeon%20Magazine%20'
    + (issue === 158 ? '-%20' : '') + issue + '.pdf#page=' + pdf;

// A profile in a second book can have a different level or a different transmission rule.
function reference(book: string | number, locator: string, evidenceUrl: string, note: string): DiseaseSourceReference {
    const bookId = typeof book === 'number' ? 'dungeon-magazine-4e-' + book : book;
    return { bookId, locator, evidenceUrl, note, status: 'confirmed', scope: 'rules' };
}
const references: Partial<Record<number, DiseaseSourceReference[]>> = {
    25: [
        reference('halls-of-undermountain-4e', '96', 'https://housegriffon.com/RPG/Games/DnD/dd4/Halls%20of%20Undermountain.pdf#page=97',
            'Уровень 8. На стадиях 1 и 2 пороги 12/16. На третьей стадии применяется другая проверка.'),
        reference('madness-at-gardmore-abbey-4e', '2-27', 'https://www.scribd.com/document/387878347/Madness-at-Gardmore-Abbey',
            'Уровень 8 с порогами 12/16 на первых двух стадиях. Пагинация по указателю Compendium.'),
    ],
    33: [
        reference(179, 'с. 12, Chaos Phage', 'https://image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23179.pdf#page=12',
            'Пороги 20/25. Красный и зелёный слаады на с. 11, синий на с. 17. Бонусы вторичных атак различаются.'),
        reference('monster-manual-3-4e', 'с. 179, Chaos Croak', 'https://anyflip.com/yfqjo/wtqp/basic/151-200',
            'Пороги 20/25 совпадают. Chaos Croak подвергает воздействию.'),
        reference(162, 'с. 25, Chaos Phage', 'https://www.image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23162.pdf#page=25',
            'У красного слаада после попадания когтями вторичная атака +19 против Fortitude сразу заражает при попадании. Пороги те же.'),
    ],
    40: [reference(182, 'с. 15, Dire Rat Filth Fever', dungeon(182, 15), 'Пороги 8/12.')],
    46: [
        reference(156, 'с. 33, Filth Fever', dungeon(156, 33), 'Вариант уровня 3. Для карточки выбран профиль уровня 5.'),
        reference(158, 'с. 96, Filth Fever', dungeon(158, 96), 'Вариант уровня 3 с порогами 16/21. Карточка использует уровень 5.'),
    ],
    47: [reference(177, 'с. 20, Carrion Tribe Plaguebearer', 'https://image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23177.pdf#page=20',
        'Подтверждено воздействие при попадании Bone Sword и при обоих попаданиях Filthy Splash. Числа развития взяты из основной книги.')],
    52: [reference(183, 'с. 37, Greater Otyugh Filth Fever', dungeon(183, 37), 'Пороги 13/19 совпадают с Monster Vault.')],
    56: [reference('the-shadowfell-gloomwrought-and-beyond-4e', 'E8, Terrors in the Skins', 'https://anyflip.com/myubd/voqf/basic/101-150',
        'Уровень 7 и пороги 11/16. Обозначение E8 дано по указателю Compendium.'),
        reference(183, 'с. 30, Lesser Otyugh Filth Fever', dungeon(183, 30), 'Уровень 7. Вместо фиксированных чисел указаны Easy и Moderate.')],
    58: [reference(190, 'с. 10, Pit of Delirium', dungeon(190, 67), 'Нумерация приключения. Для Meenlock Corruption применяется Insight с порогами 15/20.')],
    64: [reference(181, 'с. 57, Moontusk Fever', 'https://www.image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23181.pdf#page=57',
        'Пороги 12/17. Ограничение на второй стадии действует только в состоянии bloodied.')],
    66: [
        reference('open-grave-secrets-of-the-undead-4e', '95', 'https://www.theberserker.net/restricted/DnD/4E_Open_Grave.pdf#page=96',
            'На с. 95 напечатан вариант уровня 17 с порогами 21/26. В той же книге есть вариант уровня 14 с порогами 19/24.'),
        reference('draconomicon-metallic-dragons-4e', '142', 'https://anyflip.com/myubd/wnxt/basic/101-150',
            'У гигантской мумии вариант уровня 21 с порогами 24/29. Страница по указателю Compendium.'),
    ],
    68: [reference('the-book-of-vile-darkness-4e', '2-39', 'https://device.report/m/2539e12c70736b22397835f40eca92aa7a0370569800b12361cb1939fcc5aaa1.pdf#page=39',
        'На с. 38–39 описана яма. Для воздействия достаточно начать в ней ход.')],
    85: [reference(188, 'с. 15, Touch of Kyuss', 'https://www.scribd.com/document/144384675/188-March-2011',
        'Передача через Rotting Caress. При смерти жертва становится порождением Киусса.')],
    89: [reference(210, 'с. 28, Werebear Moontusk Fever', dungeon(210, 30),
        'В тексте таблицы стоит Werebear, в указателе Wereboar. Пороги 11/15 и эффекты трёх стадий совпадают с Dungeon №185.'),
        reference(185, 'с. 17 и 36, Wereboar Moontusk Fever', dungeon(185, 36),
        'Таблица повторена в выпуске. Пороги 11/15. Стадия 2 действует при любом числе хитов, стадии 1 и 3 требуют bloodied.')],
    93: [reference(185, 'с. 18 и 37, Werewolf Moon Frenzy', dungeon(185, 18), 'Два вхождения таблицы. Пороги 11/15.')],
};
const notes: Partial<Record<number, string>> = {
    28: 'В разделе о воде джунглей указана атака +17 против Fortitude. Защита 24 выбрана для пересчёта Лигой.',
    32: 'Выпуск определён по статье The Eye of Abalach-Re и соседним страницам №192. В колонтитуле самой полосы стоит №191.',
    50: 'Атаки демонов приведены на с. 54–55, таблица и восьмичасовой контакт на с. 56.',
    60: 'На с. 50 атака +18 против Will. Печатные пороги 26/31 заменены на 20/25 по официальному исправлению.',
    69: 'Нумерация статьи. Таблица и плесень на с. 2–3, особое правило Seed of Fate на с. 7.',
};

export function applyFourEReferenceReview(entry: DiseaseEntry): DiseaseEntry {
    const { index, sourceIndex, conversion } = entry;
    if (!conversion || conversion.variantId || !(index in notes || index in references)) return entry;
    const refs = sourceIndex.references.slice();
    for (const ref of references[index] ?? []) {
        const i = refs.findIndex(r => r.bookId === ref.bookId);
        if (i === -1) refs.push(ref);
        else refs[i] = ref;
    }
    const note = notes[index] ?? refs[0].note;
    if (notes[index]) refs[0] = { ...refs[0], note };
    // Keep the errata link in the index and the original page in the comparison panel.
    const url = index === 60 ? 'https://theberserker.net/restricted/DnD/4E_Dungeon_Masters_Guide.pdf#page=50'
        : [28, 50, 68, 89].includes(index) ? refs[0].evidenceUrl : conversion.source.url;
    return { ...entry, sourceIndex: { ...sourceIndex, references: refs, note, checkedOn: '2026-12-13' },
        conversion: { ...conversion, source: { ...conversion.source, url } } };
}
