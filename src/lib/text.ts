// Render mixed Arabic/Latin text as safe HTML.
// Latin runs (English tech terms) are wrapped in <span class="lt" dir="ltr">
// so they keep left-to-right order inside the RTL page.
//
// IMPORTANT: split on the RAW text first, then escape each piece.
// Escaping before splitting can break entities (an apostrophe becomes
// &#x27; and a naive Latin regex would match the "x27" inside it).

const LATIN = /-?[A-Za-z0-9][A-Za-z0-9+#.'_/-]*(?: -?[A-Za-z0-9][A-Za-z0-9+#.'_/-]*)*/g;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

export function rt(text: string): string {
  const parts: string[] = [];
  let last = 0;
  for (const m of text.matchAll(LATIN)) {
    const i = m.index!;
    parts.push(escapeHtml(text.slice(last, i)));
    const g = m[0];
    const esc = escapeHtml(g);
    parts.push(
      '<span class="lt" dir="ltr">' + (g.startsWith('-') ? '\u200e' + esc : esc) + '</span>',
    );
    last = i + g.length;
  }
  parts.push(escapeHtml(text.slice(last)));
  return parts.join('');
}
