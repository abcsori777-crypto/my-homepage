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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* 로고 */}
          <a href="/" className="flex items-center gap-2">
            <div
              className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-primary-800' : 'text-white'
              }`}
            >
              <span className="text-accent-500">홍길동</span> 세무사
            </div>
          </a>

          {/* 데스크탑 네비게이션 */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-neutral-700 hover:text-primary-600'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* 데스크탑 우측 */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:031-000-0000"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                scrolled ? 'text-primary-600' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone size={15} />
              031-000-0000
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-accent-500 text-primary-900 text-sm font-semibold hover:bg-accent-600 transition-colors"
            >
              무료 상담 신청
            </a>
          </div>

          {/* 모바일 우측 */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href="tel:031-000-0000"
              className={`p-2 transition-colors ${scrolled ? 'text-primary-600' : 'text-white'}`}
              aria-label="전화 상담"
            >
              <Phone size={20} />
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`p-2 transition-colors ${scrolled ? 'text-primary-800' : 'text-white'}`}
              aria-label="메뉴 열기"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      <div
        className={`lg:hidden fixed inset-0 top-16 z-40 transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'var(--bg-hero)' }}
      >
        <div className="flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center px-6 text-white text-lg font-medium border-b border-white/10 hover:bg-white/10 transition-colors"
              style={{ height: 56 }}
            >
              {link.label}
            </a>
          ))}
          <div className="px-6 py-6 flex gap-3">
            <a
              href="tel:031-000-0000"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-white/30 text-white font-semibold"
            >
              <Phone size={18} />
              전화 상담
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 flex items-center justify-center py-3 rounded-lg bg-accent-500 text-primary-900 font-semibold"
            >
              상담 신청
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
