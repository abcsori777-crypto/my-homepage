import { CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { pricingPlans } from '../../data/pricing'

export default function PricingSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section
      id="pricing"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-widest mb-4"
            style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary-600)' }}>
            PRICING
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
            투명한 수임 비용
          </h2>
          <p className="text-lg text-neutral-500">
            숨겨진 비용 없이 상담 후 명확한 견적을 서면으로 제공합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.recommended
                  ? 'text-white'
                  : 'bg-white border'
              }`}
              style={
                plan.recommended
                  ? { background: 'var(--color-primary-800)', boxShadow: 'var(--shadow-lg)' }
                  : { borderColor: 'rgba(0,0,0,0.08)', boxShadow: 'var(--shadow-sm)' }
              }
            >
              {plan.recommended && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                  style={{ background: 'var(--color-accent-500)', color: 'var(--color-primary-900)' }}
                >
                  가장 인기
                </div>
              )}

              <div
                className={`text-xs font-semibold tracking-wider mb-2 ${
                  plan.recommended ? 'text-accent-400' : 'text-primary-500'
                }`}
              >
                {plan.name.toUpperCase()}
              </div>

              <div className={`text-lg font-medium mb-1 ${plan.recommended ? 'text-white/70' : 'text-neutral-500'}`}>
                {plan.subtitle}
              </div>

              <div className={`text-4xl font-bold mt-3 mb-1 ${plan.recommended ? 'text-white' : 'text-neutral-900'}`}>
                {plan.price}
              </div>

              <div className={`text-xs mb-7 ${plan.recommended ? 'text-white/50' : 'text-neutral-400'}`}>
                {plan.priceNote}
              </div>

              <div
                className={`text-xs font-medium mb-6 px-3 py-1.5 rounded-lg self-start ${
                  plan.recommended
                    ? 'bg-white/10 text-white/70'
                    : 'bg-primary-50 text-primary-600'
                }`}
              >
                추천 대상: {plan.target}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle
                      size={17}
                      className="mt-0.5 shrink-0"
                      style={{ color: plan.recommended ? 'var(--color-accent-400)' : 'var(--color-primary-500)' }}
                    />
                    <span
                      className={`text-sm ${plan.recommended ? 'text-white/80' : 'text-neutral-600'}`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`w-full py-3.5 rounded-xl font-semibold text-center transition-all duration-200 hover:opacity-90 ${
                  plan.recommended
                    ? 'bg-accent-500 text-primary-900'
                    : 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50'
                }`}
              >
                상담 신청하기
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-neutral-400 mt-8">
          * 실제 수임 비용은 사건 종류·난이도·소송 규모에 따라 달라집니다. 정확한 견적은 무료 상담 후 서면으로 제공됩니다.
        </p>
      </div>
    </section>
  )
}
