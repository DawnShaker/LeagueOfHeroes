// Normalize published references without mutating the spell access rules.
const paths: Record<string, string> = {
  '/feats/ritual%20caster': '/feats/ritual%20Caster',
  '/backgrounds/golgari%20agent': '/backgrounds/golgari%20Agent',
  '/backgrounds/rakdos-cultist': '/backgrounds/rakdos%20cultist',
  '/races/aarakokra': '/races/aarakocra',
};

export function spellSourceLinks(html: string): string {
  return html.replace(/href="([^"]+)"/g, (original, href: string) => {
    if (/^(paladin|warlock|barbarian)\?subclass=/.test(href)) return 'href="/classes/' + href + '"';
    const path = href.replace(/\/$/, '');
    return Object.hasOwn(paths, path) ? 'href="' + paths[path] + '/"' : original;
  });
}
