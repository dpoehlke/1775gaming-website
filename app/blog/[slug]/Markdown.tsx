import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Small Markdown renderer for Super Agent blog posts, styled like the
 * hand-written posts on The Briefing. Handles what the Blog Agent writes:
 * ## / ### headings, paragraphs, - and 1. lists, > quotes, --- rules,
 * **bold**, *italic*, `code` and [links](url). Everything becomes React
 * elements (no raw HTML), so post text can never inject markup.
 */

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|_([^_\s][^_]*)_|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[2] !== undefined) {
      out.push(<strong key={key} className="text-white font-semibold">{inline(m[2], key)}</strong>);
    } else if (m[3] !== undefined || m[4] !== undefined) {
      out.push(<em key={key}>{inline(m[3] ?? m[4], key)}</em>);
    } else if (m[5] !== undefined) {
      out.push(<code key={key} className="font-mono text-gold/90 text-[0.95em]">{m[5]}</code>);
    } else {
      const label = m[6];
      const href = m[7];
      if (/^\/(?!\/)/.test(href)) {
        out.push(<Link key={key} href={href} className="text-gold underline underline-offset-4 hover:text-scarlet">{label}</Link>);
      } else if (/^https?:\/\//i.test(href)) {
        out.push(<a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4 hover:text-scarlet">{label}</a>);
      } else {
        out.push(label); // unknown scheme: show the text only
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const P = "font-body text-silver/75 text-base leading-relaxed";

export default function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i++; continue; }
    const key = `b${k++}`;

    if (/^#{1,2}\s+/.test(t)) {
      blocks.push(<h2 key={key} className="font-heading text-3xl text-white tracking-wide pt-4">{inline(t.replace(/^#{1,2}\s+/, "").toUpperCase(), key)}</h2>);
      i++;
    } else if (/^#{3,6}\s+/.test(t)) {
      blocks.push(<h3 key={key} className="font-heading text-2xl text-gold tracking-wide">{inline(t.replace(/^#{3,6}\s+/, ""), key)}</h3>);
      i++;
    } else if (/^(-{3,}|\*{3,})$/.test(t)) {
      blocks.push(<div key={key} className="border-t border-white/8" />);
      i++;
    } else if (/^[-*]\s+/.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^[-*]\s+/, ""));
      blocks.push(
        <ul key={key} className="space-y-4">
          {items.map((it, j) => (
            <li key={j} className="flex items-start gap-3">
              <span className="text-gold font-bold flex-shrink-0 mt-0.5">✓</span>
              <span className={P}>{inline(it, `${key}-${j}`)}</span>
            </li>
          ))}
        </ul>
      );
    } else if (/^\d+[.)]\s+/.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^\d+[.)]\s+/, ""));
      blocks.push(
        <ol key={key} className="space-y-4">
          {items.map((it, j) => (
            <li key={j} className="flex items-start gap-3">
              <span className="font-heading text-gold text-xl leading-none flex-shrink-0 w-6">{j + 1}</span>
              <span className={P}>{inline(it, `${key}-${j}`)}</span>
            </li>
          ))}
        </ol>
      );
    } else if (t.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) quote.push(lines[i++].trim().replace(/^>\s?/, ""));
      blocks.push(
        <blockquote key={key} className="border-l-2 border-scarlet pl-5 font-heading text-2xl text-white tracking-wide">
          {inline(quote.join(" "), key)}
        </blockquote>
      );
    } else {
      const para: string[] = [];
      while (i < lines.length) {
        const n = lines[i].trim();
        if (!n || /^(#{1,6}\s|[-*]\s|\d+[.)]\s|>|-{3,}$|\*{3,}$)/.test(n)) break;
        para.push(n);
        i++;
      }
      blocks.push(<p key={key} className={P}>{inline(para.join(" "), key)}</p>);
    }
  }

  return <div className="space-y-6">{blocks}</div>;
}
