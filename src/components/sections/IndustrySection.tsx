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
    <section
      id="industry"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28"
      style={{ background: 'var(--bg-section)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-widest mb-4"
            style={{ background: 'var(--color-primary-100)', color: 'var(--color-primary-600)' }}>
            INDUSTRY
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
            업종별 맞춤 세무 서비스
          </h2>
          <p className="text-lg text-neutral-500">
            내 업종을 이해하는 세무사가 달라도 정말 다릅니다.
          </p>
        </motion.div>

        {/* 탭 목록 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-10 scrollbar-hide">
          {industries.map((ind, i) => (
            <button
              key={ind.id}
              onClick={() => setActiveTab(i)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === i
                  ? 'text-white shadow-md'
                  : 'bg-white text-neutral-600 hover:bg-primary-50'
              }`}
              style={activeTab === i ? { background: 'var(--color-primary-600)' } : {}}
            >
              {ind.label}
            </button>
          ))}
        </div>

        {/* 탭 콘텐츠 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="grid lg:grid-cols-2 gap-8"
          >
            {/* 좌: 세무 이슈 */}
            <div className="bg-white rounded-2xl p-8" style={{ boxShadow: 'var(--shadow-md)' }}>
              <h3 className="text-xl font-bold text-neutral-800 mb-6">
                {active.label} 주요 세무 이슈
              </h3>
              <ul className="space-y-4">
                {active.issues.map((issue) => (
                  <li key={issue} className="flex items-start gap-3">
                    <CheckCircle size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--color-primary-500)' }} />
                    <span className="text-neutral-700 text-sm leading-relaxed">{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 우: 절세 실적 */}
            <div className="flex flex-col gap-5">
              {/* 평균 절세 카드 */}
              <div
                className="rounded-2xl p-8 text-white"
                style={{ background: 'var(--color-primary-800)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp size={20} style={{ color: 'var(--color-accent-400)' }} />
                  <span className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {active.label} 평균 절세액
                  </span>
                </div>
                <div className="text-4xl font-bold mb-2">{active.savings}</div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  연간 기준 / 실제 고객 데이터 기반
                </div>
              </div>

              {/* 성공 사례 */}
              <div className="bg-white rounded-2xl p-7 flex-1" style={{ boxShadow: 'var(--shadow-md)' }}>
                <div className="text-xs font-semibold tracking-wider mb-4" style={{ color: 'var(--color-primary-500)' }}>
                  SUCCESS CASE
                </div>
                <p className="text-neutral-700 text-sm leading-relaxed mb-5">{active.caseNote}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors text-white"
                  style={{ background: 'var(--color-primary-500)' }}
                >
                  내 업종 절세 상담 받기
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
