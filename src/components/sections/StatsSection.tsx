import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import AnimatedNumber from '../ui/AnimatedNumber'

const stats = [
  { value: 15, suffix: '년+', label: '세무 경력' },
  { value: 1200, suffix: '+', label: '관리 고객사' },
  { value: 47, suffix: '억+', label: '누적 절세액' },
  { value: 98, suffix: '%', label: '고객 재계약률' },
]

export default function StatsSection() {
  const { ref, isVisible } = useIntersectionObserver(0.3)

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      style={{ background: 'var(--bg-stats)' }}
      className="py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-1">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  isActive={isVisible}
                />
              </div>
              <div className="text-sm lg:text-base" style={{ color: 'rgba(255,255,255,0.55)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
