import { OSS_CONTRIBUTIONS, PROJECTS, PROJECT_CATEGORIES } from '@/data/profile'
import ProjectsExplorer from '@/components/ProjectsExplorer'

export const metadata = {
  title: 'Projects',
  description: 'Open-source Linux infrastructure and Rust projects, plus upstream contributions.',
}

export default function ProjectsPage() {
  return (
    <>
      <h1 className="mb-4 font-serif text-[32px] font-normal leading-[1.12] tracking-[-1.6px] sm:text-[44px]">
        Projects
      </h1>
      <p className="text-[15px] text-muted">
        Linux infrastructure, Rust tooling, and open-source contributions.
      </p>
      <ProjectsExplorer
        categories={PROJECT_CATEGORIES}
        projects={PROJECTS}
        contributions={OSS_CONTRIBUTIONS}
      />
    </>
  )
}
