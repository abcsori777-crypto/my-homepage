import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import Badge from '../ui/Badge'
import { services } from '../../data/services'

export default function ServicesSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section
      id="services"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28"
      style={{ background: 'var(--bg-subtle)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-widest mb-4"
              style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary-600)' }}>
              SERVICES
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
              어떤 세금 문제든<br />함께 해결합니다
            </h2>
            <p className="text-lg text-neutral-500 max-w-xl mx-auto">
              개인사업자부터 중소법인까지, 각 상황에 맞는 최적의 세무 서비스를 제공합니다.
            </p>
          </motion.div>
        </div>

        {/* 서비스 그리드 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-white rounded-xl p-7 cursor-pointer overflow-hidden"
              style={{
                border: '1px solid rgba(0,0,0,0.07)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-hover)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
              }}
            >
              {/* 상단 컬러 바 (호버) */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: 'var(--color-primary-500)' }}
              />

              {/* 아이콘 */}
              <div className="text-4xl mb-5">{service.icon}</div>

              {/* 제목 */}
              <h3 className="text-xl font-semibold text-neutral-800 mb-3">{service.title}</h3>

              {/* 설명 */}
              <p className="text-sm leading-relaxed text-neutral-500 mb-5">{service.description}</p>

              {/* 태그 */}
              <div className="flex flex-wrap gap-2 mb-5">
                {service.tags.map((tag) => (
                  <Badge key={tag} variant="primary">{tag}</Badge>
                ))}
              </div>

              {/* 링크 */}
              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                style={{ color: 'var(--color-primary-500)' }}
              >
                자세히 알아보기 <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
