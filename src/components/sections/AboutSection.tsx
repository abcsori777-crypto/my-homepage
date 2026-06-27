import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const careers = [
  '前 국세청 성남 세무서 근무 (7년)',
  '세무사 개업 15년차 (2010~)',
  '누적 관리 고객사 1,200개 이상',
  '한국세무사회 우수 세무사 표창 (2022)',
]
const specialties = ['법인세', '세무 조사', '스타트업 세무', '절세 컨설팅', '가업 승계']

export default function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section id="about" ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0D0D0D', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 좌: 이미지 */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }} className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-80 lg:w-80 lg:h-96 flex items-center justify-center" style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.15)' }}>
                <div className="text-center">
                  <div className="text-6xl mb-4 opacity-30">👨‍💼</div>
                  <div className="text-xs tracking-widest" style={{ color: 'var(--color-gold-700)' }}>[사진 교체 필요]</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 px-5 py-3" style={{ background: 'var(--color-gold-500)' }}>
                <div className="text-xs text-black/60 mb-0.5">세무사 등록번호</div>
                <div className="text-sm font-bold text-black">제 00000호</div>
              </div>
            </div>
          </motion.div>

          {/* 우: 텍스트 */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>About</span>
            </div>

            <h3 className="text-3xl font-bold text-white mb-2">홍길동 세무사</h3>
            <div className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.3)' }}>세무사 제 00000호</div>

            <div className="flex flex-wrap gap-2 mb-8">
              {specialties.map(s => (
                <span key={s} className="px-3 py-1 text-xs font-medium" style={{ border: '1px solid rgba(201,168,76,0.25)', color: 'var(--color-gold-500)' }}>{s}</span>
              ))}
            </div>

            <ul className="space-y-3 mb-8">
              {careers.map((c, i) => (
                <li key={i} className="flex items-center gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <div className="w-1 h-1 rounded-full shrink-0" style={{ background: 'var(--color-gold-500)' }} />
                  {c}
                </li>
              ))}
            </ul>

            <blockquote className="p-6 italic text-sm leading-relaxed" style={{ borderLeft: '2px solid var(--color-gold-500)', background: 'rgba(201,168,76,0.04)', color: 'rgba(255,255,255,0.5)' }}>
              "세금은 피할 수 없지만, 줄일 수는 있습니다. 고객분들의 소중한 자산을 지키는 일에 15년을 바쳐왔습니다."
              <footer className="mt-3 text-xs not-italic" style={{ color: 'var(--color-gold-500)' }}>— 홍길동 세무사</footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
