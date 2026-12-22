/*
  Two small additions to Markdown, so a post never needs HTML.

  ```spec Maintenance Ledger // 042        a vellum call-out in mono type
  FAULT: Slow weep at the return line      "KEY: value" lines line up in two columns
  Snug, don't crush the neck.              anything else is a plain line
  ```

  ```flow one word, start to finish        a numbered sequence, with an optional caption
  Tap the orb: iPad Safari
  ```

  ![alt text](./images/photo.jpg "caption")   an image with a caption becomes a figure
*/
/** Curly quotes, to match what Astro does for ordinary paragraphs. */
export const smarten = (s) => s.replace(/(^|[\s([{—])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s([{—])'/g, '$1‘').replace(/'/g, '’');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** `code` and [links](url) are the only inline formatting inside these blocks. */
const inline = (s) =>
  s
    .split(/(`[^`]+`)/) // leave quotes inside `code` alone
    .map((t) => (/^`.+`$/.test(t) ? `<code>${esc(t.slice(1, -1))}</code>` : esc(smarten(t))))
    .join('')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

const lines = (value) => value.split('\n').map((l) => l.trim()).filter(Boolean);

function spec(title, value) {
  const rows = lines(value).map((line) => {
    const m = line.match(/^([A-Z0-9][A-Z0-9 &/$~.-]*):\s+(.+)$/);
    return m
      ? `<div class="spec-row"><span class="spec-key">${esc(m[1])}</span><span>${inline(m[2])}</span></div>`
      : `<div class="spec-line">${inline(line)}</div>`;
  });
  return `<div class="spec-callout">${title ? `<span class="spec-callout-title">${esc(title)}</span>` : ''}${rows.join('')}</div>`;
}

function flow(caption, value) {
  const steps = lines(value).map((line) => {
    const i = line.indexOf(': ');
    const [name, detail] = i < 0 ? [line, ''] : [line.slice(0, i), line.slice(i + 2)];
    return `<li><span class="flow-name">${inline(name)}</span>${detail ? `<span class="flow-detail">${inline(detail)}</span>` : ''}</li>`;
  });
  return `<figure class="flow"><ol>${steps.join('')}</ol>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
}

export function remarkLedger() {
  const render = { spec, flow };
  return (tree) => {
    tree.children = tree.children.map((node) =>
      node.type === 'code' && Object.hasOwn(render, node.lang ?? '')
        ? { type: 'html', value: render[node.lang](node.meta ?? '', node.value) }
        : node,
    );
  };
}

export function rehypeFigures() {
  return (tree) => {
    tree.children = tree.children.map((node) => {
      const img = node.tagName === 'p' && node.children.length === 1 && node.children[0];
      if (!img || img.tagName !== 'img') return node;
      const { title, ...properties } = img.properties;
      const caption = title && { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: title }] };
      return {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['article-figure'] },
        children: [{ ...img, properties }, ...(caption ? [caption] : [])],
      };
    });
  };
}
