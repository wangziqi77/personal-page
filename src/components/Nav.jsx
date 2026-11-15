import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../hooks/useLang.jsx'
import { scrollToSection } from '../utils/scroll'

const SECTIONS = ['about', 'experience', 'education', 'projects', 'explore']

export default function Nav() {
  const { t, lang, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      if (!isHome) return
      // Track active section
      for (const id of [...SECTIONS].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMenuOpen(false))
    return () => window.cancelAnimationFrame(frame)
  }, [location.key])

  function scrollTo(id) {
    setMenuOpen(false)
    if (isHome) {
      if (menuOpen) {
        // Let the expanded mobile menu leave the document flow before
        // measuring the section position, otherwise the target overshoots.
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => scrollToSection(id))
        })
      } else {
        scrollToSection(id)
      }
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }

  const navItems = [
    { id: 'experience', label: t.nav.experience },
    { id: 'projects',   label: t.nav.projects },
    { id: 'explore',    label: t.nav.explore },
  ]

  const btnClass = (id) =>
    `text-[11px] font-mono uppercase tracking-[0.16em] transition-colors duration-200 px-1 py-0.5
     relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-navy-600
     after:transition-all after:duration-300
     ${isHome && activeSection === id
       ? 'text-navy-700 after:w-full'
       : 'text-navy-400 hover:text-navy-700 after:w-0 hover:after:w-full'}`

  return (
    <header className={`site-nav sticky top-0 z-50 transition-all duration-300
      ${scrolled ? 'shadow-[0_10px_40px_rgba(0,0,0,0.2)]' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo('about')}
          className="group flex items-center gap-3 text-navy-700 font-semibold tracking-tight hover:text-white transition-colors"
        >
          <span className="brand-pixels" aria-hidden="true">
            <span /><span /><span /><span />
          </span>
          <span className="text-sm tracking-[0.18em]">KIRA<span className="text-[#2c78ff]">.</span></span>
          <span className="hidden sm:block text-[9px] font-mono tracking-[0.16em] text-navy-400/60 border-l border-cream-300 pl-3">
            AI PRODUCT
          </span>
        </button>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(({ id, label }) => (
            <button key={id} onClick={() => scrollTo(id)} className={btnClass(id)}>
              {label}
            </button>
          ))}
          <button
            onClick={toggle}
            className="ml-1 px-3 py-1 rounded border border-navy-400/30 text-[10px] font-mono tracking-widest
                       text-navy-500 hover:bg-[#1f6bff] hover:text-white hover:border-[#1f6bff]
                       transition-all duration-200"
          >
            {lang === 'zh' ? 'EN' : '中'}
          </button>
        </nav>

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggle}
            className="px-3 py-1 rounded border border-navy-400/30 text-[10px] font-mono tracking-widest
                       text-navy-500 hover:bg-[#1f6bff] hover:text-white transition-all duration-200"
          >
            {lang === 'zh' ? 'EN' : '中'}
          </button>
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="text-navy-600 p-1"
            aria-label={menuOpen
              ? (lang === 'zh' ? '关闭导航菜单' : 'Close navigation menu')
              : (lang === 'zh' ? '打开导航菜单' : 'Open navigation menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-200 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-200 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="md:hidden bg-cream-100/95 backdrop-blur-xl border-t border-cream-300 px-6 py-5 flex flex-col gap-5">
          {navItems.map(({ id, label }) => (
            <button key={id} onClick={() => scrollTo(id)} className="text-left text-navy-600 font-medium hover:text-navy-800 transition-colors">
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
