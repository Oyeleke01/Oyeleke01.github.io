import { principles } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function Approach() {
  return (
    <Section
      id="approach"
      index="02"
      label="Approach"
      title="How I work on a model."
      lede="Four habits that show up in every project above."
      tint
    >
      <ul className="principles">
        {principles.map((p, i) => (
          <Reveal as="li" className="principle" key={p.title} delay={i * 70}>
            <span className="label principle__num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="principle__title">{p.title}</h3>
            <p className="principle__body">{p.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
