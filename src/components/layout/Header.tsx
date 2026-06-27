import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { useScrollPosition } from '../../hooks/useScrollPosition'

const navLinks = [
  { label: '세무사 소개', href: '#about' },
  { label: '서비스', href: '#services' },
  { label: '요금 안내', href: '#pricing' },
  { label: '상담 신청', href: '#contact' },
]

export default function Header() {
  const scrollY = useScrollPosition()
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = scrollY > 80

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500`}
      style={scrolled
        ? { background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }
        : { background: 'transparent' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center font-bold text-xs text-black" style={{ background: 'var(--color-gold-500)' }}>稅</div>
            <div className="text-base font-semibold tracking-wide text-white">
              홍길동 <span style={{ color: 'var(--color-gold-500)' }}>세무사</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold-400" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a href="tel:031-000-0000" className="flex items-center gap-1.5 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
              <Phone size={14} /> 031-000-0000
            </a>
            <a href="#contact" className="px-5 py-2 text-sm font-semibold tracking-wide transition-all duration-200"
              style={{ border: '1px solid var(--color-gold-500)', color: 'var(--color-gold-400)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-gold-500)'; e.currentTarget.style.color = '#000' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-gold-400)' }}
            >
              무료 상담
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <a href="tel:031-000-0000" className="p-2" style={{ color: 'rgba(255,255,255,0.6)' }}><Phone size={20} /></a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`lg:hidden fixed inset-0 top-16 z-40 transition-all duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: '#0A0A0A', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex flex-col">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className="flex items-center px-6 text-base font-medium"
              style={{ height: 56, color: 'rgba(255,255,255,0.6)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              {link.label}
            </a>
          ))}
          <div className="px-6 py-6">
            <a href="#contact" onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center py-3 font-semibold text-black"
              style={{ background: 'var(--color-gold-500)' }}>
              무료 상담 신청
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
