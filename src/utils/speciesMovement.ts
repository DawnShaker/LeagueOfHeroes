import type { SpeciesVariant } from '../types/species.ts';
import * as movementData from '../data/species/movementSummary.ts';
import type { MovementSummary } from '../data/species/movementSummary.ts';

type SwimmingSpeed = MovementSummary['swimming'];

// Older StackBlitz projects expose only the swimming speed map.
const { speciesMovementSummaries, speciesSwimmingSpeeds }: {
  speciesMovementSummaries?: Partial<Record<string, MovementSummary>>;
  speciesSwimmingSpeeds?: Partial<Record<string, SwimmingSpeed>>;
} = movementData;

export function speciesMovement(id: string): MovementSummary | undefined {
  const summary = speciesMovementSummaries?.[id];
  if (summary) return summary;
  const swimming = speciesSwimmingSpeeds?.[id];
  return swimming === undefined ? undefined : { swimming };
}

export function speciesSpeed(base: number, variant?: SpeciesVariant['speed'], movement?: MovementSummary | SwimmingSpeed): { label: string; value: number }[] {
  const walk = typeof variant === 'number' ? variant : variant?.walk ?? base;
  const variantSpeeds = typeof variant === 'object' ? variant : undefined;
  const speeds = {
    ...(typeof movement === 'object' ? movement : { swimming: movement }),
    ...variantSpeeds,
    walk,
  };
  return ([['walk', 'Ходьба'], ['swimming', 'Плавание'], ['climbing', 'Лазание'], ['flying', 'Полёт']] as const)
    .flatMap(([key, label]) => {
      const speed = speeds[key];
      return speed === undefined ? [] : [{ label, value: speed === 'walk' ? walk : speed }];
    });
}
