import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import AnimatedNumber from '../ui/AnimatedNumber'

const stats = [
  { value: 15, suffix: '년+', label: '세무 경력' },
  { value: 1200, suffix: '+', label: '관리 고객사' },
  { value: 47, suffix: '억+', label: '누적 절세액' },
  { value: 98, suffix: '%', label: '재계약률' },
]

export default function StatsSection() {
  const { ref, isVisible } = useIntersectionObserver(0.3)

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-14" style={{ background: '#0D0D0D', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x" style={{ '--tw-divide-opacity': 1 } as React.CSSProperties}>
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:px-8">
              <div className="text-3xl lg:text-4xl font-bold mb-1" style={{ color: 'var(--color-gold-400)' }}>
                <AnimatedNumber value={stat.value} suffix={stat.suffix} isActive={isVisible} />
              </div>
              <div className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
