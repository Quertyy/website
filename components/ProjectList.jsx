'use client'

import { useState } from 'react'

export default function ProjectList({ items, defaultOpenId = null }) {
  const [openId, setOpenId] = useState(defaultOpenId)

  if (!items.length) {
    return <p className="mt-3.5 text-sm text-muted">Nothing here yet.</p>
  }

  return (
    <ul className="mt-3.5 grid gap-2.5">
      {items.map((item) => {
        const id = item.id || item.repo
        const open = openId === id
        const panelId = `project-panel-${id.replace(/[^a-z0-9-]/gi, '-')}`
        const tags = item.tags || (item.role ? [item.role] : [])
        const summary = item.summary || item.description
        const hasExpandable = Boolean(item.details || item.url)

        return (
          <li key={id} className="rounded-[9px] border border-line bg-card px-[17px]">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenId(open ? null : id)}
              className="group flex w-full items-start justify-between gap-3 py-[15px] text-left"
            >
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <code className="font-mono text-sm font-bold text-ink group-hover:text-accent">
                    {item.name || item.repo}
                  </code>
                  {item.private ? (
                    <span className="rounded border border-line bg-paper px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-muted">
                      private
                    </span>
                  ) : null}
                  {item.stars ? (
                    <span className="font-mono text-xs text-muted">{item.stars}★</span>
                  ) : null}
                </span>
                {summary ? (
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                    {summary}
                  </span>
                ) : null}
                <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted/85">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
              </span>
              {hasExpandable ? (
                <span
                  aria-hidden="true"
                  className="mt-0.5 w-4 shrink-0 text-center text-xl leading-none text-accent"
                >
                  {open ? '−' : '+'}
                </span>
              ) : null}
            </button>
            {open && hasExpandable ? (
              <div id={panelId} className="border-t border-line pb-[15px] pt-[13px]">
                {item.details ? (
                  <p className="text-sm leading-relaxed text-muted">{item.details}</p>
                ) : null}
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${item.details ? 'mt-2.5 ' : ''}inline-block text-[13px] font-medium text-accent underline-offset-4 hover:underline`}
                  >
                    View on GitHub ↗
                  </a>
                ) : null}
              </div>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
