import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React and Vite.</span>
      </div>
    </footer>
  )
}
