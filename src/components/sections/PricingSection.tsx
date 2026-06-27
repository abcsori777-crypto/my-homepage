import { CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { pricingPlans } from '../../data/pricing'

export default function PricingSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section id="pricing" ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-16" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>Pricing</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">투명한 요금제</h2>
          <p style={{ color: 'rgba(255,255,255,0.35)' }}>숨겨진 비용 없이 처음부터 명확하게 안내해드립니다.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 flex flex-col relative"
              style={{ background: plan.recommended ? '#111111' : '#0A0A0A' }}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--color-gold-500)' }} />
              )}

              <div className="text-xs font-semibold tracking-[0.2em] uppercase mb-2" style={{ color: plan.recommended ? 'var(--color-gold-500)' : 'rgba(255,255,255,0.3)' }}>
                {plan.name}
              </div>
              <div className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>{plan.subtitle}</div>
              <div className="text-3xl font-bold text-white mb-1">{plan.price}</div>
              <div className="text-xs mb-6" style={{ color: 'rgba(255,255,255,0.3)' }}>{plan.priceNote}</div>

              <div className="text-xs mb-6 px-3 py-2 self-start" style={{ border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)' }}>
                {plan.target}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle size={15} className="mt-0.5 shrink-0" style={{ color: 'var(--color-gold-500)' }} />
                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact"
                className="w-full py-3 text-center text-sm font-semibold tracking-wide transition-all duration-200"
                style={plan.recommended
                  ? { background: 'var(--color-gold-500)', color: '#000' }
                  : { border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={e => { if (!plan.recommended) { e.currentTarget.style.borderColor = 'var(--color-gold-500)'; e.currentTarget.style.color = 'var(--color-gold-400)' } }}
                onMouseLeave={e => { if (!plan.recommended) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' } }}
              >
                상담 신청
              </a>
            </motion.div>
          ))}
        </div>
        <p className="text-xs mt-6" style={{ color: 'rgba(255,255,255,0.25)' }}>
          * 실제 요금은 매출 규모·업종·거래 건수에 따라 달라질 수 있습니다.
        </p>
      </div>
    </section>
  )
}
