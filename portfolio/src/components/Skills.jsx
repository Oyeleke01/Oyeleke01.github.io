import { education, skills } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="Tools I use, and what I have studied." tint>
      <div className="skills">
        {skills.map((group, i) => (
          <Reveal className="skills__group" key={group.group} delay={i * 60}>
            <span className="label">{group.group}</span>
            <ul className="stack">
              {group.items.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="education">
        <span className="label">Education and certifications</span>
        <ul className="education__list">
          {education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
