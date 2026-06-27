import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { faqs } from '../../data/faqs'

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0A0A0A' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>FAQ</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">자주 묻는 질문</h2>
        </motion.div>

        <div className="space-y-px" style={{ border: '1px solid rgba(255,255,255,0.05)', borderBottom: 'none' }}>
          {faqs.map((faq, i) => (
            <motion.div key={faq.id} initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}} transition={{ duration: 0.4, delay: i * 0.04 }}
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <button onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors"
                style={{ background: openId === faq.id ? '#111111' : 'transparent' }}>
                <span className="font-medium text-sm pr-4" style={{ color: openId === faq.id ? 'var(--color-gold-400)' : 'rgba(255,255,255,0.7)' }}>{faq.question}</span>
                <span className="shrink-0" style={{ color: 'var(--color-gold-500)' }}>
                  {openId === faq.id ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="px-6 pb-6 pt-1 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)', background: '#111111' }}>{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200"
            style={{ border: '1px solid rgba(201,168,76,0.3)', color: 'var(--color-gold-400)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            직접 문의하기
          </a>
        </div>
      </div>
    </section>
  )
}
