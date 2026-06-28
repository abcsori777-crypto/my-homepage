import { useScrollPosition } from '../../hooks/useScrollPosition'
import { Phone, MessageCircle } from 'lucide-react'

export default function FloatingCTA() {
  const scrollY = useScrollPosition()
  const visible = scrollY > 500

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex" style={{ background: 'var(--bg-hero)' }}>
        <a
          href="tel:02-555-0000"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-white font-semibold text-base border-r border-white/20"
        >
          <Phone size={20} />
          전화 상담
        </a>
        <a
          href="https://open.kakao.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold text-base"
          style={{ color: '#111827', background: '#FEE500' }}
        >
          <MessageCircle size={20} />
          카카오 상담
        </a>
      </div>
    </div>
  )
}
