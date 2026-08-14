import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const onHome = location.pathname === '/'

  // On the home page, links scroll to sections (#about). On other pages,
  // they need to go back home first, then scroll — so we build the href
  // depending on which page we're currently on.
  const homeLink = (hash) => (onHome ? `#${hash}` : `/#${hash}`)

  const links = [
    { label: 'About', href: homeLink('about') },
    { label: 'What We Do', href: homeLink('what-we-do') },
    { label: 'Startups', href: homeLink('startups') },
    { label: 'Blog', href: homeLink('blog') },
  ]

  return (
    <nav className="sticky top-0 z-[100] bg-bg/75 backdrop-blur-md border-b border-border">
      <div className="max-w-[1200px] mx-auto px-8 h-[76px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/images/logo.jpg" alt="HSL Hub" className="h-9 w-9 object-cover rounded-md" />
          <span className="font-display uppercase text-xl tracking-wide">
            HSL<span className="text-hred">.</span>HUB
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-hgreen shadow-[0_0_12px_2px_theme(colors.hgreen)]" />
        </Link>

        <div className="hidden md:flex gap-9 text-sm uppercase tracking-wide font-medium">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="text-muted hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
          <Link
            to="/communities"
            className={`transition-colors ${
              location.pathname === '/communities' ? 'text-white' : 'text-muted hover:text-white'
            }`}
          >
            Communities
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a href="#" className="border border-border-bright px-4.5 py-2.5 text-xs font-bold uppercase tracking-wide hover:border-white hover:bg-white/5 transition-all">
            Login
          </a>
          <a href="#" className="bg-hred text-bg px-4.5 py-2.5 text-xs font-bold uppercase tracking-wide hover:bg-[#ff5940] hover:-translate-y-0.5 transition-all">
            Sign Up
          </a>
        </div>
      </div>
    </nav>
  )
}
