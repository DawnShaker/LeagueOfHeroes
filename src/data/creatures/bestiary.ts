import { companions } from './companions.ts';
import { elementals } from './elementals.ts';
import { creaturesByFeatId } from './featCreatures.ts';
import { additionalFamiliarBeasts } from './familiarBeasts.ts';
import { familiarIds } from './references.ts';
import type { Creature } from '../../types/creature.ts';
import manual from './mm-2025.json' with { type: 'json' };
import book from '../books/mm-2025-en/book.json' with { type: 'json' };

// Эти статблоки остаются в бестиарии, но их нет в списке форм фамильяра Лиги.
const bestiaryOnly = new Set(['crow-wdmm', 'giant-fly-xdmg']);
export const bestiaryFamiliarIds = new Set([
  ...familiarIds,
  ...additionalFamiliarBeasts.map(creature => creature.id).filter(id => !bestiaryOnly.has(id)),
]);

const byId = new Map<string, Creature>(additionalFamiliarBeasts.map(creature => [creature.id, creature]));
for (const creature of [...companions, ...elementals, ...Object.values(creaturesByFeatId).flatMap(creatures => creatures ?? [])]) {
  byId.set(creature.id, creature);
}

// В ссылках читалки используется номер листа PDF, в статблоках — печатный номер.
const labels: Record<number, string> = book.pageLabels;
const pages = new Map(book.sections.flatMap(section => section.sourcePages.map(number => [
  Number(labels[number]), { section: section.id, number },
] as const)));
for (const { page, ...stats } of manual) {
  const target = pages.get(page);
  if (!target) throw new Error(`Нет страницы XMM ${page}`);
  const href = `/books/${book.id}/${target.section}/#page-${target.number}`;
  const source = { code: 'XMM', name: 'Бестиарий 2025', edition: '2024' as const, page, href };
  // Сохраняем переводы, токены, иллюстрации и ссылки на существ в других разделах сайта.
  const translated = byId.get(stats.id);
  byId.set(stats.id, {
    ...stats,
    ...translated,
    source,
    savingThrows: { ...stats.savingThrows, ...translated?.savingThrows },
    challenge: stats.challenge,
    hitDice: translated ? translated.hitDice : stats.hitDice,
    image: translated?.image ?? stats.image,
  });
}

export const bestiaryCreatures = [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
