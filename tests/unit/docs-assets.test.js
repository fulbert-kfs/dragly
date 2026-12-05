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

  it('ships French and English social preview images at 1200x630', () => {
    for (const file of ['og-image.png', 'og-image-en.png']) {
      const image = readFileSync(resolve(docsDir, 'assets/img', file));

      expect(image.subarray(1, 4).toString()).toBe('PNG');
      expect(image.readUInt32BE(16)).toBe(1200);
      expect(image.readUInt32BE(20)).toBe(630);
    }
  });

  it('inlines guide styles and keeps the guides self-contained', () => {
    const guides = readdirSync(resolve(docsDir, 'guides')).filter((file) => file.endsWith('.html'));
    expect(guides.length).toBeGreaterThanOrEqual(5);

    for (const file of guides) {
      const html = readFileSync(resolve(docsDir, 'guides', file), 'utf8');

      expect(html).toContain('<style data-inlined="docs">');
      expect(html).toContain('<script type="module" data-inlined="docs">');
      expect(html).toContain('id="lang-toggle"');
      expect(html).not.toMatch(/<link[^>]+rel="stylesheet"/);
      expect(html).not.toMatch(/<script[^>]+src=/);
      expect(html).toContain('rel="canonical"');
      expect(html).toContain('application/ld+json');
    }
  });

  it('lists every guide in the sitemap and the llms file', () => {
    const sitemap = readFileSync(resolve(docsDir, 'sitemap.xml'), 'utf8');
    const llms = readFileSync(resolve(docsDir, 'llms.txt'), 'utf8');
    const guides = readdirSync(resolve(docsDir, 'guides')).filter((file) => file.endsWith('.html'));

    for (const file of guides) {
      const url = file === 'index.html'
        ? 'https://fulbert-kfs.github.io/dragly/guides/'
        : `https://fulbert-kfs.github.io/dragly/guides/${file}`;

      expect(sitemap).toContain(`<loc>${url}</loc>`);
      expect(llms).toContain(url);
    }
  });
});
