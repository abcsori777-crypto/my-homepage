import { useState } from 'react'
import { CheckCircle, TrendingUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { industries } from '../../data/industries'

export default function IndustrySection() {
  const [activeTab, setActiveTab] = useState(0)
  const { ref, isVisible } = useIntersectionObserver()
  const active = industries[activeTab]

  return (
    <section id="industry" ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0D0D0D', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>Industry</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">업종별 맞춤 세무</h2>
          <p style={{ color: 'rgba(255,255,255,0.35)' }}>내 업종을 이해하는 세무사가 달라도 정말 다릅니다.</p>
        </motion.div>

        <div className="flex gap-0 overflow-x-auto pb-2 mb-10" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {industries.map((ind, i) => (
            <button key={ind.id} onClick={() => setActiveTab(i)}
              className="flex-shrink-0 px-5 py-3 text-sm font-medium transition-all duration-200 relative"
              style={{ color: activeTab === i ? 'var(--color-gold-400)' : 'rgba(255,255,255,0.35)', background: 'transparent', borderBottom: activeTab === i ? '1px solid var(--color-gold-500)' : '1px solid transparent', marginBottom: -1 }}>
              {ind.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }} className="grid lg:grid-cols-2 gap-6">
            <div className="p-8" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 className="text-lg font-semibold text-white mb-6">{active.label} 주요 세무 이슈</h3>
              <ul className="space-y-4">
                {active.issues.map(issue => (
                  <li key={issue} className="flex items-start gap-3">
                    <CheckCircle size={15} className="mt-0.5 shrink-0" style={{ color: 'var(--color-gold-500)' }} />
                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <div className="p-8 flex-1" style={{ background: 'var(--color-gold-500)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp size={18} className="text-black/60" />
                  <span className="text-xs font-semibold text-black/60 uppercase tracking-wider">평균 절세액</span>
                </div>
                <div className="text-4xl font-bold text-black mb-1">{active.savings}</div>
                <div className="text-xs text-black/50">연간 기준 / 실제 고객 데이터 기반</div>
              </div>
              <div className="p-7" style={{ background: '#0A0A0A', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-xs font-semibold tracking-wider mb-4" style={{ color: 'var(--color-gold-500)' }}>SUCCESS CASE</div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>{active.caseNote}</p>
                <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 text-black transition-opacity hover:opacity-90" style={{ background: 'var(--color-gold-500)' }}>
                  상담 신청하기
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
