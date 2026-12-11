import { experience, experienceIntro } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function Experience() {
  return (
    <Section id="experience" index="03" label="Experience" title="Where I have worked." lede={experienceIntro}>
      <ol className="timeline">
        {experience.map((job, i) => (
          <Reveal as="li" className="job" key={`${job.company}-${job.period}`} delay={i * 70}>
            <div className="job__head">
              <h3 className="job__role">
                {job.role} <span className="job__company">· {job.company}</span>
              </h3>
              <span className="label">{job.period}</span>
            </div>
            <ul className="job__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
