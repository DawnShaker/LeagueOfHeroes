import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { syntaxTree } from '@codemirror/language';
import { Compartment, EditorSelection, EditorState, Transaction, type Range } from '@codemirror/state';
import { Decoration, EditorView, keymap, ViewPlugin, WidgetType, type ViewUpdate } from '@codemirror/view';

type SyntaxNode = ReturnType<typeof syntaxTree>['topNode'];
type TextSelection = { from: number; to: number };

class Marker extends WidgetType {
  constructor(readonly text: string, readonly label = '') { super(); }
  eq(other: Marker) { return this.text === other.text && this.label === other.label; }
  toDOM() {
    const mark = document.createElement('span');
    mark.className = 'docs-live-marker';
    mark.textContent = this.text;
    if (this.label) {
      mark.setAttribute('role', 'img');
      mark.setAttribute('aria-label', this.label);
    } else mark.setAttribute('aria-hidden', 'true');
    return mark;
  }
}

function decorate(view: EditorView) {
  const { doc, selection } = view.state;
  const active = view.hasFocus ? selection.ranges.map(range => ({
    from: doc.lineAt(range.from).from, to: doc.lineAt(range.to).to,
  })) : [];
  const ranges: Range<Decoration>[] = [];
  const added = new Set<string>();
  const structural = new Set(['HeaderMark', 'QuoteMark', 'EmphasisMark', 'StrikethroughMark']);
  const inlineStyles: Record<string, string> = {
    StrongEmphasis: 'docs-live-strong', Emphasis: 'docs-live-emphasis', Strikethrough: 'docs-live-strike',
    InlineCode: 'docs-live-code', Link: 'docs-live-link', Image: 'docs-live-link', Autolink: 'docs-live-link',
  };

  function isActive(from: number, to: number) {
    return active.some(line => line.from < to && from <= line.to);
  }

  function line(position: number, className: string) {
    const key = `${position}:${className}`;
    if (added.has(key)) return;
    added.add(key);
    ranges.push(Decoration.line({ attributes: { class: className } }).range(position));
  }

  function mask(from: number, to: number, widget?: Marker) {
    if (from >= to || isActive(from, to)) return;
    const key = `${from}:${to}:mask`;
    if (added.has(key)) return;
    added.add(key);
    ranges.push(Decoration.replace({ widget, inclusive: false }).range(from, to));
  }

  function visit(node: SyntaxNode, visible: TextSelection) {
    const { name, from, to } = node;
    const depth = /^(?:ATX|Setext)Heading([1-6])$/.exec(name)?.[1];
    if (depth) line(doc.lineAt(from).from, `docs-live-heading docs-live-heading-${depth}`);
    if (name === 'Blockquote' || name === 'FencedCode' || name === 'CodeBlock') {
      const className = name === 'Blockquote' ? 'docs-live-quote' : 'docs-live-code';
      const end = Math.min(to, visible.to);
      for (let row = doc.lineAt(Math.max(from, visible.from)); row.from < end; row = doc.lineAt(row.to + 1)) {
        line(row.from, className);
        if (row.to >= end) break;
      }
    }
    const style = inlineStyles[name];
    if (style && to > from) {
      const key = `${from}:${to}:${style}`;
      if (!added.has(key)) {
        added.add(key);
        ranges.push(Decoration.mark({ class: style }).range(from, to));
      }
    }
    if (name === 'Link' || name === 'Image' || name === 'Autolink') {
      const marks = node.getChildren('LinkMark');
      const first = marks[0];
      const last = name === 'Autolink' ? marks.at(-1) : marks.find(mark => doc.sliceString(mark.from, mark.to) === ']');
      if (first && last && last.from >= first.to) {
        mask(from, first.to, name === 'Image' ? new Marker('▧ ') : undefined);
        mask(last.from, to);
      }
    }
    if (name === 'ListMark') {
      const bullet = doc.sliceString(from, to);
      if (/^[-+*]$/.test(bullet)) mask(from, to, new Marker('•'));
    }
    if (name === 'TaskMarker') {
      const checked = /x/i.test(doc.sliceString(from, to));
      mask(from, to, new Marker(checked ? '☑' : '☐', checked ? 'Выполнено' : 'Не выполнено'));
    }
    if (name === 'CodeMark' && node.parent?.name === 'InlineCode') mask(from, to);
    if (structural.has(name)) {
      const trailingSpace = (name === 'HeaderMark' || name === 'QuoteMark') && doc.sliceString(to, to + 1) === ' ';
      mask(from, trailingSpace ? to + 1 : to);
    }
    if (name === 'Escape' && doc.sliceString(from, from + 1) === '\\') mask(from, from + 1);
  }

  for (const visible of view.visibleRanges) {
    syntaxTree(view.state).iterate({ ...visible, enter: ref => visit(ref.node, visible) });
  }
  return Decoration.set(ranges, true);
}

