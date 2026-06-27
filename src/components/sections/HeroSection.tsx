import { CheckCircle, ArrowRight, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg-hero)' }}
    >
      {/* 배경 도트 패턴 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* 우하단 glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,82,148,0.3) 0%, transparent 70%)',
          transform: 'translate(30%, 30%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 좌측 텍스트 */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* 지역 배지 */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/30 text-white/80 text-sm font-medium mb-6">
              📍 성남 판교 · 분당 세무 전문
            </div>

            {/* 헤드라인 */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
              절세는 <span style={{ color: 'var(--color-accent-400)' }}>전략</span>입니다<br />
              기업 세무,<br />제대로 맡기세요
            </h1>

            {/* 서브텍스트 */}
            <p className="text-lg lg:text-xl leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.75)' }}>
              15년 경력, 1,200개 이상 고객사를 관리해온<br className="hidden sm:block" />
              성남 판교 전문 세무사가 직접 담당합니다.<br />
              복잡한 세금 걱정, 이제 우리에게 맡기세요.
            </p>

            {/* CTA 버튼 */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105"
                style={{ background: 'var(--color-accent-500)', color: 'var(--color-primary-900)' }}
              >
                지금 절세 가능 금액 알아보기
                <ArrowRight size={20} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-200"
              >
                서비스 둘러보기
              </a>
            </div>

            {/* 마이크로 카피 */}
            <div className="flex flex-wrap gap-5">
              {[
                '24시간 내 회신 보장',
                '초기 상담 수수료 없음',
                '의무 계약 없음',
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--color-accent-400)' }} />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* 우측 인포그래픽 */}
          <motion.div
            className="relative hidden lg:flex flex-col items-center gap-6"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* 메인 카드 */}
            <div className="w-full max-w-sm rounded-2xl p-8 backdrop-blur-sm" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <div className="text-sm font-medium mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>2025년 누적 절세 실적</div>
              <div className="text-5xl font-bold text-white mb-2">₩47억+</div>
              <div className="text-sm" style={{ color: 'var(--color-accent-400)' }}>관리 고객사 1,200개사 합산</div>
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: '세무 경력', value: '15년+' },
                    { label: '재계약률', value: '98%' },
                    { label: '평균 절세액', value: '340만원' },
                    { label: '응답 시간', value: '24시간' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-xl font-bold text-white">{stat.value}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 플로팅 카드 */}
            <motion.div
              className="absolute -bottom-4 -right-4 rounded-xl px-5 py-3 shadow-xl"
              style={{ background: 'var(--color-accent-500)' }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-2">
                <TrendingUp size={18} style={{ color: 'var(--color-primary-900)' }} />
                <div>
                  <div className="text-xs font-medium" style={{ color: 'var(--color-primary-800)' }}>이번 달 절세 성공</div>
                  <div className="text-lg font-bold" style={{ color: 'var(--color-primary-900)' }}>₩2.4억</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 하단 스크롤 유도 */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>스크롤</div>
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
      </motion.div>
    </section>
  )
}
