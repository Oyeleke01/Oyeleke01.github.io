import { profile } from '../data/profile.js'
import { ArrowUpRightIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function ProjectCard({ project, index }) {
  const repo = project.links.repo || profile.github
  const number = String(index + 1).padStart(2, '0')

  return (
    <Reveal as="article" className="case" aria-labelledby={`${project.id}-title`}>
      <div className="case__main">
        <span className="label case__index">Project {number}</span>
        <h3 className="case__title" id={`${project.id}-title`}>
          {project.title}
        </h3>
        <p className="case__tagline">{project.tagline}</p>

        <div className="case__block">
          <span className="label">Problem</span>
          <p className="case__text">{project.problem}</p>
        </div>

        <div className="case__block">
          <span className="label">Approach</span>
          <ul className="case__list">
            {project.approach.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        {project.outcome && <p className="case__outcome">{project.outcome}</p>}
      </div>

      <div className="case__side">
        <dl className="metrics" aria-label="Key results">
          {project.metrics.map((m) => (
            <div className="metric" key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="stack" aria-label="Tech stack">
          {project.stack.map((tool) => (
            <li className="chip" key={tool}>
              {tool}
            </li>
          ))}
        </ul>

        <div className="case__links">
          <a className="link" href={repo} target="_blank" rel="noreferrer">
            Code on GitHub <ArrowUpRightIcon />
          </a>
          {project.links.demo && (
            <a className="link" href={project.links.demo} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRightIcon />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
