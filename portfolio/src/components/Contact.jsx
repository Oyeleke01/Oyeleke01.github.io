import { profile } from '../data/profile.js'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact">
          <p className="label">05 / Contact</p>
          <h2 className="contact__title" id="contact-title">
            Have a data or ML problem? Let’s talk.
          </h2>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact__links">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <MailIcon /> Email me
            </a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub
            </a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon /> LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
