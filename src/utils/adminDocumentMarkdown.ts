import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';

type MarkdownNode = ReturnType<typeof fromMarkdown>['children'][number];
type LinkedDocument = { id: string; title: string };
type RenderAttachment = (url: string, label: string, inline: boolean) => HTMLElement | null;

export const documentsPath = '/test/cabinet/documents/';
export const documentIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
export const documentBodyLimit = 100_000;

export function documentHref(id: string) {
  return `${documentsPath}?doc=${encodeURIComponent(id)}`;
}

function parse(source: string) {
  return fromMarkdown(source, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
}

function localDocumentId(href: string) {
  try {
    const url = new URL(href, location.origin);
    const id = url.searchParams.get('doc') ?? '';
    if (url.origin === location.origin && url.pathname === documentsPath && documentIdPattern.test(id)) return id.toLowerCase();
  } catch { /* Invalid Markdown link. */ }
  return null;
}

function safeHref(href: string) {
  try {
    const url = new URL(href, location.href);
    if (['http:', 'https:', 'mailto:'].includes(url.protocol)) return url.href;
  } catch { /* Leave invalid destinations as text. */ }
  return null;
}

function wikiTitles(documents: LinkedDocument[]) {
  const titles = new Map<string, string | null>();
  for (const doc of documents) {
    const title = doc.title.toLocaleLowerCase('ru');
    titles.set(title, titles.has(title) ? null : doc.id);
  }
  return titles;
}

function wikiParts(value: string, titles: ReturnType<typeof wikiTitles>) {
  return Array.from(value.matchAll(/(!?)\[\[([^\[\]\n|#]+)(?:\|([^\[\]\n]+))?\]\]/g), match => ({
    text: match[0], index: match.index, label: match[3] || match[2],
    id: match[1] ? null : titles.get(match[2].trim().toLocaleLowerCase('ru')),
  }));
}

export function collectDocumentLinks(source: string, documents: LinkedDocument[]) {
  const valid = new Set(documents.map(doc => doc.id));
  const links = new Set<string>();
  const tree = parse(source);
  const titles = wikiTitles(documents);
  const definitions = new Map(tree.children.flatMap(node => node.type === 'definition' ? [[node.identifier, node.url] as const] : []));

  function walk(node: MarkdownNode) {
    if (node.type === 'text') {
      for (const part of wikiParts(node.value, titles)) if (part.id) links.add(part.id);
    } else if (node.type === 'link' || node.type === 'linkReference') {
      const id = localDocumentId(node.type === 'link' ? node.url : definitions.get(node.identifier) ?? '');
      if (id && valid.has(id)) links.add(id);
    } else if ('children' in node) node.children.forEach(walk);
  }
  tree.children.forEach(walk);
  return [...links];
}

export function renderDocumentMarkdown(target: HTMLElement, source: string, documents: LinkedDocument[], renderAttachment?: RenderAttachment) {
  const tree = parse(source);
  const titles = wikiTitles(documents);
  const headings: HTMLHeadingElement[] = [];
  const definitions = new Map(tree.children.flatMap(node => node.type === 'definition' ? [[node.identifier, node.url] as const] : []));
  const fragment = document.createDocumentFragment();
  function inlineText(node: MarkdownNode): string {
    if ('value' in node) return node.value;
    if ('alt' in node) return node.alt ?? '';
    if ('children' in node) return node.children.map(inlineText).join('');
    return '';
  }

  function append(parent: HTMLElement | DocumentFragment, node: MarkdownNode, insideLink = false) {
    function element(tag: string) {
      const child = document.createElement(tag);
      parent.append(child);
      return child;
    }
    function children(tag: string) {
      const child = element(tag);
      if ('children' in node) node.children.forEach(item => append(child, item, insideLink));
      return child;
    }

    switch (node.type) {
      case 'text': {
        if (insideLink) { parent.append(node.value); break; }
        let offset = 0;
        for (const part of wikiParts(node.value, titles)) {
          parent.append(node.value.slice(offset, part.index));
          if (part.id) {
            const link = document.createElement('a');
            link.href = documentHref(part.id);
            link.textContent = part.label;
            parent.append(link);
          } else parent.append(part.text);
          offset = part.index + part.text.length;
        }
        parent.append(node.value.slice(offset));
        break;
      }
      case 'paragraph': children('p'); break;
      case 'heading': {
        const heading = children(`h${Math.min(node.depth + 2, 6)}`) as HTMLHeadingElement;
        heading.id = `${target.id}-heading-${headings.length + 1}`;
        headings.push(heading);
        break;
      }
      case 'emphasis': children('em'); break;
      case 'strong': children('strong'); break;
      case 'delete': children('del'); break;
      case 'blockquote': children('blockquote'); break;
      case 'list': {
        const list = children(node.ordered ? 'ol' : 'ul');
        if (list instanceof HTMLOListElement && node.start != null) list.start = node.start;
        break;
      }
      case 'listItem': {
        const item = element('li');
        if (node.checked != null) {
          const check = document.createElement('input');
          check.type = 'checkbox';
          check.checked = node.checked;
          check.disabled = true;
          check.setAttribute('aria-label', node.checked ? 'Выполнено' : 'Не выполнено');
          item.append(check);
          item.classList.add('docs-task-item');
        }
        node.children.forEach(child => append(item, child, insideLink));
        break;
      }
      case 'inlineCode': element('code').textContent = node.value; break;
      case 'code': {
        const code = document.createElement('code');
        code.textContent = node.value;
        element('pre').append(code);
        break;
      }
      case 'table': {
        const frame = element('div');
        frame.className = 'docs-table-scroll';
        frame.tabIndex = 0;
        frame.setAttribute('role', 'region');
        frame.setAttribute('aria-label', 'Таблица');
        const table = frame.appendChild(document.createElement('table'));
        const head = table.createTHead();
        const body = table.createTBody();
        node.children.forEach((row, index) => {
          const tr = (index ? body : head).insertRow();
          row.children.forEach(cell => {
            const td = tr.appendChild(document.createElement(index ? 'td' : 'th'));
            if (!index) td.scope = 'col';
            cell.children.forEach(child => append(td, child, insideLink));
          });
        });
        break;
      }
      case 'link':
      case 'linkReference': {
        const destination = node.type === 'link' ? node.url : definitions.get(node.identifier) ?? '';
        const attachment = !insideLink && renderAttachment?.(destination, node.children.map(inlineText).join(''), false);
        if (attachment) { parent.append(attachment); break; }
        const href = safeHref(destination);
        const link = href ? element('a') as HTMLAnchorElement : null;
        if (link && href) link.href = href;
        node.children.forEach(child => append(link ?? parent, child, true));
        break;
      }
      case 'image':
      case 'imageReference': {
        const destination = node.type === 'image' ? node.url : definitions.get(node.identifier) ?? '';
        const attachment = !insideLink && renderAttachment?.(destination, node.alt ?? '', true);
        parent.append(attachment || node.alt || '');
        break;
      }
      case 'html': parent.append(node.value); break;
      case 'thematicBreak': element('hr'); break;
      case 'break': element('br'); break;
      case 'footnoteReference': parent.append(` [${node.label ?? node.identifier}]`); break;
      case 'footnoteDefinition': {
        const note = element('div');
        note.append(`[${node.label ?? node.identifier}] `);
        node.children.forEach(child => append(note, child));
        break;
      }
    }
  }

  tree.children.forEach(node => append(fragment, node));
  target.replaceChildren(fragment);
  return headings;
}
