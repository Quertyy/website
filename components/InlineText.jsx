// Renders a safe subset of inline Markdown as React nodes (no raw HTML).
// Supports `code`, **bold**, *italic* and [label](https://...) links.

const TOKEN =
  /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)|(_[^_\s][^_]*_)|(\[[^\]]+\]\((?:https?:\/\/|mailto:|\/)[^)\s]+\))/g

function renderLink(token, key) {
  const match = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
  if (!match) return token
  const [, label, href] = match
  const external = /^https?:\/\//.test(href)
  return (
    <a
      key={key}
      href={href}
      className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {parseInline(label, `${key}-`)}
    </a>
  )
}

export function parseInline(text, prefix = '') {
  const nodes = []
  let last = 0
  let i = 0

  for (const match of text.matchAll(TOKEN)) {
    const token = match[0]
    const start = match.index
    if (start > last) nodes.push(text.slice(last, start))
    const key = `${prefix}${i++}`

    if (match[1]) {
      nodes.push(
        <code
          key={key}
          className="rounded border border-line bg-card px-1 py-px font-mono text-[0.82em] text-ink"
        >
          {token.slice(1, -1)}
        </code>
      )
    } else if (match[2]) {
      nodes.push(
        <strong key={key} className="font-semibold">
          {parseInline(token.slice(2, -2), `${key}-`)}
        </strong>
      )
    } else if (match[3] || match[4]) {
      nodes.push(<em key={key}>{parseInline(token.slice(1, -1), `${key}-`)}</em>)
    } else {
      nodes.push(renderLink(token, key))
    }
    last = start + token.length
  }

  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export default function InlineText({ text }) {
  return <>{parseInline(text || '')}</>
}
