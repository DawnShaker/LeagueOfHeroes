import { diseaseSourceBook } from '../../utils/diseases/diseaseSources.ts';
import type { DiseaseEntry, DiseaseSourceReference } from '../../types/diseases/disease';

type Evidence = Pick<DiseaseSourceReference, 'bookId' | 'evidenceUrl' | 'note' | 'scope'> & { locator?: string };
type RecordEvidence = [number, string, string?];
export const verifiedDiseaseSources = new Map<number, Evidence>();

// Each row is tied to a particular text, not to the character's edition or a family search.
function verify(bookId: string, evidenceUrl: string, items: RecordEvidence[], scope: Evidence['scope'] = 'rules') {
    for (const [index, note, locator] of items) {
        if (verifiedDiseaseSources.has(index)) throw new Error('Повтор сверки №' + index);
        verifiedDiseaseSources.set(index, { bookId, evidenceUrl, note, scope, locator });
    }
}
verify('icewind-dale-rime-of-the-frostmaiden-5e-2014', 'https://anyflip.com/qtlgf/zfgk/basic/201-250', [
    [3, 'В разделе Arcane Blight проверены 12 часов в некрополе Йтрина и уменьшение Сл при успехе. Правило продолжается на следующей странице.', 'с. 233–234, Arcane Blight'],
]);
verify('ghosts-of-saltmarsh-5e-2014', 'https://online.anyflip.com/tqblu/wltu/files/basic-html/page235.html', [
    [6, 'Врезка Bluerot описывает потерю характеристик и спасбросок Сл 12 после отдыха. Кадр 235 в просмотрщике соответствует печатной с. 234.'],
]);
verify('volo-s-guide-to-monsters-5e-2014', 'https://online.anyflip.com/tqblu/upsf/files/basic-html/page209.html', [
    [16, 'В описании роя проверены урон за каждую личинку и срок удаления. Номер кадра в просмотрщике отличается от печатного.'],
], 'creature');

