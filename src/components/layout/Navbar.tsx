import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { navItems, site } from '../../data/site'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || !isHome || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-carbon/95 shadow-lg shadow-black/10 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="group flex items-baseline gap-2" aria-label={`${site.name} - inicio`}>
            <span className="font-display text-3xl font-bold tracking-wide text-crema">
              Munay
            </span>
            <span className="font-display text-3xl font-semibold italic text-ocre-light">
              Sazón
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors hover:text-ocre-light ${
                    isActive ? 'text-ocre-light' : 'text-crema/90'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={`tel:${site.phoneClean}`}
              className="hidden items-center gap-2 text-sm text-crema/80 transition-colors hover:text-ocre-light lg:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
            <Button to="/contacto" variant="secondary" size="md">
              Reservar mesa
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-crema hover:bg-white/10 md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-crema/10 bg-carbon/98 transition-all duration-300 md:hidden ${
          open ? 'max-h-[28rem]' : 'max-h-0 border-transparent'
        }`}
      >
        <Container className="py-5">
          <nav className="flex flex-col gap-1" aria-label="Principal móvil">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-white/5 ${
                    isActive ? 'text-ocre-light' : 'text-crema/90'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3 border-t border-crema/10 pt-5">
            <a href={`tel:${site.phoneClean}`} className="inline-flex items-center gap-2 px-3 text-sm text-crema/80">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
            <Button to="/contacto" variant="secondary" size="md" className="w-full">
              Reservar mesa
            </Button>
          </div>
        </Container>
      </div>
    </header>
  )
}
