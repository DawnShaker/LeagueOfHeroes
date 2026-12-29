import type { Substance } from './sources.ts';

export const editionLabels = {
  '2024': 'D&D 2024', '5e': 'D&D 5e (2014)', '4e': 'D&D 4e',
  '3.5': 'D&D 3.5', '3.0': 'D&D 3.0', 'ad2': 'AD&D 2e', 'ad1': 'AD&D 1e',
  becmi: 'D&D BECMI', bx: 'D&D B/X', holmes: 'Basic (Holmes)', odd: 'OD&D',
  pf2r: 'Pathfinder 2e Remaster', pf2: 'Pathfinder 2e', pf1: 'Pathfinder 1e',
  lore: 'Лор и романы', game: 'Видеоигры',
} as const;

export type Edition = keyof typeof editionLabels;
export type Risk = 'rated' | 'none' | 'unknown';
export interface Version {
  edition: Edition;
  group: Substance['group'];
  summary: string;
  title: string;
  url?: string;
  price: string | null;
  effect: string;
  risk: string;
  save?: string;
  dependence?: string;
  kind?: 'Описание' | 'Указатель';
  variant?: string;
}

export interface Family {
  id: string;
  name: string;
  english: string;
  versions: Version[];
  adaptation?: string;
}

export type RecordRow = Omit<Family, 'versions'> & Version;
export const editionKeys = Object.keys(editionLabels) as Edition[];

export function systemOf(edition: Edition) {
  if (edition === 'game' || edition === 'lore') return 'other';
  return edition.startsWith('pf') ? 'pf' : 'dnd';
}

export function riskOf(version: Version): Risk {
  if (!version.dependence || version.dependence === 'не указана') return 'unknown';
  return version.dependence === 'нет' ? 'none' : 'rated';
}

// Данные разных редакций остаются самостоятельными даже при общем адресе карточки.
export function collectFamilies(records: RecordRow[]): Family[] {
  const index = new Map<string, Family>();
  for (const { id, name, english, adaptation, ...version } of records) {
    const family = index.get(id) ?? { id, name, english, adaptation, versions: [] as Version[] };
    if (english !== family.english) version.variant ??= english;
    family.adaptation ??= adaptation;
    family.versions.push(version);
    index.set(id, family);
  }
  return [...index.values()].sort((a,b) => a.name.localeCompare(b.name, 'ru'));
}