verify('monster-vault-threats-to-the-nentir-vale-4e', 'https://manuals.plus/m/c5608ef392c790011e1cc2c5275acb41e362b1334dbae18918b93da326e39921', [
    [25, 'Шкала 8-го уровня. Результат 12–15 сохраняет стадию, от 16 наступает улучшение.'],
    [27, 'У Blistering Corruption сохранение при 13–17, улучшение от 18.'],
    [82, 'Шкала 17-го уровня. Сохранение при 16–22, улучшение от 23.'],
]);
export const originalDmg4e = 'https://theberserker.net/restricted/DnD/4E_Dungeon_Masters_Guide.pdf#page=50';
// The two values are the minimum rolls for maintaining and improving the stage.
verify('dungeon-master-s-guide-4e', 'https://files.spawningpool.net/docs/Vault2.0.-.TTRPG-Gamebooks/Dungeons%20%26%20Dragons%20%5Bmulti%5D/4th%20Edition/Errata/2010-01%20Updates.pdf#page=16', [
    [26, 'Blinding Sickness. В книге 22/26, после исправления 15/20.'],
    [30, 'Cackle Fever. В книге 25/28, после исправления 17/22.'],
    [54, 'Hellfever. В книге 29/34, после исправления 23/28.'],
    [60, 'Mindfire. В книге 26/31, после исправления 20/25.'],
    [74, 'Shakes. В книге 27/29, после исправления 18/23.'],
    [80, 'Slimy Doom. В книге 30/33, после исправления 25/30.'],
]);
verify('forgotten-realms-campaign-guide-4e', 'https://theberserker.net/restricted/DnD/4E_Forgotten_Realms_CG.pdf#page=104', [
    [28, 'Brain Fluke. Для развития приведены значения Endurance 22/27.'],
]);
verify('elder-evils-4e', 'https://www.scribd.com/document/902670607/Elder-Evils-4E', [
    [29, 'В электронной переработке Elder Evils для 4e найдена Brood Fever уровня 21 с порогами 30/33. Официальное происхождение переработки не подтверждено. Это не ссылка на печатный том 3.5.'],
]);
verify('the-plane-below-secrets-of-the-elemental-chaos-4e', 'https://image.lundo.com/rpg/dnd/Books/The%20Plane%20Below.pdf', [
    [33, 'Таблица Chaos Phage рядом с описанием роя. Уровень 16, сохранение от 20, улучшение от 25.'],
]);
verify('neverwinter-campaign-setting-4e', 'https://dokumen.pub/neverwinter-campaign-setting-a-4th-edition-dungeons-amp-dragons-supplement-supplementnbsped-0786958146-9780786958146.html', [
    [34, 'В Charnel Fields проверка воздействия имеет Сл 16. После заражения действует шкала 12/16.'],
]);
verify('neverwinter-campaign-setting-4e', 'https://www.scribd.com/doc/251545407/D-D-4th-Edition-Neverwinter-Campaign-Setting', [
    [36, 'В тексте Creeping Madness проверены потеря ресурса на второй стадии и границы 10/15.'],
]);
verify('monster-vault-4e', 'https://pdfcoffee.com/monster-vault-pdf-5-pdf-free.html', [
    [40, 'Dire Rat. Пороги 8/12. Это отдельная версия Filth Fever.'],
    [52, 'Greater Otyugh Filth Fever уровня 11. Пороги 13/19.'],
    [56, 'Lesser Otyugh Filth Fever уровня 7. Пороги 11/16.'],
    [90, 'У Wererat Filth Fever уровня 3 пороги 9/13.'],
    [93, 'У Werewolf Moon Frenzy уровня 6 пороги 11/15.'],
]);
verify('underdark-4e', 'https://www.scribd.com/doc/60303249/D-D-4E-Underdark', [
    [42, 'Echo Madness в Howling Warrens. Уровень 9, границы 15/20.'],
]);
verify('dungeon-magazine-4e-185', 'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dungeon%20Magazine/Dungeon%20Magazine%20185.pdf', [
    [44, 'Feral Wererat. Сохранение при 10–14 и улучшение от 15.'],
    [89, 'В выпуске №185 найдена Wereboar Moontusk Fever с порогами 11/15.', 'с. 17, Wereboar Moontusk Fever'],
    [91, 'Wereserpent Blood Rot. Сохранение при 10–15 и улучшение от 16.'],
]);
verify('dungeon-magazine-4e-161', 'https://image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23161.pdf#page=112', [
    [45, 'В журнале ухудшение до 15 включительно, сохранение от 18, улучшение от 21. Результаты 16–17 пропущены. В карточке для них принято сохранение стадии по Compendium.'],
]);
verify('dungeon-magazine-4e-181', 'https://www.image.lundo.com/rpg/dnd/Magazines/Dungeon%20%23181.pdf#page=55', [
    [46, 'В The Slaver’s Stone найдена Filth Fever уровня 5. Сохранение от 12, улучшение от 17.'],
]);
verify('eberron-campaign-guide-4e', 'https://anyflip.com/ybvc/ofjo/basic/101-150', [
    [47, 'Filth Plague уровня 14. В книге указаны границы 24/29.'],
]);
verify('dungeon-magazine-4e-192', 'https://www.scribd.com/document/956480495/Dungeon-Magazine-192-Christopher-Perkins-Editor', [
    [50, 'В журнале проверены стадии и интервал сохранения 14–19.', 'с. 56, Greater Abyssal Plague'],
]);
verify('dungeon-magazine-4e-197', 'https://www.scribd.com/document/874312982/Against-the-Giants', [
    [51, 'В сцене с Варргом приведены пороги 14/20. Именно эта версия использована для игры. В Monster Manual 2 они отличаются.', 'с. 39, Steading of the Hill Giant Chief'],
]);
const dungeon214 = 'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dungeon%20Magazine/Dungeon%20Magazine%20214.pdf#page=';
verify('dungeon-magazine-4e-214', dungeon214 + '70', [
    [55, 'Проверены обычные пороги 9/13 и отдельный бросок на третьей стадии с границами 9/21. На с. 102 описано изгнание Voidharrow.', 'с. 68, The Elder Elemental Eye, укус на с. 71, исход на с. 102'],
]);
verify('dungeon-magazine-4e-214', dungeon214 + '12', [
    [92, 'Проверены укус Нэнси, переход к половине хитов, проверка Природы на стадиях 0–3 и два способа снять проклятие.', 'с. 10, No Rest for the Wicked, Cursed Werewolf и Werewolf Lycanthropy'],
]);
verify('monster-manual-3-4e', 'https://ru.scribd.com/doc/213659739/D-D-4th-Edition-Monster-Manual-3', [
    [58, 'Meenlock Corruption. Развитие проверяется Проницательностью с порогами 15/20.'],
    [85, 'В описании Spawn of Kyuss дана болезнь уровня 16 с границами 20/25.'],
]);
verify('dungeon-magazine-4e-186', 'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dungeon%20Magazine/Dungeon%20Magazine%20-%20186.pdf#page=13', [
    [61, 'В Backdrop: Mistwatch проверена шкала 13/19 на первой и второй стадиях.'],
]);
verify('monster-manual-2-4e', 'https://pdfcoffee.com/monster-manual-2-roleplaying-game-core-rules-5-pdf-free.html', [
    [63, 'Moon Rage уровня 11. Границы 16/21.'],
    [64, 'Moontusk Fever уровня 6. Границы 12/17 отличаются от варианта №89.'],
]);
verify('monster-manual-3-4e', 'https://housegriffon.com/RPG/Games/DnD/dd4/Monster%20Manual%203.pdf#page=168', [
    [68, 'В профиле уровня 4 подтверждены пороги 12/18 и уязвимость к некротическому урону.'],
]);
verify('dragon-magazine-4e-376', 'https://www.image.lundo.com/rpg/dnd/Magazines/Dragon%20%23376.pdf#page=32', [
    [70, 'В Ecology of the Rust Monster улучшение наступает от 19, сохранение от 14.'],
]);
verify('demonomicon-4e', 'https://www.image.lundo.com/rpg/dnd/Books/Demonomicon.pdf', [
    [72, 'В описании Scalepox Cloud проверены пороги 18/23.'],
    [87, 'В таблице Wastelands Sickness подтверждён уровень 10 и пороги 16/21.'],
]);
verify('dungeon-master-s-guide-2-4e', 'https://www.scribd.com/doc/38779705/D-D-4E-Dungeon-Master-s-Guide-2', [
    [73, 'Sewer Fever. Проверены границы 18/23 и потеря ресурса лечения.'],
]);
verify('dungeon-magazine-4e-211', 'https://www.scribd.com/document/329600508/Dungeon-Magazine-211', [
    [78, 'У Filth Rat приведена шкала 8/12.', 'с. 18, Slight Filth Fever'],
]);
verify('manual-of-the-planes-4e', 'https://www.theberserker.net/restricted/DnD/4E_Manual_of_the_Planes.pdf#page=53', [
    [81, 'Soul Rot уровня 11. Сохранение при 16–20 и улучшение от 21.'],
]);

