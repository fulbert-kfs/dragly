/* A tiny dependency-free highlighter shared by the demo and the guides.
   Tokens are escaped before they are wrapped, so code can never inject HTML. */

export const escapeHtml = (str) => str
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const RULES = {
  html: [
    [/<!--[\s\S]*?-->/y, 'comment'],
    [/<!DOCTYPE[^>]*>/iy, 'meta'],
    [/<\/?[A-Za-z][\w:-]*/y, 'tag'],
    [/\/?>/y, 'punct'],
    [/[A-Za-z_:][\w.:-]*(?=\s*=)/y, 'attr'],
    [/".*?"|'.*?'/y, 'string'],
    [/=/y, 'punct'],
  ],
  css: [
    [/\/\*[\s\S]*?\*\//y, 'comment'],
    [/".*?"|'.*?'/y, 'string'],
    [/@[\w-]+/y, 'keyword'],
    [/#[0-9a-fA-F]{3,8}\b/y, 'number'],
    [/[a-zA-Z-]+(?=\s*:)/y, 'property'],
    [/-?\d*\.?\d+(?:px|rem|em|%|vw|vh|s|ms|deg|fr)?/y, 'number'],
    [/[a-zA-Z-]+(?=\()/y, 'fn'],
    [/[{}();:,]/y, 'punct'],
  ],
  js: [
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, 'comment'],
    [/`(?:[^`\\]|\\.)*`/y, 'string'],
    [/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y, 'string'],
    [/\b(?:import|from|const|let|var|function|return|if|else|for|of|in|new|true|false|null|undefined|export|default|async|await|class|this)\b/y, 'keyword'],
    [/\b\d+(?:\.\d+)?\b/y, 'number'],
    [/\b[A-Za-z_$][\w$]*(?=\s*\()/y, 'fn'],
    [/[{}()\[\];,.:=+\-*/<>!?&|]/y, 'punct'],
  ],
  bash: [
    [/#[^\n]*/y, 'comment'],
    [/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y, 'string'],
    [/\b(?:npm|npx|pnpm|yarn|git|cd|node|install|run|add|commit|push)\b/y, 'keyword'],
    [/--?[\w-]+/y, 'attr'],
    [/[{}()\[\];,.:=+\-*/<>!?&|]/y, 'punct'],
  ],
};

/* Pick a language when a code block does not declare one. */
export function detectLang(code) {
  const text = code.trim();

  if (!text) return 'text';
  if (/^(?:npm|npx|pnpm|yarn|git)\s/.test(text)) return 'bash';
  if (/^</.test(text) || /<\/[a-z][\w-]*>/i.test(text)) return 'html';
  if (/^(?:@media|@import|@supports|[.#][\w-]+\s*\{|[a-z-]+\s*\{)/.test(text) && /:\s*[^;]+;/.test(text)) {
    return 'css';
  }
  if (/\b(?:import|export|const|let|var|function|document|window|addEventListener)\b/.test(text)) {
    return 'js';
  }

  return 'text';
}

export function highlight(code, lang) {
  const rules = RULES[lang];
  if (!rules) return escapeHtml(code);

  let out = '';
  let i = 0;

  outer: while (i < code.length) {
    for (const [re, cls] of rules) {
      re.lastIndex = i;
      const match = re.exec(code);
      if (match && match.index === i) {
        out += `<span class="tok-${cls}">${escapeHtml(match[0])}</span>`;
        i += match[0].length;
        continue outer;
      }
    }
    out += escapeHtml(code[i]);
    i += 1;
  }

  return out;
}
