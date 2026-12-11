import { modelCard, profile, stats } from '../data/profile.js'
import { DownloadIcon, GithubIcon, LinkedinIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__grid">
          <Reveal>
            <p className="status">
              <span className="status__dot" aria-hidden="true" />
              {profile.status}
            </p>
            <p className="label hero__eyebrow">{profile.role}</p>
            <h1 className="hero__title" id="hero-title">
              I build machine learning that holds up on <em>held-out data.</em>
            </h1>
            <p className="hero__intro">{profile.intro}</p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#work">
                View selected work
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub
              </a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon /> LinkedIn
              </a>
              {profile.cv && (
                <a className="btn" href={profile.cv} download>
                  <DownloadIcon /> CV
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="model-card" aria-label="Model card summary">
              <div className="model-card__head">
                <span className="model-card__title">{profile.name}</span>
                <span className="label">Model card</span>
              </div>
              <dl className="model-card__body">
                {modelCard.map((row) => (
                  <div className="model-card__row" key={row.label}>
                    <dt className="label">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>

        <Reveal className="stats" as="dl" delay={200}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">{s.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
