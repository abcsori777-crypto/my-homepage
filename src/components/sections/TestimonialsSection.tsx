import { useRef, useEffect, useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { testimonials } from '../../data/testimonials'

export default function TestimonialsSection() {
  const { ref, isVisible } = useIntersectionObserver()
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startTimer = () => { timerRef.current = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000) }
  useEffect(() => { startTimer(); return () => { if (timerRef.current) clearInterval(timerRef.current) } }, [])
  const go = (dir: number) => { if (timerRef.current) clearInterval(timerRef.current); setCurrent(c => (c + dir + testimonials.length) % testimonials.length); startTimer() }

  const visible3 = Array.from({ length: 3 }, (_, i) => testimonials[(current + i) % testimonials.length])

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0D0D0D', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>Testimonials</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">실제 고객의 목소리</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px mb-8" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {visible3.map((t, i) => (
            <motion.div key={`${t.id}-${current}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: i * 0.07 }}
              className="p-7 flex flex-col" style={{ background: '#0D0D0D' }}>
              <span className="inline-block px-2.5 py-0.5 text-xs mb-4 self-start" style={{ border: '1px solid rgba(201,168,76,0.2)', color: 'var(--color-gold-500)' }}>{t.industry}</span>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={14} fill="var(--color-gold-500)" color="var(--color-gold-500)" />)}
              </div>
              <p className="text-sm leading-relaxed italic flex-1 mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>"{t.text}"</p>
              <div className="text-lg font-bold mb-2" style={{ color: 'var(--color-gold-400)' }}>{t.savings}</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>{t.client}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} className="w-9 h-9 flex items-center justify-center transition-colors" style={{ border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-gold-500)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}><ChevronLeft size={16} /></button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setCurrent(i); startTimer() }}
                className="h-px transition-all duration-200" style={{ width: i === current ? 24 : 12, background: i === current ? 'var(--color-gold-500)' : 'rgba(255,255,255,0.15)' }} />
            ))}
          </div>
          <button onClick={() => go(1)} className="w-9 h-9 flex items-center justify-center transition-colors" style={{ border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-gold-500)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}><ChevronRight size={16} /></button>
        </div>
      </div>
    </section>
  )
}
