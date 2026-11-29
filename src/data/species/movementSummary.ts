type MovementSpeed = number | 'walk';

export interface MovementSummary {
  swimming?: MovementSpeed;
  climbing?: MovementSpeed;
  flying?: MovementSpeed;
  note?: string;
}

export const speciesMovementSummaries: Partial<Record<string, MovementSummary>> = {
  aarakocra: { flying: 'walk', note: 'Полёт недоступен в средних или тяжёлых доспехах.' },
  fairy: { flying: 'walk', note: 'Полёт недоступен в средних или тяжёлых доспехах.' },
  owlin: { flying: 'walk', note: 'Полёт недоступен в средних или тяжёлых доспехах.' },
  tiefling$winged: { flying: '30', note: 'Полёт недоступен в тяжёлых доспехах.' },
  triton: { swimming: 'walk' },
  locathah: { swimming: 'walk' },
  lizardfolk: { swimming: 'walk' },
  giff: { swimming: 'walk' },
  elf$sea: { swimming: 'walk' },
  genasi$water: { swimming: 'walk' },
  dhampir: { climbing: 'walk' },
  grung: { climbing: '30' },
  hadozee: { climbing: 'walk' },
  tabaxi: { climbing: 'walk' },
};