verify('dungeon-master-s-guide-3-5e', 'https://dtdnd.neocities.org/books/dm/DungeonMastersGuide.pdf#page=293', [
    [97, 'Сл 16. При потере от 2 пунктов нужна дополнительная проверка против слепоты.'],
    [99, 'Сл 16, инкубация сутки, 1к6 Мудрости.'],
    [101, 'Сл 18 и 1к6 Телосложения. По сноске 2 проверяется стойкая потеря пункта.'],
    [102, 'Сл 14 и 1к4 Силы. По сноске 3 требуется три успеха подряд.'],
    [105, 'Сл 12, по 1к3 Ловкости и Телосложения.'],
    [113, 'Сл 12, инкубация сутки, 1к4 Интеллекта.'],
    [115, 'Сл 20, 1к6 Телосложения. По сноске 4 естественные успехи не излечивают болезнь.'],
    [117, 'Сл 15, инкубация 1к3 дня, 1к6 Силы.'],
    [118, 'Сл 13, инкубация сутки, 1к8 Ловкости.'],
    [119, 'Сл 14, 1к4 Телосложения. Сноска 2 о стойкой потере относится и к этой строке.'],
]);

verify('polyhedron-57', 'https://www.scribd.com/doc/294797384/Polyhedron-057', [[162, 'В At Home in Maskyr’s Eye название относится к виноградникам. Профиля персонажа нет.']], 'lore');
verify('fr-set', 'https://dokumen.pub/the-forgotten-realms-campaign-set-adampd-fantasy-roleplaying-2books-4maps-hexgrid-1nbsped-0880384727-9780880384728.html', [[169, 'В биографии Ратана названа причина смерти его родителей. Параметры заражения не приведены.']], 'lore');
verify('dragon-362', 'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dragon%20Magazine/Dragon%20Magazine.-.362.pdf#page=33', [[173, 'В династической таблице указана причина смерти Гвиннет. Сл и профиль болезни отсутствуют.']], 'lore');
verify('daggerdale', 'https://www.scribd.com/document/136908089/Tsr-9391-Forgotten-Realms-Doom-of-Daggerdale', [[181, 'В приключении найдены правила захвата, ежедневного риска, ночных проверок, сна и ухода. Сеть описана отдельно на с. 12.']]);
verify('kara-tur-eastern-realms', 'https://www.scribd.com/document/372431644/Kara-Tur-the-Eastern-Realms-Box-Set', [[209, 'В истории Хай-Шэна есть описание эпидемии. Числа относятся к хронологии.']], 'lore');
verify('the-vilhon-reach-dungeon-master-s-guide-ad-d-2e', 'https://housegriffon.com/RPG/Games/DnD/add2/ForgottenRealms/The%20Vilhon%20Reach.pdf#page=10', [[226, 'В хронике за 472 ЛД указаны последствия для Муссума. Доля погибших не задаёт шанс отдельного персонажа.']], 'lore');
verify('ecologies', 'https://files.spawningpool.net/docs/Vault2.0.-.TTRPG-Gamebooks/Dungeons%20%26%20Dragons%20%5Bmulti%5D/AD%26D%202nd%20Edition/Forgotten%20Realms/Elminsters%20Ecologies.pdf#page=59', [[261, 'Сверен эпизод о трентах Кормантора и симбиозе. Игрового спасброска в этом описании нет.']], 'lore');
verify('forgotten-realms-campaign-setting-running-the-realms-ad-d-2e', 'https://housegriffon.com/RPG/Games/DnD/add2/ForgottenRealms/Campaign%20Setting%20Box%20Set%20Revised.pdf#page=148', [[263, 'В год Пустого кубка, 1252 ЛД, отмечена гибель урожая. Это историческая запись.']], 'lore');

