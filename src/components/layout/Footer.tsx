import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-neutral-900)' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* 로고 & 소개 */}
          <div>
            <div className="text-xl font-bold mb-3">
              <span className="text-accent-400">김도현</span> 변호사
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
              前 검사 출신 12년 경력 변호사가 직접 담당합니다. 이혼·형사·상속·민사·기업법무까지, 억울함을 법으로 해결합니다.
            </p>
          </div>

          {/* 서비스 링크 */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide" style={{ color: 'rgba(255,255,255,0.7)' }}>
              주요 서비스
            </h4>
            <ul className="space-y-2">
              {['이혼 · 가사소송', '형사 사건', '상속 · 유언', '민사 소송', '기업 법무', '부동산 · 임대차'].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-sm transition-colors hover:text-accent-400"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide" style={{ color: 'rgba(255,255,255,0.7)' }}>
              연락처
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                <MapPin size={16} className="mt-0.5 shrink-0" />
                서울 강남구 테헤란로 123<br />도현빌딩 7층 (강남역 2번 출구)
              </li>
              <li>
                <a href="tel:02-555-0000" className="flex items-center gap-2 text-sm hover:text-accent-400 transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <Phone size={16} />
                  02-555-0000
                </a>
              </li>
              <li>
                <a href="mailto:law@dohyunlaw.com" className="flex items-center gap-2 text-sm hover:text-accent-400 transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <Mail size={16} />
                  law@dohyunlaw.com
                </a>
              </li>
            </ul>
          </div>

          {/* 업무 시간 */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide" style={{ color: 'rgba(255,255,255,0.7)' }}>
              업무 시간
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
              <li className="flex items-center gap-2">
                <Clock size={16} />
                평일 09:00 — 18:00
              </li>
              <li className="pl-6">점심 12:00 — 13:00</li>
              <li className="pl-6">토·일·공휴일 휴무</li>
              <li className="mt-3 pl-0">
                <span className="text-accent-400 font-medium">카카오톡 상담</span><br />
                <span className="pl-0">24시간 메시지 접수</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 하단 바 */}
      <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>법무법인 도현</span>
              <span>사업자등록번호: 123-45-67890</span>
              <span>변호사 등록번호: 제 38521호</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="/privacy" className="hover:text-accent-400 transition-colors">개인정보처리방침</a>
              <span>© 2025 법무법인 도현. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
