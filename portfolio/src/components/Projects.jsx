import { useMemo, useState } from 'react'
import { projectFilters, projects } from '../data/profile.js'
import ProjectCard from './ProjectCard.jsx'
import Section from './Section.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title="Projects, with the numbers that matter."
      lede="Each one states the problem, the method and a held-out result. Where a model is weak, I say so."
    >
      <div className="filters" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="filter"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <div className="cases">
        {visible.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </Section>
  )
}