verify('bestiary-pathfinder-2e', 'https://anyflip.com/jozcb/eehc/basic/151-200', [
    [290, 'У гаста Сл 16, урон 3к8. Ограничения исцеления и восстание после смерти приведены в описании способности.'],
    [291, 'У гуля Сл 15, урон 2к6. Проверены носительство и изменение исцеления между стадиями.'],
], 'creature');
verify('book-of-the-dead-pathfinder-2e', 'https://anyflip.com/mysbp/ewjq/basic/151-200', [
    [295, 'Отдельного срока Onset нет. Снижение Сл на 1 за час в течение шести часов относится к источнику после удаления останков.'],
]);
verify('dreamers-of-the-nameless-spires-pathfinder-2e', 'https://pdfcoffee.com/gatewalkers-ap-3-of-3-dreamers-of-the-nameless-spires-pdf-free.html', [
    [296, 'В заголовке Blackfrost указано Curse 10. Стойкость Сл 27. Первая стадия длится минуту, две следующие по суткам.'],
]);
verify('cult-of-cinders-pathfinder-2e', 'https://anyflip.com/xwido/wxfs/basic/51-100', [
    [305, 'Врезка на с. 71. Сл 19, инкубация сутки. Вторая стадия добавляет утомление.'],
]);

verify('shadowbane', 'https://booksonline.com.ua/view.php?book=29683', [
    [191, 'В первой сцене есть название Fury, Лускан и дата. Привязка к позиции Kindle из указателя отдельно не сверена.', 'начальная сцена, 17 киторна 1480 ЛД'],
], 'lore');
verify('floodgate', 'https://www.rulit.me/books/the-floodgate-read-67808-5.html', [
    [223, 'Андрис сравнивает своё состояние с комариной лихорадкой. Это образное сравнение, из него нельзя получить Сл или урон.', 'глава 1, сравнение в сцене Андриса'],
], 'lore');
verify('rune', 'https://www.everand.com/book/770539249/The-Gilded-Rune', [
    [252, 'В доступном фрагменте романа Торрин обсуждает Каменную чуму с советом. Причина и полный ход болезни в этом отрывке не проверены.', 'фрагмент The Stoneplague, сцена совета'],
], 'lore');
verify('neverwinter-nights-d-d-3-0', 'https://forums.beamdog.com/uploads/editor/xs/eovsvce00axn.pdf#page=5', [
    [264, 'Вступление руководства игры прямо называет чуму и масштаб вспышки. Рецепт и отдельные игровые эффекты по руководству не подтверждены.', 'с. 4, руководство Neverwinter Nights, The Story So Far'],
], 'lore');

