import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 flex items-center justify-center text-xs font-bold text-black" style={{ background: 'var(--color-gold-500)' }}>稅</div>
              <div className="text-sm font-semibold text-white">홍길동 <span style={{ color: 'var(--color-gold-500)' }}>세무사</span></div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.3)' }}>
              15년 경력의 전문 세무사가 직접 담당합니다. 자산을 지키는 세무 전략을 제공합니다.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>Services</h4>
            <ul className="space-y-2">
              {['기장 대리','세무 신고','절세 컨설팅','세무 조사 대리','급여 / 4대보험','창업 / 법인 설립'].map(item => (
                <li key={item}><a href="#services" className="text-xs transition-colors" style={{ color: 'rgba(255,255,255,0.3)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-gold-400)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}>{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>Contact</h4>
            <ul className="space-y-3">
              {[
                { icon: MapPin, text: '경기도 성남시 분당구 판교로 000' },
                { icon: Phone, text: '031-000-0000', href: 'tel:031-000-0000' },
                { icon: Mail, text: 'tax@example.com', href: 'mailto:tax@example.com' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <item.icon size={13} className="mt-0.5 shrink-0" style={{ color: 'var(--color-gold-700)' }} />
                  {item.href
                    ? <a href={item.href} className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.text}</a>
                    : <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.text}</span>}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>Hours</h4>
            <div className="flex items-start gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
              <Clock size={13} className="mt-0.5 shrink-0" style={{ color: 'var(--color-gold-700)' }} />
              <div>평일 09:00 — 18:00<br />토·일·공휴일 휴무<br /><span style={{ color: 'var(--color-gold-500)' }}>카카오: 24시간 접수</span></div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <span>홍길동 세무사 사무소</span>
            <span>사업자등록번호: 000-00-00000</span>
            <span>세무사 등록번호: 제 00000호</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-gold-400 transition-colors">개인정보처리방침</a>
            <span>© 2025 홍길동 세무사 사무소</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
