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
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,82,148,0.35) 0%, transparent 70%)',
          transform: 'translate(-40%, -40%)',
        }}
      />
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
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium mb-8"
            style={{ borderColor: 'rgba(245,166,35,0.4)', color: 'var(--color-accent-400)' }}
          >
            <Clock size={14} />
            평균 응답 시간 2시간 이내 보장
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-5">
            억울함을 혼자<br />
            <span style={{ color: 'var(--color-accent-400)' }}>참고 계시진 않나요?</span>
          </h2>

          <p className="text-lg lg:text-xl mb-10" style={{ color: 'rgba(255,255,255,0.65)' }}>
            첫 상담 무료. 지금 연락하시면 오늘 안에 답변드립니다.<br className="hidden sm:block" />
            前 검사 출신 김도현 변호사가 직접 상담합니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:02-555-0000"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-100"
              style={{ background: 'var(--color-accent-500)', color: 'var(--color-primary-900)' }}
            >
              <Phone size={20} />
              02-555-0000 전화 상담
            </a>
            <a
              href="https://open.kakao.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:opacity-90 active:scale-100"
              style={{ background: '#FEE500', color: '#111827' }}
            >
              <MessageCircle size={20} />
              카카오 무료 상담
            </a>
          </div>

          <p className="mt-6 text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
            비밀 보장 · 의무 계약 없음 · 상담 후 계약 여부 자유롭게 결정
          </p>
        </motion.div>
      </div>
    </section>
  )
}
