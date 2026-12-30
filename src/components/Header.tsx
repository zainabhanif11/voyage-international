import { Link } from '@tanstack/react-router'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { company, phoneLines } from '@/data/company'
import { divisions } from '@/data/services'
import { Logo } from './Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeServices = () => setServicesOpen(false)
  const closeDrawer = () => drawer.current?.close()

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div className="container header-bar">
        <Link
          to="/"
          className="header-logo"
          aria-label={`${company.name} home`}
        >
          <Logo />
        </Link>

        <nav className="main-nav" aria-label="Main">
          <ul>
            <li>
              <Link to="/" activeOptions={{ exact: true }}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about-us">About Us</Link>
            </li>
            <li
              className="has-menu"
              onPointerEnter={(e) =>
                e.pointerType === 'mouse' && setServicesOpen(true)
              }
              onPointerLeave={(e) =>
                e.pointerType === 'mouse' && setServicesOpen(false)
              }
              onKeyDown={(e) => e.key === 'Escape' && closeServices()}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) closeServices()
              }}
            >
              <Link to="/services" onClick={closeServices}>
                Services
              </Link>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                aria-label="Show all services"
                onClick={() => setServicesOpen((open) => !open)}
              >
                <ChevronDown aria-hidden="true" />
              </button>
              <div
                id="services-menu"
                className="services-menu"
                data-open={servicesOpen || undefined}
              >
                <ul>
                  {divisions.map(({ to, title, icon: Icon }) => (
                    <li key={to}>
                      <Link to={to} onClick={closeServices}>
                        <Icon aria-hidden="true" />
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/voyage-united-kingdom">Voyage United Kingdom</Link>
            </li>
          </ul>
        </nav>

        <Link to="/contact" className="button button-accent header-cta">
          Free consultation
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-label="Open menu"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={drawer}
        className="drawer"
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDrawer()
        }}
      >
        <div className="drawer-body">
          <div className="drawer-top">
            <Logo />
            <button type="button" aria-label="Close menu" onClick={closeDrawer}>
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul className="drawer-main">
              <li>
                <Link
                  to="/"
                  activeOptions={{ exact: true }}
                  onClick={closeDrawer}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" onClick={closeDrawer}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={closeDrawer}>
                  Services
                </Link>
                <ul className="drawer-sub">
                  {divisions
                    .filter(({ to }) => to !== '/contact')
                    .map(({ to, title }) => (
                      <li key={to}>
                        <Link to={to} onClick={closeDrawer}>
                          {title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </li>
              <li>
                <Link to="/gallery" onClick={closeDrawer}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={closeDrawer}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/voyage-united-kingdom" onClick={closeDrawer}>
                  Voyage United Kingdom
                </Link>
              </li>
            </ul>
          </nav>
          <a className="button button-accent" href={phoneLines[0].href}>
            WhatsApp {phoneLines[0].display}
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </dialog>
    </header>
  )
}