const liveDecorations = ViewPlugin.fromClass(class {
  decorations;
  constructor(view: EditorView) { this.decorations = decorate(view); }
  update(update: ViewUpdate) {
    if (update.docChanged || update.selectionSet || update.focusChanged || update.viewportChanged ||
      syntaxTree(update.startState) !== syntaxTree(update.state)) this.decorations = decorate(update.view);
  }
}, { decorations: plugin => plugin.decorations });

interface LiveDocumentEditorOptions {
  mount: HTMLElement;
  text: string;
  selection: TextSelection;
  live: boolean;
  readOnly: boolean;
  limit: number;
  onChange: (text: string) => void;
  onLimit: () => void;
}

export function createLiveDocumentEditor(options: LiveDocumentEditorOptions) {
  const mode = new Compartment();
  const access = new Compartment();
  const presentation = (enabled: boolean) => enabled ? [liveDecorations, EditorView.contentAttributes.of({ 'aria-describedby': 'docs-live-hint' })] : [];
  const editable = (readOnly: boolean) => [EditorState.readOnly.of(readOnly), EditorView.editable.of(!readOnly)];
  const view = new EditorView({
    parent: options.mount,
    state: EditorState.create({
      doc: options.text,
      selection: EditorSelection.single(options.selection.from, options.selection.to),
      extensions: [
        history(), keymap.of([...defaultKeymap, ...historyKeymap]), EditorView.lineWrapping,
        markdown({ base: markdownLanguage, addKeymap: false }),
        EditorView.contentAttributes.of({ 'aria-labelledby': 'docs-body-label' }),
        EditorState.changeFilter.of(transaction => {
          if (!transaction.docChanged || transaction.newDoc.length <= options.limit) return true;
          queueMicrotask(options.onLimit);
          return false;
        }),
        EditorView.updateListener.of(update => { if (update.docChanged) options.onChange(update.state.doc.toString()); }),
        mode.of(presentation(options.live)), access.of(editable(options.readOnly)),
      ],
    }),
  });

  return {
    selection: () => ({ from: view.state.selection.main.from, to: view.state.selection.main.to }),
    select: (from: number, to: number) => view.dispatch({ selection: EditorSelection.single(from, to) }),
    replace(text: string, from: number, to: number, selection?: TextSelection) {
      const insert = text.replace(/\r\n?/g, '\n');
      const cursor = from + insert.length;
      view.dispatch({
        changes: { from, to, insert },
        selection: EditorSelection.single(selection?.from ?? cursor, selection?.to ?? cursor),
        annotations: Transaction.userEvent.of('input'),
      });
    },
    mode: (live: boolean) => view.dispatch({ effects: mode.reconfigure(presentation(live)) }),
    setReadOnly: (readOnly: boolean) => view.dispatch({ effects: access.reconfigure(editable(readOnly)) }),
    focus: () => view.focus(),
    measure: () => view.requestMeasure(),
    destroy: () => view.destroy(),
  };
}

export type LiveDocumentEditor = ReturnType<typeof createLiveDocumentEditor>;
