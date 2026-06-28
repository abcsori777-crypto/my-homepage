import { useRef, useEffect, useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { testimonials } from '../../data/testimonials'

export default function TestimonialsSection() {
  const { ref, isVisible } = useIntersectionObserver()
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length)
    }, 5000)
  }

  useEffect(() => {
    startTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const go = (dir: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length)
    startTimer()
  }

  const visibleCount = 3
  const visibleTestimonials = Array.from({ length: visibleCount }, (_, i) =>
    testimonials[(current + i) % testimonials.length]
  )

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28"
      style={{ background: 'var(--bg-subtle)' }}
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
            TESTIMONIALS
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
            실제 고객의 목소리
          </h2>
          <p className="text-lg text-neutral-500">
            2,500건 이상의 상담 의뢰인이 선택한 이유를 직접 들어보세요.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {visibleTestimonials.map((t, i) => (
            <motion.div
              key={`${t.id}-${current}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-7 flex flex-col"
              style={{ boxShadow: 'var(--shadow-md)' }}
            >
              {/* 업종 배지 */}
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-4 self-start"
                style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary-600)' }}>
                {t.industry}
              </div>

              {/* 별점 */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} fill="var(--color-accent-500)" color="var(--color-accent-500)" />
                ))}
              </div>

              {/* 후기 텍스트 */}
              <p className="text-neutral-700 text-sm leading-relaxed italic flex-1 mb-5">
                "{t.text}"
              </p>

              {/* 절세 하이라이트 */}
              <div
                className="text-xl font-bold mb-3"
                style={{ color: 'var(--color-accent-600)' }}
              >
                {t.savings}
              </div>

              {/* 고객 정보 */}
              <div className="text-xs text-neutral-400">{t.client}</div>
            </motion.div>
          ))}
        </div>

        {/* 페이지네이션 */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            className="w-10 h-10 rounded-full bg-white border flex items-center justify-center hover:bg-primary-50 transition-colors"
            style={{ borderColor: 'var(--color-neutral-200)' }}
            aria-label="이전"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setCurrent(i); startTimer() }}
                className="w-2 h-2 rounded-full transition-all duration-200"
                style={{
                  background: i === current ? 'var(--color-primary-500)' : 'var(--color-neutral-300)',
                  width: i === current ? 20 : 8,
                }}
                aria-label={`후기 ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            className="w-10 h-10 rounded-full bg-white border flex items-center justify-center hover:bg-primary-50 transition-colors"
            style={{ borderColor: 'var(--color-neutral-200)' }}
            aria-label="다음"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
