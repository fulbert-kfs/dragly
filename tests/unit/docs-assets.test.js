import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

const docsDir = resolve(process.cwd(), 'docs');

describe('published docs assets', () => {
  it('keeps relative imports inside the docs folder', () => {
    const files = readdirSync(docsDir, { recursive: true }).filter((file) => file.endsWith('.js'));

    for (const file of files) {
      const source = readFileSync(resolve(docsDir, file), 'utf8');
      const specifiers = [
        ...source.matchAll(/\bfrom\s+['"](\.[^'"]+)['"]/g),
        ...source.matchAll(/\bimport\s+['"](\.[^'"]+)['"]/g),
      ].map((match) => match[1]);

      for (const specifier of specifiers) {
        const target = resolve(docsDir, dirname(file), specifier);
        expect(target.startsWith(docsDir + sep), `${file} imports outside docs: ${specifier}`).toBe(true);
        expect(existsSync(target), `${file} imports a missing file: ${specifier}`).toBe(true);
      }
    }
  });

  it('ships the bundled library used by the docs', async () => {
    const library = await import('../../docs/assets/js/vendor/dragly.esm.js');

    expect(typeof library.dragify).toBe('function');
    expect(typeof library.dropify).toBe('function');
    expect(typeof library.sortify).toBe('function');
  });

  it('inlines page styles and scripts to avoid a critical request chain', () => {
    for (const file of ['index.html', 'demo.html']) {
      const html = readFileSync(resolve(docsDir, file), 'utf8');

      expect(html).toContain('<style data-inlined="docs">');
      expect(html).toContain('<script type="module" data-inlined="docs">');
      expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
      expect(html).not.toMatch(/<script[^>]+src="\.\/assets\/js\//);
    }
  });
});
