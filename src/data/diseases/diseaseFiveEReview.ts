import type { DiseaseEntry, DiseaseMechanics, DiseaseSourceReference } from '../../types/diseases/disease';
import type { ReviewedOverride } from './diseaseConversions';
import { DISEASE_FIVE_E_REVIEW_VERSION } from './diseaseConversionRules.ts';

const mm = 'monster-manual-5e-2024';
const mpmm = 'monsters-of-the-multiverse-5e-2014';
const beyond = 'https://www.dndbeyond.com/monsters/';
const curse = 'Проклятие можно снять «Снятием проклятия» или другим эффектом, прекращающим проклятия.';
const poison = 'Снятие состояния «Отравленный», например «Малым восстановлением», прекращает эффект.';
const noHealing = 'Максимум хитов 0 означает мгновенную смерть. Возврат максимума сам по себе не восстанавливает текущие хиты.';
const timer: DiseaseMechanics = { mode: 'timer', trigger: 'manual', intervalMinutes: null, dc: null, target: 1,
    failureHpDice: null, effectIntervalMinutes: null, effectDice: null, effectLabel: '' };
function biteCheck(dc: number, trigger: 'rest' | 'interval'): DiseaseMechanics {
    return { ...timer, mode: 'successes', trigger, intervalMinutes: trigger === 'interval' ? 1440 : null, dc, failureHpDice: '1d10' };
}

type Profile = Pick<ReviewedOverride, 'infection' | 'effects' | 'progression' | 'treatment' | 'impactTags' | 'ruleIds' |
    'transmissionTags' | 'progressionTags' | 'treatmentTags' | 'mechanics' | 'pace' | 'questions'> & {
    key: string; locator: string; url: string; summary: string; difference: string;
    save?: [string, number]; automatic?: boolean; incubation?: string;
};

function creature(s: Profile): ReviewedOverride {
    const { key, locator, url, summary, difference, save, automatic, incubation, ...fields } = s;
    const book = key.startsWith('mpmm-') ? 'Monsters of the Multiverse' : 'Monster Manual 2024';
    return {
        ...fields, version: DISEASE_FIVE_E_REVIEW_VERSION, variantId: key,
        source: { id: '5e-' + key, edition: key.startsWith('mpmm-') ? 'D&D 2014 · MPMM' : 'D&D 2024',
            locator: book + ', ' + locator, url, summary },
        incubation: incubation ?? 'Мгновенно', infectionDc: automatic || !save ? null : save[1],
        dc: save ? [{ purpose: save[0], method: 'design', sourceDc: save[1], targetDc: save[1],
            note: 'Взята Сл из блока существа. Бросок попадания учитывается отдельно.' }] : [],
        changes: [difference],
    };
}