export function applyVerifiedSource(entry: DiseaseEntry): DiseaseEntry {
    const checked = verifiedDiseaseSources.get(entry.index);
    if (entry.conversion?.variantId) return entry;
    if (entry.index === 251) {
        const episode: DiseaseSourceReference = { bookId: 'north-daggerford', status: 'confirmed', scope: 'lore',
            locator: 'с. 15, Daggerford, Archiloque', evidenceUrl: 'https://housegriffon.com/RPG/Games/DnD/add2/ForgottenRealms/The%20North%20-%20Guide%20to%20the%20Savage%20Frontier.pdf#page=186',
            note: 'У Аркилока артрит сочетается с врождённым недугом пальцев. Он не может накладывать заклинания выше 1-го круга. Это ограничение одного героя. Названия Stiffstab и Jointstabs в этом эпизоде не подтверждены.' };
        return { ...entry, sourceIndex: { ...entry.sourceIndex, references: [...entry.sourceIndex.references, episode] } };
    }
    if (!checked) return entry;
    if (entry.index === 92) {
        const secondary: DiseaseSourceReference = {
            bookId: 'the-book-of-vile-darkness-4e', status: 'confirmed', scope: 'rules', locator: '2-32',
            evidenceUrl: 'https://device.report/m/2539e12c70736b22397835f40eca92aa7a0370569800b12361cb1939fcc5aaa1.pdf#page=33',
            note: 'В книжной версии Werewolf Lycanthropy уровень переменный. На стадиях 0–3 после длительного отдыха нужна Природа. Ниже лёгкой Сл стадия растёт, от средней снижается, минимум до 0. На героическом этапе проклятие передают доброму существу не ниже своего уровня, на образцовом просят помощи у владыки оборотней, на эпическом предстают перед Девой Луны. С разрешения мастера возможен ритуал Remove Affliction. В карточке выбран вариант 8-го уровня из Dungeon №214.',
        };
        const main: DiseaseSourceReference = { ...checked, locator: checked.locator!, status: 'confirmed' };
        return { ...entry, sourceIndex: { checkedOn: '2026-12-13', status: 'confirmed',
            note: 'Проверены журнальная версия 8-го уровня и книжная переменного уровня. В игре используется журнальная.',
            references: [main, secondary] } };
    }
    const { references } = entry.sourceIndex;
    const existing = references.find(ref => ref.bookId === checked.bookId);
    const locator = checked.locator ?? existing?.locator;
    if (!locator) throw new Error('Нет места в источнике для №' + entry.index);
    const primary: DiseaseSourceReference = { ...checked, status: 'confirmed', locator };
    if (checked.bookId === 'dungeon-master-s-guide-3-5e')
        primary.locator = 'с. 292–293, таблица 8–2, ' + entry.name.replace(/ 3\.5$/, '');
    const others = references.filter(ref => ref.bookId !== checked.bookId).map((ref): DiseaseSourceReference => {
        if (entry.index === 51 && ref.bookId === 'monster-manual-2-4e')
            return { ...ref, status: 'confirmed', scope: 'rules', evidenceUrl: verifiedDiseaseSources.get(63)!.evidenceUrl,
                note: 'В книге исходные пороги составляют 18/23. В карточке выбран поздний вариант журнала с порогами 14/20.' };
        return ref;
    });
    if (entry.index === 52) others.push({ bookId: 'dungeon-magazine-4e-214', scope: 'rules', status: 'confirmed',
        locator: 'с. 15, Greater Otyugh Filth Fever', evidenceUrl: dungeon214 + '17',
        note: 'Репринт для Charnel Otyugh. Шкала и пороги 13/19 совпадают с Monster Vault.' });
    if (entry.index === 55) others.push({ bookId: 'elder-elemental-eye', status: 'confirmed', scope: 'rules',
        locator: 'Lesser Abyssal Plague, раздел Adjusting Encounters',
        evidenceUrl: 'https://www.scribd.com/document/761373258/D-D-4e-Elder-Elemental-Eye',
        note: 'В варианте D&D Encounters 2012 года есть те же пороги 9/13 и 9/21. Проверен и финал приключения.' });
    // Keep the cited episode and the playable scenario separate, including in the journal snapshot.
    const conversion = checked.scope === 'lore' && entry.conversion ? { ...entry.conversion,
        source: { ...entry.conversion.source, url: primary.evidenceUrl, summary: primary.note,
            locator: diseaseSourceBook(primary.bookId)!.title + ', ' + locator } } : entry.conversion;
    return { ...entry, conversion, sourceIndex: { checkedOn: '2026-12-13', status: 'confirmed',
        note: 'Проверена основная ссылка. Статус каждой дополнительной ссылки указан отдельно.', references: [primary, ...others] } };
}
