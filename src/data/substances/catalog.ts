import { adventures } from './adventures.ts';
import { initialSelection } from './fifth.ts';
import { realms } from './realms.ts';
import { sources, type Substance } from './sources.ts';
import { thirdFive } from './thirdFive.ts';
import { vile } from './vile.ts';
import { collectFamilies, type RecordRow } from './history.ts';
import { classic } from './classic.ts';
import { forgotten } from './forgotten.ts';
import { fourth } from './fourth.ts';
import { modern } from './modern.ts';
import { osssra } from './osssra.ts';


function fromBook(item: Substance): RecordRow {
  const { source, ...record } = item;
  const book = sources[source];
  const reprint = 'reprint' in item && item.reprint ? sources[item.reprint] : null;
  return {
    ...record, ...book,
    title: reprint ? book.title + ' · также ' + reprint.title : book.title,
  };
}

const otherEditions: RecordRow[] = [
  {
    id: 'antitoxin', name: 'Противоядие', english: 'Antitoxin', ...sources.revised,
    group: 'Защита', price: '50 зм', summary: 'Защита от состояния «отравленный»',
    effect: 'Бонусным действием выпейте флакон. На час вы получаете преимущество на спасброски, чтобы избежать состояния «отравленный» или прекратить его.',
    risk: 'В этом описании отсутствует ограничение по типу существа.',
  },
  {
    id: 'dreamlily', name: 'Сонная лилия', english: 'Dreamlily', ...sources.towers,
    group: 'Бой', price: '1 зм', summary: 'Подавление страха на 8 часов',
    effect: 'Подавляет страх и позволяет действовать даже при −4 хитах.',
    risk: 'Ограничивает действия в раунде. Правило отрицательных хитов относится к 3.5.',
    save: 'Стойкость Сл 12', dependence: 'высокая',
  },
  {
    id: 'dreamlily', name: 'Сонная лилия', english: 'Dreamlily', ...sources.sarlona,
    group: 'Бой', price: '1 зм', summary: 'Страх, отрицательные хиты и зависимость',
    effect: 'Первый провал на 8 часов даёт иммунитет к страху и возможность действовать при 0…−4 хитах. Доступно одно действие за раунд. Второй провал наносит 1к4 урона Мудрости.',
    risk: 'Передозировка при провале Воли Сл 10 наносит 2к4 урона. Зависимость снижает спасброски Воли на 2. Для избавления нужны два успешных спасброска подряд.',
    save: 'Стойкость Сл 12, дважды', dependence: 'Стойкость Сл 14, через два месяца зависимости Сл 25',
    variant: 'Сарлона',
  },
  ...([
    ['3.5', 'Player’s Handbook · с. 128, Special Substances and Items', 'https://www.d20srd.org/srd/equipment/goodsAndServices.htm#antitoxin'],
  ] as const).map(([edition, title, url]): RecordRow => ({
    id: 'antitoxin', name: 'Противоядие', english: 'Antitoxin', edition, title, url,
    group: 'Защита', price: '50 зм', summary: 'Защита от яда на час',
    effect: 'На час даёт алхимический бонус +5 к спасброскам Стойкости против яда.',
    risk: 'Само по себе не прекращает уже действующее отравление.',
  })),
  ...([
    ['Чёрная / Black', '240 зм', 'Усиливает малую метку или заклинание чародея.', 15, 'средняя'],
    ['Синяя / Blue', '750 зм', 'Позволяет сохранить применение способности метки или заклинания.', 18, 'высокая'],
    ['Красная / Red', '1 200 зм', 'Усиливает серию заклинаний или применений меток.', 20, 'крайняя'],
  ] as const).map(([variant, price, effect, dc, dependence]): RecordRow => ({
    id: 'dragons-blood', name: 'Драконья кровь', english: 'Dragon’s Blood', ...sources.towers,
    group: 'Магия', summary: 'Усиление магии меток и чародеев', variant, price, effect,
    risk: 'Сила эффекта и риск зависимости зависят от цвета крови.',
    save: 'Стойкость Сл ' + dc, dependence,
  })),
];

export const sourceRows: RecordRow[] = [
  ...[...initialSelection, ...adventures, ...realms, ...thirdFive, ...vile].map(fromBook),
  ...otherEditions, ...modern, ...fourth, ...classic, ...forgotten, ...osssra,
];

// В Sharn 5e результат и срок оставлены мастеру. Три игровых цвета 3.5 остаются.
export const substances = collectFamilies(sourceRows.filter(row =>
  !row.kind && !row.edition.startsWith('pf') && !(row.id === 'dragons-blood' && row.edition === '5e')
));

export const versions = substances.flatMap(item => item.versions);
