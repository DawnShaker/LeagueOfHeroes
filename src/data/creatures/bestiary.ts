import { companions } from './companions.ts';
import { elementals } from './elementals.ts';
import { creaturesByFeatId } from './featCreatures.ts';
import { additionalFamiliarBeasts } from './familiarBeasts.ts';
import { familiarIds } from './references.ts';

// Эти статблоки остаются в бестиарии, но их нет в списке форм фамильяра Лиги.
const bestiaryOnly = new Set(['crow-wdmm', 'giant-fly-xdmg']);
export const bestiaryFamiliarIds = new Set([
  ...familiarIds,
  ...additionalFamiliarBeasts.map(creature => creature.id).filter(id => !bestiaryOnly.has(id)),
]);

const byId = new Map(additionalFamiliarBeasts.map(creature => [creature.id, creature]));
for (const creature of [...companions, ...elementals, ...Object.values(creaturesByFeatId).flatMap(creatures => creatures ?? [])]) {
  byId.set(creature.id, creature);
}

export const bestiaryCreatures = [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
