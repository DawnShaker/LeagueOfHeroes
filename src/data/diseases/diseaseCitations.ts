import { reviewFiveEReferences } from './diseaseFiveEReview.ts';
import { gmGuideUrl } from './diseasePf2Stages.ts';
import { reviewLegacyPublications } from './diseaseLegacyReview.ts';
import { applyFourEReferenceReview } from './diseaseFourEReview.ts';
import { applyVerifiedSource } from './diseaseSourceVerification.ts';
import type { DiseaseEntry, DiseaseSourceReference } from '../../types/diseases/disease';

// Reconcile the imported bibliography with the exact profile selected for play.
// No inference from similar titles, a family name, a PDF offset or a source group.
const creatures: Record<number, string> = { 2: '13', 8: '321', 9: '327', 14: '228–229', 15: '248', 21: '276' };
const journals: Record<number, [number, string]> = {
    44: [185, '40'], 45: [161, '111–112'], 46: [181, '55'], 57: [178, '76'], 61: [186, '4'],
    70: [376, '32'], 86: [157, '63'], 91: [185, '39'],
};
const direct4e = new Set([31, 32, 35, 37, 38, 39, 41, 43, 48, 49, 57, 59, 65, 67, 69, 71, 75, 76, 77, 79, 83, 86, 88, 94]);
const text = 'Сверен текст выбранного профиля. Статус относится к указанному разделу, а не ко всем числам адаптации.';
const compendium = 'Указатель Compendium 4e даёт книгу и страницу. Оригинал полосы отдельно не проверен.';
const srd = 'Правило сверено по электронной версии. Пагинация приведена по указателю английского издания.';

export const unresolvedFindings: Record<number, { note: string; url: string }> = {
    219: { note: 'Источник не установлен. Указатель отсылает к Dungeon №156, но на с. 53 напечатана Moon Frenzy. Отдельный профиль Moon Fever этим не подтверждается. Сл 14 и два успеха подряд взяты из авторского каталога. Лунное бешенство приведено под №62.',
        url: 'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dungeon%20Magazine/Dungeon%20Magazine%20156.pdf#page=54' },
    262: { note: 'Источник не установлен. В импорте это шаблон мастера. Отдельно доступен опубликованный вариант из Вилхонского предела. В Polyhedron №55 на с. 25 нет Сл 13 и указания копировать другую болезнь. Для игры по изданию выберите вариант Вилхонского предела.',
        url: 'https://www.scribd.com/document/379325548/Polyhedron-055-pdf' },
};

export function reviewDiseaseCitations(entry: DiseaseEntry): DiseaseEntry {
    const reviewed = reviewLegacyPublications(applyFourEReferenceReview(applyVerifiedSource(reconcileSources(entry))));
    return reviewFiveEReferences(reviewed);
}

