import { NAV, BOOKING_URL } from '@/lib/content'

export default function Nav() {
  return (
    <header className="nav" data-nav>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-logo" aria-label="Reach by Raff, back to top">
          <img src="/brand/logo-maroon.png" alt="Reach by Raff" width="100" height="30" />
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {NAV.map((item) => (
              <li key={item.href}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primary" data-magnetic href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book a call <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  )
}
