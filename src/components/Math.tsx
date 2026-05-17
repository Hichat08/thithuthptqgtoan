import React from "react";
import katex from "katex";

function escapeHtml(str: string) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderWithKatex(input: string) {
  // Split by $$...$$ then $...$ to support display and inline math
  const parts: Array<{ html: string; key: string }> = [];
  const regex = /(\$\$([\s\S]+?)\$\$)|(\$([^$]+?)\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    const idx = match.index;
    if (idx > lastIndex) {
      parts.push({
        html: escapeHtml(input.slice(lastIndex, idx)),
        key: `t-${lastIndex}`,
      });
    }

    const latex = match[2] ?? match[4];
    const display = !!match[2];
    try {
      const rendered = katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
      });
      parts.push({ html: rendered, key: `m-${idx}` });
    } catch (e) {
      parts.push({ html: escapeHtml(match[0]), key: `err-${idx}` });
    }

    lastIndex = idx + match[0].length;
  }

  if (lastIndex < input.length) {
    parts.push({
      html: escapeHtml(input.slice(lastIndex)),
      key: `t-${lastIndex}`,
    });
  }

  return parts.map((p) => ({ __html: p.html, key: p.key }));
}

export default function MathRenderer({ value }: { value: string }) {
  const segments = renderWithKatex(value || "");
  return (
    <span>
      {segments.map((seg: any) => (
        <span key={seg.key} dangerouslySetInnerHTML={seg} />
      ))}
    </span>
  );
}
