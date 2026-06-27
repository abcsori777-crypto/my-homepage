import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const steps = [
  { number: '01', title: '무료 상담 신청', description: '전화, 온라인 폼, 카카오톡으로 간단히 신청하세요.', duration: '즉시' },
  { number: '02', title: '맞춤 제안서 발송', description: '세무 현황을 파악한 뒤 최적화된 플랜과 정확한 요금을 제안합니다.', duration: '1영업일' },
  { number: '03', title: '계약 체결', description: '전자 계약 가능. 언제든 해지 가능한 자유로운 계약입니다.', duration: '1~2일' },
  { number: '04', title: '전담 세무사 배정', description: '계약 즉시 전담 세무사가 배정되어 모든 세무 업무를 처리합니다.', duration: '즉시 시작' },
]

export default function ProcessSection() {
  const { ref, isVisible } = useIntersectionObserver()
  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-16" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>Process</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">4단계로 시작하는 세무 서비스</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div key={step.number} initial={{ opacity: 0, y: 24 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="text-4xl font-bold mb-5" style={{ color: 'rgba(201,168,76,0.15)', letterSpacing: '-0.02em' }}>{step.number}</div>
              <span className="inline-block px-2.5 py-0.5 text-xs mb-3" style={{ border: '1px solid rgba(201,168,76,0.2)', color: 'var(--color-gold-500)' }}>{step.duration}</span>
              <h3 className="text-base font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div className="text-center mt-16" initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.5 }}>
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-black transition-opacity hover:opacity-90" style={{ background: 'var(--color-gold-500)' }}>
            지금 바로 시작하기
          </a>
          <p className="mt-3 text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>의무 계약 없음 · 언제든 해지 가능</p>
        </motion.div>
      </div>
    </section>
  )
}
