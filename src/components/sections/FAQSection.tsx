import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { faqs } from '../../data/faqs'

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-widest mb-4"
            style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary-600)' }}>
            FAQ
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
            자주 묻는 질문
          </h2>
          <p className="text-lg text-neutral-500">
            상담 전 궁금한 점을 미리 확인해 보세요.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 12 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(0,0,0,0.08)' }}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-primary-50 transition-colors"
                aria-expanded={openId === faq.id}
              >
                <span className="font-semibold text-neutral-800 pr-4">{faq.question}</span>
                <span className="shrink-0" style={{ color: 'var(--color-primary-500)' }}>
                  {openId === faq.id ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <div
                      className="px-6 pb-6 pt-1 text-sm leading-relaxed text-neutral-600"
                      style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}
                    >
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-neutral-500 text-sm mb-4">원하는 답변을 찾지 못하셨나요?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 font-semibold transition-colors hover:bg-primary-50"
            style={{ borderColor: 'var(--color-primary-500)', color: 'var(--color-primary-500)' }}
          >
            직접 문의하기
          </a>
        </div>
      </div>
    </section>
  )
}
