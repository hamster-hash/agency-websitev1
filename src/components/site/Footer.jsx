import { CONTACT } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <img src="/brand/logo-cream.png" alt="Reach by Raff" width="74" height="22" loading="lazy" />
        <nav aria-label="Footer">
          <a href="#results">Results</a>
          <a href="#pricing">Pricing</a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <span>© {new Date().getFullYear()} Reach by Raff</span>
      </div>
    </footer>
  )
}
