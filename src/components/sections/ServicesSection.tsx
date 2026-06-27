import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { services } from '../../data/services'

export default function ServicesSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section id="services" ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-16" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>Services</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">
            어떤 세금 문제든<br />함께 해결합니다
          </h2>
          <p className="text-base" style={{ color: 'rgba(255,255,255,0.35)' }}>
            개인사업자부터 중소법인까지, 각 상황에 맞는 최적의 세무 서비스를 제공합니다.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0 }}
              animate={isVisible ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group p-8 cursor-pointer transition-all duration-300"
              style={{ background: '#0A0A0A' }}
              onMouseEnter={e => e.currentTarget.style.background = '#111111'}
              onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
            >
              <div className="text-3xl mb-5">{service.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors" style={{ letterSpacing: '-0.01em' }}>
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-0.5 text-xs font-medium" style={{ border: '1px solid rgba(201,168,76,0.25)', color: 'var(--color-gold-500)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
