import { Link } from '@tanstack/react-router'
import { company, offices, phoneLines } from '@/data/company'
import { divisions } from '@/data/services'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo />
          <p>{company.intro}</p>
        </div>

        <div>
          <h2>Address</h2>
          {offices.map((office) => (
            <address key={office.city}>{office.address.join(' ')}</address>
          ))}
        </div>

        <div>
          <h2>Contact info</h2>
          <ul>
            {phoneLines.map((line) => (
              <li key={line.display}>
                <a href={line.href}>{line.display}</a>{' '}
                <span>
                  {line.region}
                  {line.whatsapp && ', WhatsApp'}
                </span>
              </li>
            ))}
            <li>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2>Services</h2>
          <ul>
            {divisions.map(({ to, title }) => (
              <li key={to}>
                <Link to={to}>{title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-base">
        <p>
          © {new Date().getFullYear()} {company.name}
        </p>
        <p>{company.tagline}</p>
      </div>
    </footer>
  )
}
