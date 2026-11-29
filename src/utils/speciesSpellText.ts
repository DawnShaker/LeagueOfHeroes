import { speciesSpellAliases, speciesSpellIds } from '../data/species/spellReferences';
import { spells } from '../data/spells/index.ts';

export const speciesSpellIndex = new Map(spells.map(spell => [spell.id, spell]));

export function speciesSpellText(text: string, ids: readonly string[]) {
  const names = new Map<string, { id: string; label?: string }>();
  for (const id of ids) {
    const spell = speciesSpellIndex.get(id);
    if (!spell) continue;
    names.set(spell.name.toLocaleLowerCase('ru'), { id });
    for (const [alias, label] of Object.entries(speciesSpellAliases[id] ?? {})) {
      names.set(alias.toLocaleLowerCase('ru'), { id, label });
    }
  }

  const alternatives = [...names.keys()].sort((a, b) => b.length - a.length)
    .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = alternatives.length
    ? new RegExp(`\\[spell:([^|\\]]+)(?:\\|([^\\]]+))?\\]|(?<![\\p{L}\\p{N}])(?:${alternatives.join('|')})(?![\\p{L}\\p{N}])`, 'giu')
    : /\[spell:([^|\]]+)(?:\|([^\]]+))?\]/gi;
  const parts: { text: string; id?: string }[] = [];
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    const reference = names.get(match[0].toLocaleLowerCase('ru'));
    const id = match[1] ?? reference?.id;
    const spell = id ? speciesSpellIndex.get(id) : undefined;
    if (match.index > offset) parts.push({ text: text.slice(offset, match.index) });
    parts.push({ text: match[2] ?? (match[1] ? spell?.name ?? match[1] : reference?.label ?? match[0]), id: spell?.id });
    offset = match.index + match[0].length;
  }
  if (offset < text.length) parts.push({ text: text.slice(offset) });
  return parts;
}

export function speciesAbilitySpellIds(title: string, text: string) {
  return [...new Set(speciesSpellText(text, speciesSpellIds(title)).flatMap(part => part.id ? [part.id] : []))];
}
