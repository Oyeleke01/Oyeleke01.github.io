import { profile } from '../data/profile.js'
import { MoonIcon, SunIcon } from './Icons.jsx'

export default function Header({ theme, onToggleTheme }) {
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
          <span className="brand__mark" aria-hidden="true">
            PO
          </span>
          <span className="brand__name">{profile.name}</span>
        </a>

        <nav className="nav" aria-label="Primary">
          {profile.nav.map((item) => (
            <a
              key={item.id}
              className={`nav__link${item.secondary ? ' nav__link--secondary' : ''}`}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${next} theme`}
          title={`Switch to ${next} theme`}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}