// Each variant retains the original disease identity and can be stored in a case independently.
export const fiveECreatureVariants: Record<string, ReviewedOverride> = {
    'disease-002': creature({
        key: 'mm24-aboleth', locator: 'с. 12, Aboleth, Mucus Cloud', url: beyond + '5194867-aboleth',
        summary: 'Подводное облако аболета проклинает существ в пределах 5 футов в конце его хода. Телосложение Сл 14. Проклятый дышит воздухом и водой, но лечится только под водой.',
        save: ['Облако в конце хода аболета', 14],
        infection: 'В конце хода аболета под водой каждое существо в его Эманации радиусом 5 футов совершает спасбросок Телосложения Сл 14. При провале оно проклято.',
        effects: 'Кожа покрывается слизью. Носитель может дышать и воздухом, и водой. Хиты можно восстанавливать только под водой.',
        progression: 'Выход из облака не снимает проклятие. Ограничения по времени и повторного спасброска для выздоровления нет.',
        treatment: curse, ruleIds: [], pace: 'По болезни', transmissionTags: ['Особый способ'],
        impactTags: ['Проклятие', 'Снижение восстановления'], progressionTags: ['Особое'], treatmentTags: ['Снятие проклятия'],
        difference: 'В блоке 2024 щупальце захватывает цель. Отдельной болезни от попадания и кислотного урона за сухую кожу нет.',
    }),
    'disease-008': creature({
        key: 'mm24-death-dog', locator: 'с. 91, Death Dog, Bite', url: beyond + '5194961-death-dog',
        summary: 'Спасбросок Телосложения Сл 12 при укусе. Первый провал отравляет. При последующих провалах раз в сутки максимум хитов уменьшается на 1к10. Успех прекращает эффект.',
        save: ['Укус и повторные спасброски', 12],
        infection: 'После попадания укусом совершите спасбросок Телосложения Сл 12. При успехе эффект не возникает.',
        effects: 'При первом провале цель Отравлена без потери максимума хитов. Пока она Отравлена, Продолжительный отдых не возвращает максимум. ' + noHealing,
        progression: 'Раз в 24 часа повторяйте спасбросок Телосложения Сл 12. При провале уменьшите максимум хитов на 1к10. При успехе Отравление заканчивается.',
        treatment: poison + ' После снятия Отравления максимум можно вернуть при следующем Продолжительном отдыхе.',
        transmissionTags: ['Рана или укус'], impactTags: ['Состояния', 'Снижение максимума хитов', 'Смерть'], ruleIds: ['legacy-poison'],
        treatmentTags: ['Спасброски', 'Малое восстановление'], progressionTags: ['Ежедневно'], pace: 'Дни', mechanics: biteCheck(12, 'interval'),
        questions: ['Журнал отмечает суточные проверки и сумму потерь. Мастер сверяет максимум с листом героя.'],
        difference: 'В редакции 2024 успешная суточная проверка прекращает Отравление. В версии 2014 успешная проверка только предотвращает очередную потерю.',
    }),
    'disease-014': creature({
        key: 'mm24-mummy', locator: 'с. 219–221, Mummy (219) и Mummy Lord (221), Rotting Fist', url: beyond + '5195135-mummy',
        summary: 'Обе мумии проклинают при попадании без спасброска. Каждые 24 часа теряется 3к6 максимума хитов. Проклятие повелителя блокирует все выгоды Продолжительного отдыха.',
        infection: 'Попадание Гниющим кулаком мумии или повелителя мумий по существу сразу накладывает проклятие. Спасброска нет. Отметьте, кто нанёс удар.',
        effects: 'Хиты нельзя восстанавливать. У обычной мумии Продолжительный отдых не возвращает максимум хитов. У повелителя такой отдых вообще не даёт преимуществ. Если удар снижает текущие хиты до 0, жертва умирает и рассыпается в прах.',
        progression: 'Каждые 24 часа уменьшайте максимум хитов на 3к6. Повторного спасброска нет. ' + noHealing,
        treatment: curse + ' После снятия проклятия восстановление максимума доступно при Продолжительном отдыхе.',
        ruleIds: [], pace: 'Дни', transmissionTags: ['Рана или укус'], impactTags: ['Проклятие', 'Снижение максимума хитов', 'Смерть'],
        progressionTags: ['Ежедневно'], treatmentTags: ['Снятие проклятия'],
        difference: 'Сл 12 и 16 относятся к версии 2014. В версии 2024 отдельно проверяйте падение до 0 хитов от самого удара. Утрата максимума до 0 также смертельна по общим правилам.',
    }),
    'disease-015': creature({
        key: 'mm24-otyugh', locator: 'с. 233, Otyugh, Bite', url: 'https://www.dndbeyond.com/sources/dnd/br-2024/creature-stat-blocks#Otyugh',
        summary: 'При попадании укусом цель Отравлена. В конце каждого Продолжительного отдыха спасбросок Телосложения Сл 15 против потери 1к10 максимума хитов. Успех прекращает Отравление.',
        automatic: true, save: ['В конце Продолжительного отдыха', 15],
        infection: 'При попадании укусом отьюга цель сразу Отравлена. При укусе спасброска нет.',
        effects: 'Пока действует это Отравление, накопленное снижение максимума хитов от укуса сохраняется. ' + noHealing,
        progression: 'В конце каждого Продолжительного отдыха совершите спасбросок Телосложения Сл 15. Провал уменьшает максимум хитов на 1к10. Успех снимает Отравление.',
        treatment: poison + ' При прекращении Отравления верните максимум хитов.',
        transmissionTags: ['Рана или укус'], impactTags: ['Состояния', 'Снижение максимума хитов', 'Смерть'], ruleIds: ['legacy-poison'],
        treatmentTags: ['Спасброски', 'Малое восстановление'], progressionTags: ['После отдыха'], pace: 'Дни', mechanics: biteCheck(15, 'rest'),
        questions: ['Отмечайте отдых и потерю максимума в журнале. При снятии Отравления верните максимум на листе героя.'],
        difference: 'В 2024 бросок перенесён на конец отдыха. Отдельная проверка по истечении суток отсутствует.',
    }),
    'disease-016': creature({
        key: 'mpmm-rot-grubs', locator: 'с. 237, Swarm of Rot Grubs и Single Rot Grub',
        url: 'https://fliphtml5.com/fqkpd/gdoo/Monsters_of_the_Multiverse_Colored/238/',
        summary: 'Контакт с одной личинкой или укус роя. Телосложение Сл 10. Отравленный в конце хода получает 1к6 урона ядом. Урон огнём позволяет повторить спасбросок.',
        save: ['Контакт, попадание роя и повтор после урона огнём', 10],
        infection: 'При контакте с одной личинкой или после попадания укусом роя совершите спасбросок Телосложения Сл 10. Провал вызывает Отравление.',
        effects: 'В конце каждого своего хода Отравленный получает 1к6 урона ядом. Если он заканчивает ход с 0 хитов под действием этого Отравления, он умирает.',
        progression: 'При каждом получении урона огнём можно повторить спасбросок Телосложения Сл 10. Успех прекращает эффект. Иных периодических спасбросков нет.',
        treatment: poison, transmissionTags: ['Рана или укус', 'Контакт'], ruleIds: ['legacy-poison'],
        impactTags: ['Урон', 'Состояния', 'Смерть'], progressionTags: ['Каждый ход'], pace: 'Часы и ходы', treatmentTags: ['Спасброски', 'Малое восстановление'],
        difference: 'В этой версии нет счётчика личинок. Огонь даёт шанс прекратить Отравление даже после первого хода. Урон наносится в конце хода.',
    }),
    'disease-021': creature({
        key: 'mm24-slaad', locator: 'с. 285, Red Slaad, Injecting Claw',
        url: 'https://roll20.net/compendium/dnd5e/Monsters%3ARed%20Slaad?expansion=34653&from_listings=true',
        summary: 'При попадании когтями по Гуманоиду, ещё не проклятому слаадом, Телосложение Сл 14. Скрытое проклятие длится 2к4 × 10 дней до появления головастика. Симптомы начинаются за сутки.',
        save: ['Попадание когтями', 14], incubation: '2к4 × 10 дней',
        infection: 'Если когти красного слаада попали по Гуманоиду без проклятия слаада, совершите спасбросок Телосложения Сл 14. При провале цель незаметно проклята и получает яйцо.',
        effects: 'В последние 24 часа Скорость вдвое меньше, а все Тесты к20 совершаются с Помехой. При выходе головастика носитель погибает.',
        progression: 'Бросьте 2к4, умножьте сумму на 10 дней. Журнал отмечает последние сутки и срок появления головастика. Новых спасбросков нет.',
        treatment: 'Снятие проклятия до выхода головастика уничтожает яйцо.', transmissionTags: ['Рана или укус'], ruleIds: [],
        impactTags: ['Проклятие', 'Паразиты', 'Модификаторы', 'Смерть'], progressionTags: ['Сюжетный таймер'], pace: 'Недели',
        treatmentTags: ['Снятие проклятия'], mechanics: timer, questions: ['Таймер отсчитывает весь срок до выхода головастика. Итог подтверждает мастер.'],
        difference: 'В версии 2024 срок составляет от 20 до 80 суток. Правило трёх календарных месяцев и дополнительный раунд из старой версии не применяются.',
    }),
    'disease-024': creature({
        key: 'mpmm-zuggtmoy', locator: 'с. 281, Zuggtmoy, Infestation Spores',
        url: 'https://www.gallifreyanfarm.com/wp-content/uploads/2025/08/DnD-5e-Mordenkainen-Presents-Monsters-of-the-Multiverse.pdf#page=282',
        summary: 'Зуггтмой выпускает облако радиусом 20 футов на минуту. Для любого существа Телосложение Сл 19. Успех даёт защиту на сутки. Три последующих суточных провала убивают носителя.',
        save: ['Облако и развитие', 19],
        infection: 'Зуггтмой может выпускать заражающие споры трижды в день. Облако радиусом 20 футов вокруг неё держится минуту. Любое существо в нём при появлении или последующем входе совершает спасбросок Телосложения Сл 19. Успех защищает от этих спор на 24 часа.',
        effects: 'Провал вызывает болезнь. Повторно заразиться до её окончания нельзя. При смерти от болезни подходящая жертва восстаёт споровым слугой.',
        progression: 'Каждые 24 часа повторяйте спасбросок Телосложения Сл 19. Первый успех излечивает. Три провала после заражения приводят к смерти.',
        treatment: 'Один успешный суточный спасбросок или специальное применение «Малого восстановления» по правилу Лиги.',
        transmissionTags: ['Воздух и споры'], impactTags: ['Смерть', 'Превращение'], ruleIds: ['spore-servant', 'legacy-cure'],
        progressionTags: ['Ежедневно'], pace: 'Дни', treatmentTags: ['Спасброски', 'Малое восстановление'],
        difference: 'Эта версия применима к любому существу в облаке. При заражении черта безумия не добавляется. Описан только блок самой Зуггтмой.',
    }),
};

