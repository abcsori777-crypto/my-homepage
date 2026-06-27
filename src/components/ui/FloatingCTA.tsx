import { useScrollPosition } from '../../hooks/useScrollPosition'
import { Phone, MessageCircle } from 'lucide-react'

export default function FloatingCTA() {
  const scrollY = useScrollPosition()
  const visible = scrollY > 500

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="flex" style={{ background: '#0A0A0A', borderTop: '1px solid rgba(201,168,76,0.2)' }}>
        <a href="tel:031-000-0000" className="flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.6)', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <Phone size={18} /> 전화 상담
        </a>
        <a href="https://pf.kakao.com/" target="_blank" rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold text-black"
          style={{ background: 'var(--color-gold-500)' }}>
          <MessageCircle size={18} /> 카카오 상담
        </a>
      </div>
    </div>
  )
}
