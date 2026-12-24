import type { magicItems } from '../data/magicItems';
import {itemRarityLabels, itemRarityStage, type ItemRarity} from '../../supabase/functions/_shared/itemStageRules.ts';

export type CatalogItem = (typeof magicItems)[number] & { materialMetadataHtml: string };
const catalogRarities = {
  Common:'COMMON', Uncommon:'UNCOMMON', Rare:'RARE', 'Very Rare':'VERY_RARE', Legendary:'LEGENDARY', Artifact:'ARTIFACT',
} as const satisfies Record<CatalogItem['rarity'], ItemRarity>;
export const rarityLabels = Object.fromEntries(Object.entries(catalogRarities).map(([key, value]) => [key, itemRarityLabels[value]]));
export const tableLabels: Record<string, string> = { A: 'Магия', Ar: 'Вооружения', I: 'Инструменты', R: 'Реликвии' };
export const craftingTools: Record<number, string> = {
  0: 'См. инструменты для немагического аналога',
  1: 'Инструменты алхимика', 2: 'Инструменты гончара', 3: 'Инструменты каллиграфа',
  4: 'Инструменты каменщика', 5: 'Инструменты картографа', 6: 'Инструменты кожевника',
  7: 'Инструменты кузнеца', 8: 'Инструменты пивовара', 9: 'Инструменты плотника',
  10: 'Инструменты повара', 11: 'Инструменты резчика по дереву', 12: 'Инструменты ремонтника',
  13: 'Инструменты сапожника', 14: 'Инструменты стеклодува', 15: 'Инструменты ткача',
  16: 'Инструменты художника', 17: 'Инструменты ювелира', 18: 'Набор отравителя',
  19: 'Набор травника', 20: 'Набор для маскировки',
  98: 'Требуется доплата за немагический аналог', 99: 'Невозможно создать',
};
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]!));
}
function renderAttunementRequirement(value: string): string {
  // Only restore internal item links. The label and all other markup stay escaped.
  return escapeHtml(value).replace(
    /&lt;a href=&quot;(\/magic-items\/[a-z0-9+-]+)&quot;&gt;(.+?)&lt;\/a&gt;/gi,
    '<a href="$1">$2</a>',
  );
}
export function renderMagicItemDescription(item: CatalogItem): string {
  const rarityClass = item.rarity.toLowerCase().replaceAll(' ', '-');
  const minimumStage = itemRarityStage[catalogRarities[item.rarity]];
  // Descriptions, base analog links and metadata are trusted, repository-owned HTML.
  return `<header class="item-header">
    <h2 id="selected-item-title" tabindex="-1">${escapeHtml(item.name)}</h2>
    <p class="item-name-en" lang="en">${escapeHtml(item.nameEn)}</p>
    <div class="item-badges"><span class="rarity ${rarityClass}">${rarityLabels[item.rarity]}</span><span>${escapeHtml(item.type)}</span></div>
    <p class="attunement-status">${item.attunement ? `Требует настройки${item.attunementRequirement ? ` ${renderAttunementRequirement(item.attunementRequirement)}` : ''}` : 'Не требует настройки'}</p>
    <p><a href="/general-rules#stage-magic-items">Доступен с ${minimumStage}-го этапа</a></p>
  </header>
  <div class="item-description">${item.description}</div>`;
}
export function renderMagicItemReference(item: CatalogItem): string {
  const tools = item.craftingTools.map(index => craftingTools[index]).filter(Boolean);
  const tables = (Array.isArray(item.table) ? item.table : item.table ? [item.table] : []).map(code => tableLabels[code] || code);
  return `${item.developerComment ? `<aside class="developer-comment"><h3>Комментарий разработчика</h3>${item.developerComment}</aside>` : ''}
  <details class="item-reference"><summary>Изготовление и справочные сведения</summary><div class="item-reference-body">
    ${tables.length ? `<p><strong>Таблица:</strong> ${tables.join(', ')}</p>` : ''}
    <p><strong>Вес:</strong> ${escapeHtml(item.weight)}${item.weightNote ? '<br>' + escapeHtml(item.weightNote).replaceAll('\n', '<br>') : ''}</p>
    ${item.baseAnalog ? `<p><strong>Базовый аналог:</strong> ${item.baseAnalog}</p>` : ''}
    ${tools.length ? `<p><strong>Инструменты для изготовления:</strong> ${tools.map(escapeHtml).join('; ')}</p>` : ''}
  </div></details>
  ${item.materialMetadataHtml}`;
}
export function renderMagicItemDetails(item: CatalogItem): string {
  const creatures = item.statBlockIds?.length
    ? `<section aria-label="Статблоки предмета" data-creature-ids="${escapeHtml(JSON.stringify(item.statBlockIds))}"></section>`
    : '';
  return renderMagicItemDescription(item) + creatures + renderMagicItemReference(item);
}