function reconcileSources(entry: DiseaseEntry): DiseaseEntry {
    const i = entry.index;
    const c = entry.conversion;
    if (!c) {
        const note = unresolvedFindings[i]?.note;
        return note ? { ...entry, sourceIndex: { ...entry.sourceIndex, note, checkedOn: '2026-12-13' } } : entry;
    }
    const source = c.source;
    const refs = entry.sourceIndex.references;
    const first = refs[0];
    function select(bookId: string, locator: string, note = text, scope: DiseaseSourceReference['scope'] = 'rules',
        status: DiseaseSourceReference['status'] = 'confirmed'): DiseaseEntry {
        const primary = { bookId, locator, note, scope, status, evidenceUrl: source.url };
        const others = c?.variantId ? [] : refs.filter(r => r.bookId !== bookId);
        return { ...entry, sourceIndex: { checkedOn: '2026-12-13', status, note, references: [primary, ...others] } };
    }
    if (i === 159) return select(first.bookId, first.locator!, 'В модуле 1.2 проверены три диалога. Реплика с пометкой Bluff не подтверждает вспышку. Бессонница и жар не привязаны к названию Black Rot.', 'lore');
    if (i === 243) return select(first.bookId, first.locator!, 'По выгрузке игровых данных подтверждены только эффект и общая группа с Filth Fever. Сл 20, срок и очистка судна взяты из BG3 Wiki, сценарий локации не сверен.', 'rules');
    if (i === 307) return select(first.bookId, first.locator!, 'Аннотация издателя подтверждает превращение. Последовательность трёх дней и третьей ночи известна по пересказу. Текст главы не сверен.', 'lore', 'bibliography');
    if (source.edition === 'D&D 2024' && [1, 18, 20].includes(i)) {
        const result = select('dungeon-master-s-guide-5e-2024', 'с. 61, ' + source.locator);
        result.sourceIndex.references = result.sourceIndex.references.map(ref => ref.bookId === 'dungeon-master-s-guide-5e-2014'
            ? { ...ref, scope: 'rules', locator: 'с. 257, английское издание. В переводе сайта с. 258', evidenceUrl: 'https://media.wizards.com/2014/downloads/dnd/DMG_257_8.pdf',
                note: 'Вариант 2014 доступен в карточке. Сверено по английскому изданию.' } : ref);
        return result;
    }
    if ([7, 18, 20].includes(i))
        return select('dungeon-master-s-guide-5e-2014', 'с. 257, английское издание. В переводе сайта с. 258', text);
    if (i === 5) return select(first.bookId, source.locator, 'Исправление Diseases на с. 40 прямо задаёт Сл 13, задержку 1к6 часов и повтор каждые 24 часа.');
    if (i === 84) return select(first.bookId, source.locator, 'В таблице ухудшение до 12, сохранение от 17 и улучшение от 21. Значения 13–16 отнесены к сохранению по решению проекта.');
    if (i === 288 || i === 289 || i === 294) return select(first.bookId, source.locator,
        'Сверены Стойкость, инкубация и стадии по Archives of Nethys. ' + (i === 289 ? 'Срок второй стадии не указан. В игре приняты сутки.' : 'Указано свойство Virulent.'));
    if (creatures[i]) return select(first.bookId, 'с. ' + creatures[i] + ', ' + first.locator, srd, 'creature');
    if ([4, 10, 11, 13, 17, 22].includes(i)) return select(first.bookId, 'с. 227, Contagion с исправлениями', srd, 'spell');
    if ([19, 23].includes(i)) return select(first.bookId, source.locator);
    if (i === 24) return select(first.bookId, 'с. 249, ' + source.locator, text, 'creature');
    if (i === 6) return select(first.bookId, source.locator, 'По электронному указателю приключения.', 'rules', 'bibliography');
    if (i === 12) return select(first.bookId, 'с. 125, Eiselcross, Frigid Woe', srd);
    if (i === 142) return select(first.bookId, 'с. 261, Mummy', srd, 'creature');
    if (i === 155) return select(first.bookId, 'с. 111, All-Consuming Wasting', text, 'creature');
    if (i === 176) return select(first.bookId, 'с. 57, Dog, Death Dog', srd, 'creature');
    if (i === 194) return select(first.bookId, 'с. 118, Ghoul и Ghast', srd, 'creature');
    if (i === 270) {
        const result = select(first.bookId, 'с. 29, Blightburn Sickness',
            'В книге указана Frequency 1/day. Срок до первой проверки в адаптации взят из пересказа d20PFSRD и остаётся допущением проекта.');
        result.sourceIndex.references[0].evidenceUrl = 'https://files.spawningpool.net/docs/Vault2.0.-.TTRPG-Gamebooks/Pathfinder/1st%20Edition/Companion/Kobolds%20of%20Golarion.pdf#page=31';
        return result;
    }
    if (i === 292) return select(first.bookId, 'с. 52, Guano Fungus', srd);
    if (i === 53) {
        const result = select(first.bookId, 'с. 32, Greater Werewolf Moon Frenzy');
        result.sourceIndex.references[0].evidenceUrl = 'https://files.spawningpool.net/docs/tabletop-gaming-magazines/Dungeon%20Magazine/Dungeon%20Magazine%20185.pdf#page=32';
        return result;
    }
    if (i === 33) return select('the-plane-below-secrets-of-the-elemental-chaos-4e', source.locator, compendium, 'rules', 'bibliography');
    if (i === 62) {
        const result = select('monster-manual-4e', source.locator, 'Профиль по исправлению Monster Manual.');
        result.sourceIndex.references[1] = { bookId: 'dungeon-magazine-4e-156', locator: 'с. 53, The Haunting of Kincep Mansion',
            evidenceUrl: unresolvedFindings[219].url, status: 'confirmed', scope: 'rules',
            note: 'Ранняя Moon Frenzy с проверками 20/24. Основной профиль карточки использует исправление 14/19. Не подтверждает отдельную Moon Fever.' };
        return result;
    }
    if (i === 66) return select('dungeon-master-s-guide-4e', source.locator, 'В исправлениях указаны новые значения Endurance.');
    if (journals[i]) {
        const [issue, page] = journals[i];
        const id = (i === 70 ? 'dragon' : 'dungeon') + '-magazine-4e-' + issue;
        return select(id, 'с. ' + page + ', ' + source.locator.split(', ').filter(s => !s.startsWith('с. ')).join(', '),
            direct4e.has(i) ? text : compendium, 'rules', direct4e.has(i) ? 'confirmed' : 'bibliography');
    }
    if (direct4e.has(i)) return select(first.bookId, first.locator?.startsWith('2-') ? first.locator : source.locator);
    if (c.variantId === 'mummy-mm35' || c.variantId === 'lycanthropy-spell-2e')
        return select(first.bookId, first.locator ?? source.locator, 'Проверен отдельный вариант правила из указанного раздела.', first.scope);
    if (i >= 96 && i <= 123) {
        if (first.bookId === 'book-of-vile-darkness-3-0e') {
            const end = source.locator.split('с. ').at(-1)!.split('–').at(-1);
            const pages = end === '30' ? '30' : '30–' + end;
            return select(first.bookId, 'с. ' + pages + ', ' + source.locator, first.note);
        }
        if (i === 108) return select(first.bookId, source.locator);
        return select(first.bookId, 'с. 292–293, ' + source.locator, 'Сверено правило SRD 3.5. Пагинация DMG по указателю.', 'rules', 'bibliography');
    }
    if (i >= 124 && i <= 133) return select(first.bookId, 'с. 74–75, раздел Disease, таблица 3–14', 'Строка найдена в распознанном тексте DMG 3.0. По оглавлению раздел начинается на с. 74, следующий — на с. 75. Указаны границы раздела.');
    if (source.locator.startsWith('Power of Faerûn, с. 93')) return select('power-of-faerun-3-5e', source.locator);
    if ([213, 240, 247].includes(i)) return select('underdark-3-5e', 'с. 110, ' + source.locator);
    if (source.locator.startsWith('Dungeon Masters Guide, с. 83–84'))
        return select(first.bookId, source.locator, 'Сверена выбранная строка таблицы и описание. Фэнтезийный термин оригинала может отличаться от заголовка импорта.');
    if ([136, 138, 144, 145, 146, 147].includes(i)) return select(first.bookId, source.locator, srd, 'creature');
    if (source.edition === 'PF1 Unchained') {
        const unchained = refs.find(r => r.bookId === 'pathfinder-unchained-pathfinder-1e');
        if (!unchained) throw new Error('Нет ссылки на Unchained для №' + i);
        return select(unchained.bookId, unchained.locator || source.locator, unchained.note || srd, 'rules', unchained.status);
    }
    if (c.variantId === 'advanced-scurvy-pf1' || c.variantId === 'arthritis-curse-2e')
        return select(first.bookId, first.locator ?? source.locator, 'Проверен эффект заклинания. Он не задаёт правила обычной болезни.', 'spell');
    if (c.variantId === 'gaki-2e') return select(first.bookId, first.locator || source.locator, first.note, first.scope, first.status);
    if (source.edition.startsWith('PF1 Core')) return select('core-pf1', 'с. 557, ' + source.locator, srd);
    if ([278, 279].includes(i)) return select(first.bookId, 'с. 146, Ghoul / Ghast', srd, 'creature');
    if (c.variantId?.startsWith('pf2-')) {
        const variant = refs.find(r => r.evidenceUrl === source.url);
        if (!variant) throw new Error('Нет ссылки на вариант ' + c.variantId);
        return select(variant.bookId, source.locator, variant.note);
    }
    if (source.locator.startsWith('GM Core,') || i === 297) {
        const guide = 'gamemastery-guide-pathfinder-2e';
        const core = 'gm-core-pathfinder-2e-remaster';
        const vault = 'treasure-vault-remastered-pathfinder-2e-remaster';
        const result = select(i === 297 ? vault : core, source.locator, srd);
        const notes: Record<number, string> = {
            298: 'В Gamemastery Guide номер 5 напечатан дважды. В GM Core последовательно пронумерованы все семь эффектов.',
            299: 'Последняя стадия даёт Clumsy 2 и штраф скорости 10 футов. Уточняет повтор номера в GM Core.',
            303: 'Описание начато на с. 118 и продолжается на с. 119.',
            304: 'В электронной версии на стадии 3 стоит Clumsy 2, в распознанном тексте книги встречается 3. В игре выбрано значение 2 по GM Core.',
            308: 'На стадии 4 паралич длится один раунд. Срок последней стадии в этом блоке не указан.',
            310: 'Инкубация двое суток. У GM Core трое суток. Доступна отдельная версия.',
            312: 'В старой версии кашель мешает произнесению слов. В GM Core проверяется признак concentrate. Доступна отдельная версия.',
        };
        const links = result.sourceIndex.references.map((ref): DiseaseSourceReference => {
            if (ref.bookId === guide) return {
                ...ref, status: 'confirmed', scope: 'rules', evidenceUrl: gmGuideUrl,
                locator: i === 303 ? 'с. 118–119, Choking Death' : ref.locator,
                note: notes[i] ?? 'Сверены Сл и стадии по электронному тексту Gamemastery Guide, с. 118–119.',
            };
            if (ref.bookId === 'treasure-vault-pathfinder-2e') return {
                ...ref, status: 'confirmed', scope: 'rules', evidenceUrl: 'https://pathfinder2e.org/browse/afflictions/index.html#blightburn-sickness',
                note: 'Воспроизведение Treasure Vault. Сл 32 для типичного источника, третья стадия длится неделю, четвёртая месяц.',
            };
            return ref;
        });
        if (i === 297) links.push({ bookId: 'vaultlines-225', status: 'confirmed', scope: 'rules',
            evidenceUrl: 'https://2e.aonprd.com/Diseases.aspx?ID=45', locator: 'с. 209, Blightburn Sickness',
            note: 'В Archives of Nethys у Vaultlines поле Saving Throw пустое. Стадии 3 и 4 длятся по суткам. Доступна отдельная версия с авторской Сл.' });
        if (i === 306) links.push({ bookId: 'cult-of-cinders-pathfinder-2e', status: 'confirmed', scope: 'rules',
            evidenceUrl: 'https://pathfinder2e.org/browse/afflictions/index.html#malaria', locator: 'с. 71, Malaria',
            note: 'В приключении две стадии и Сл 23 вместо Сл 16 из общих правил. Доступна отдельная версия.' });
        return { ...result, sourceIndex: { ...result.sourceIndex, references: links } };
    }
    return entry;
}
