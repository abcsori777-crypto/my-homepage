import { Phone, MessageCircle, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

export default function CtaSection() {
  const { ref, isVisible } = useIntersectionObserver(0.2)

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-primary-900)' }}
    >
      {/* 배경 패턴 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* 좌상단 glow */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,82,148,0.35) 0%, transparent 70%)',
          transform: 'translate(-40%, -40%)',
        }}
      />
      {/* 우하단 glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,166,35,0.15) 0%, transparent 70%)',
          transform: 'translate(40%, 40%)',
        }}
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* 응답 시간 배지 */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium mb-8"
            style={{ borderColor: 'rgba(245,166,35,0.4)', color: 'var(--color-accent-400)' }}
          >
            <Clock size={14} />
            평균 응답 시간 2시간 이내 보장
          </div>

          {/* 헤드라인 */}
          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
            세금 고민, 오늘 끝내세요
          </h2>

          {/* 서브카피 */}
          <p className="text-lg lg:text-xl mb-10" style={{ color: 'rgba(255,255,255,0.65)' }}>
            첫 상담은 무료입니다. 부담 없이 문의해 주세요.<br className="hidden sm:block" />
            15년 경력 세무사가 직접 답변드립니다.
          </p>

          {/* CTA 버튼 그룹 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:031-000-0000"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-100"
              style={{ background: 'var(--color-accent-500)', color: 'var(--color-primary-900)' }}
            >
              <Phone size={20} />
              031-000-0000 전화 상담
            </a>
            <a
              href="https://pf.kakao.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:opacity-90 active:scale-100"
              style={{ background: '#FEE500', color: '#111827' }}
            >
              <MessageCircle size={20} />
              카카오 무료 상담
            </a>
          </div>

          {/* 미세 신뢰 문구 */}
          <p className="mt-6 text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
            의무 계약 없음 · 상담 후 계약 여부 자유롭게 결정
          </p>
        </motion.div>
      </div>
    </section>
  )
}
