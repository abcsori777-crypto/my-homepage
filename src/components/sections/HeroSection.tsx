import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#0A0A0A' }}>
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(201,168,76,0.04) 0%, transparent 70%)'
      }} />
      {/* 상단 골드 라인 */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--color-gold-500), transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* 좌측 */}
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
            {/* 상단 레이블 */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>
                Private Tax Advisory
              </span>
            </div>

            {/* 헤드라인 */}
            <h1 className="font-bold text-white leading-tight tracking-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}>
              자산을 지키는<br />
              <span style={{ color: 'var(--color-gold-400)' }}>세무 전략</span>의 차이
            </h1>

            {/* 서브 카피 */}
            <p className="text-lg leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.45)' }}>
              단순한 신고 대행이 아닙니다.<br />
              당신의 자산이 최대한 보존되도록<br />
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>선제적으로 설계하고 지켜냅니다.</span>
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-black transition-all duration-200 hover:opacity-90"
                style={{ background: 'var(--color-gold-500)' }}>
                프라이빗 상담 신청
                <ArrowRight size={18} />
              </a>
              <a href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold transition-all duration-200"
                style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.6)' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-gold-500)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}>
                서비스 보기
              </a>
            </div>

            {/* 신뢰 지표 */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: '15년+', label: '세무 경력' },
                { value: '1,200+', label: '관리 고객사' },
                { value: '98%', label: '재계약률' },
              ].map(item => (
                <div key={item.label}>
                  <div className="text-xl font-bold" style={{ color: 'var(--color-gold-400)' }}>{item.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 우측 — 사진 + 카드 */}
          <motion.div
            className="relative hidden lg:grid grid-cols-2 gap-3"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* 사무실 전경 */}
            <div className="col-span-2 rounded-none overflow-hidden h-52 relative" style={{ border: '1px solid rgba(201,168,76,0.15)' }}>
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt="사무소 전경" className="w-full h-full object-cover opacity-70" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.8), transparent 50%)' }} />
              <div className="absolute bottom-4 left-4">
                <div className="text-xs mb-1" style={{ color: 'var(--color-gold-400)', letterSpacing: '0.1em' }}>PRIVATE OFFICE</div>
                <div className="text-white font-medium text-sm">홍길동 세무사 사무소</div>
              </div>
            </div>

            {/* 업무 사진 */}
            <div className="rounded-none overflow-hidden h-40" style={{ border: '1px solid rgba(201,168,76,0.1)' }}>
              <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80" alt="세무사 업무" className="w-full h-full object-cover opacity-60" />
            </div>

            {/* 절세 카드 */}
            <div className="h-40 flex flex-col justify-center p-6 relative overflow-hidden" style={{ background: 'var(--color-gold-500)' }}>
              <div className="text-xs font-semibold tracking-widest mb-2 text-black/60">SAVINGS</div>
              <div className="text-3xl font-bold text-black mb-1">₩47억+</div>
              <div className="text-xs text-black/60">2025년 누적 절세 실적</div>
              <motion.div
                className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-20"
                style={{ background: 'rgba(0,0,0,0.2)' }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* 하단 스크롤 */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-xs tracking-widest" style={{ color: 'rgba(255,255,255,0.2)' }}>SCROLL</div>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, var(--color-gold-500), transparent)' }} />
      </motion.div>
    </section>
  )
}
