import { companions } from './companions.ts';
import { creaturesByFeatId } from './featCreatures.ts';
import { additionalFamiliarBeasts } from './familiarBeasts.ts';
import { familiarIds } from './references.ts';

export const bestiaryFamiliarIds = new Set([
  ...familiarIds,
  ...additionalFamiliarBeasts.map(creature => creature.id),
]);

const byId = new Map(additionalFamiliarBeasts.map(creature => [creature.id, creature]));
for (const creature of [...companions, ...Object.values(creaturesByFeatId).flatMap(creatures => creatures ?? [])]) {
  byId.set(creature.id, creature);
}

export const bestiaryCreatures = [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
