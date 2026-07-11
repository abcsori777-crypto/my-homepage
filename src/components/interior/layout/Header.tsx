import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollPosition } from '../../../hooks/useScrollPosition'
import { navLinks } from '../data/interiorData'

export default function Header() {
  const scrollY = useScrollPosition()
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = scrollY > 60

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-[0_2px_16px_rgba(0,0,0,0.08)]' : 'bg-transparent'
      }`}
      style={{ animation: 'interiorHeaderIn 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s both' }}
    >
      <div className="max-w-[1280px] mx-auto h-[76px] flex items-center justify-between px-6 lg:px-10">
        {/* 로고 */}
        <a href="#" className="flex items-center gap-2.5">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className={`transition-colors duration-300 ${scrolled ? 'text-[#1A2E4A]' : 'text-white'}`}
          >
            <rect x="4" y="9" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
            <rect x="9" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
            <rect x="10" y="14" width="4" height="7" fill="currentColor" />
          </svg>
          <span
            className={`text-base font-bold transition-colors duration-300 ${
              scrolled ? 'text-[#1A1A2E]' : 'text-white'
            }`}
          >
            스페이스웍스 인테리어
          </span>
        </a>

        {/* 데스크탑 네비게이션 */}
        <nav className="hidden lg:flex items-center gap-9">
          <a
            href="#"
            className={`text-sm font-bold transition-colors duration-300 ${
              scrolled ? 'text-[#1A1A2E]' : 'text-white'
            }`}
          >
            홈
          </a>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative inline-block pb-1 text-sm font-medium transition-colors duration-300 ${
                scrolled ? 'text-[#4A4A6A]' : 'text-white/[0.88]'
              }`}
            >
              {link.label}
              <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-[#C9A84C] transition-all duration-[250ms] ease-out group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* 데스크탑 CTA */}
        <button
          className={`hidden lg:inline-flex items-center justify-center rounded-full px-[22px] py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:scale-[1.04] ${
            scrolled
              ? 'bg-[#1A2E4A] border border-[#1A2E4A]'
              : 'bg-white/[0.12] border border-white/60'
          }`}
        >
          상담 신청
        </button>

        {/* 모바일 햄버거 */}
        <button
          className={`flex lg:hidden items-center justify-center w-9 h-9 transition-colors ${
            scrolled ? 'text-[#1A1A2E]' : 'text-white'
          }`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="메뉴 열기"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* 모바일 오버레이 */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-[350ms] lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* 모바일 드로어 */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[61] w-[260px] bg-[#1A2E4A] px-7 pt-24 pb-7 flex flex-col gap-[22px] transition-transform duration-[350ms] lg:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <a href="#" className="text-[15px] font-bold text-white" onClick={() => setMenuOpen(false)}>
          홈
        </a>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[15px] font-medium text-white/[0.85]"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}
