import Reveal from './Reveal.jsx'

// Shared section wrapper: mono index label, title and optional lede.
export default function Section({ id, index, label, title, lede, tint = false, children }) {
  return (
    <section className={`section${tint ? ' section--tint' : ''}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal className="section__head">
          <p className="label">
            {index} / {label}
          </p>
          <h2 className="section__title" id={`${id}-title`}>
            {title}
          </h2>
          {lede && <p className="section__lede">{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
