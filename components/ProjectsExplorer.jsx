'use client'

import { useState } from 'react'
import ProjectList from './ProjectList'

export default function ProjectsExplorer({ categories, projects, contributions }) {
  const [active, setActive] = useState('all')

  const visibleProjects =
    active === 'all' ? projects : projects.filter((p) => p.category === active)
  const showContributions = active === 'all' || active === 'oss'

  return (
    <>
      <div role="group" aria-label="Filter projects" className="my-[22px] flex flex-wrap items-center gap-1.5">
        {categories.map((cat) => {
          const pressed = active === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(cat.id)}
              className={`rounded-full border px-[9px] py-[7px] text-xs transition-colors sm:px-[13px] sm:text-[13px] ${
                pressed
                  ? 'border-accent bg-accent text-white'
                  : 'border-line text-muted hover:text-accent'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {visibleProjects.length ? <ProjectList key={active} items={visibleProjects} /> : null}

      {showContributions ? (
        <section className={visibleProjects.length ? 'mt-8 sm:mt-10' : ''}>
          <h2 className="font-serif text-[23px] font-normal tracking-[-0.7px] sm:text-[26px]">
            Open-Source Contributions
          </h2>
          <ProjectList items={contributions} />
        </section>
      ) : null}
    </>
  )
}
