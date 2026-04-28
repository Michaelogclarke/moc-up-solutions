import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Services', 'About', 'Work', 'Testimonials', 'Pricing', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dark = !scrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-max px-6 md:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#hero"
            className={`font-bold text-xl tracking-tight transition-colors duration-300 ${dark ? 'text-white' : 'text-deep-slate'}`}
          >
            MóC Up <span className="text-cobalt">Solutions</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`text-sm font-medium hover:text-cobalt transition-colors duration-200 cursor-pointer ${dark ? 'text-white/60' : 'text-deep-slate/70'}`}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-cobalt text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-cobalt/90 transition-colors duration-200 cursor-pointer"
            >
              Get in Touch
            </a>
          </nav>

          <button
            className={`md:hidden p-2 rounded-lg hover:text-cobalt transition-colors duration-200 cursor-pointer ${dark ? 'text-white' : 'text-deep-slate'}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-deep-slate/70 hover:text-cobalt transition-colors duration-200 cursor-pointer"
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-cobalt text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center hover:bg-cobalt/90 transition-colors duration-200 cursor-pointer"
              onClick={() => setOpen(false)}
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