export function reviewFiveEReferences(entry: DiseaseEntry): DiseaseEntry {
    const alternate = fiveECreatureVariants[entry.id];
    const comparison = entry.conversion?.source.id.startsWith('5e-contagion-');
    if (!alternate && !comparison) return entry;
    const ref: DiseaseSourceReference = alternate ? {
        bookId: alternate.variantId!.startsWith('mpmm-') ? mpmm : mm,
        locator: alternate.source.locator, evidenceUrl: alternate.source.url, scope: 'creature', status: 'confirmed',
        note: alternate.changes[0] + (entry.index === 14 ? ' Обычная мумия на с. 219, повелитель на с. 221.' : ''),
    } : {
        bookId: 'phb-2024', locator: 'с. 256, Contagion', scope: 'spell', status: 'confirmed',
        evidenceUrl: 'https://www.dndbeyond.com/spells/2619063-contagion',
        note: 'Для сравнения с редакцией 2014. В заклинании 2024 отсутствует выбор одной из шести болезней.',
    };
    const selected = entry.conversion?.variantId && entry.conversion.variantId === alternate?.variantId;
    const references = selected ? [ref] : [...entry.sourceIndex.references.filter(r => r.bookId !== ref.bookId), ref];
    return { ...entry, sourceIndex: { ...entry.sourceIndex, references, checkedOn: '2026-12-13',
        ...(selected ? { note: ref.note, status: ref.status } : {}) } };
}
