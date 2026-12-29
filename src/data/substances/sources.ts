export const sources = {
  phb: { edition: '5e', title: 'Player’s Handbook (2014) · Adventuring Gear', url: 'https://www.dndbeyond.com/equipment/204-antitoxin' },
  revised: { edition: '2024', title: 'Player’s Handbook (2024) · Adventuring Gear', url: 'https://www.dndbeyond.com/sources/dnd/br-2024/equipment/' },
  herbs: { edition: '5e', title: 'Explorer’s Guide to Wildemount · Herbs of the Othemoor' },
  blight: { edition: '5e', title: 'Explorer’s Guide to Wildemount · Blightshore' },
  sharn: { edition: '5e', title: 'Eberron: Rising from the Last War · Sharn, Drugs' },
  orchid: { edition: '5e', title: 'Journeys through the Radiant Citadel · Orchids of the Invisible Mountain' },
  pastry: { edition: '5e', title: 'Curse of Strahd · Old Bonegrinder, Dream Pastries' },
  chult: { edition: '5e', title: 'Tomb of Annihilation · прил. C, Flora and Fauna' },
  fungi: { edition: '5e', title: 'Out of the Abyss · гл. 2, Fungi of the Underdark' },
  tunnels: { edition: '5e', title: 'Out of the Abyss · гл. 4, Whorlstone Tunnels' },
  lords: { edition: '3.0', title: 'Lords of Darkness · Forgotten Realms, Drugs', url: 'https://www.realmshelps.net/stores/drugs.shtml' },
  vile: { edition: '3.0', title: 'Book of Vile Darkness · с. 41–44, Drugs, табл. 3–4 и 3–5', url: 'https://housegriffon.com/RPG/Games/DnD/dd3.x/3.0eCore/BookVileDarkness.pdf#page=41' },
  sarlona: { edition: '3.5', title: 'Secrets of Sarlona · Special Substances and Items, табл. 3–2' },
  towers: { edition: '3.5', title: 'Sharn: City of Towers · Эберрон, с. 160–162' },
  fantasy: { edition: '3.5', title: 'Dragon №315 · Return to the Lost City и Dungeon №142 · Masque of Dreams' },
  blood: { edition: '3.5', title: 'Dungeon №126 · Blood of Malar' },
  welcome: { edition: '3.5', title: 'Dungeon №145 · Vile Addiction' },
  sehan: { edition: '3.5', title: 'Dungeon №146 · Spawn of Sehan' },
} as const;

export type Source = keyof typeof sources;
type BookOf<E extends string> = { [K in Source]: (typeof sources)[K]['edition'] extends E ? K : never }[Source];
export type EarlierBook = BookOf<'3.0' | '3.5'>;

interface Identity {
  id: string;
  name: string;
  english: string;
  group: 'Защита' | 'Восстановление' | 'Восприятие' | 'Бой' | 'Магия' | 'Сознание' | 'Превращение';
  price: string | null;
  summary: string;
  effect: string;
  risk: string;
}

export interface Fifth extends Identity {
  source: BookOf<'5e'>;
  dependence?: string;
}

export interface Earlier extends Identity {
  source: EarlierBook;
  reprint?: EarlierBook;
  save: string;
  dependence: 'нет' | 'ничтожная' | 'низкая' | 'средняя' | 'высокая' | 'крайняя' | 'губительная' | 'не указана' | 'низкая, у вампиров высокая';
  adaptation: string;
}

export type Substance = Fifth | Earlier;
