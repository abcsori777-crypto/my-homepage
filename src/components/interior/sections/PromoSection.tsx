import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver'

export default function PromoSection() {
  const { ref, isVisible } = useIntersectionObserver(0.2)

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative flex items-center justify-center overflow-hidden py-28 px-6 lg:px-10"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-[#0D1B2E]/25" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative bg-white/[0.94] rounded-2xl px-8 lg:px-14 py-11 max-w-[520px] w-full text-center shadow-[0_12px_48px_rgba(0,0,0,0.18)]"
      >
        <motion.div
          initial={{ scale: 0, rotate: -5 }}
          animate={isVisible ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="inline-block rounded-full bg-[#C9A84C] text-white text-[11px] font-bold tracking-[0.04em] px-4 py-1.5 mb-[18px]"
        >
          무료 상담
        </motion.div>
        <h2
          className="text-[32px] lg:text-[40px] font-semibold text-[#1A1A2E] mb-3.5"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          지금 바로 상담하세요
        </h2>
        <p className="text-sm text-[#9090A0] leading-[1.7] mb-7">
          첫 상담은 무료입니다. 규모에 상관없이 연락주세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            placeholder="연락처를 입력하세요"
            className="flex-1 rounded-lg border border-[#E0E0E0] px-4 py-3.5 text-sm outline-none transition-colors focus:border-[#C9A84C] min-h-0"
          />
          <button className="rounded-lg bg-[#C9A84C] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#E8C96A]">
            상담 신청 →
          </button>
        </div>
      </motion.div>
    </div>
  )
}
