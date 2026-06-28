import { CheckCircle, ArrowRight, Shield } from 'lucide-react'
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
              📍 서울 강남 · 전국 대응 가능
            </div>

            {/* 헤드라인 */}
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight tracking-tight mb-6">
              법적 위기, 혼자<br />
              <span style={{ color: 'var(--color-accent-400)' }}>감당하지 않아도</span> 됩니다
            </h1>

            {/* 서브텍스트 */}
            <p className="text-lg lg:text-xl leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.75)' }}>
              前 검사 출신 12년 경력.<br />
              <span style={{ color: 'var(--color-accent-400)', fontWeight: 600 }}>승소율 94%, 상담 2,500건+. 첫 상담 무료.</span>
            </p>

            {/* CTA 버튼 */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="tel:02-555-0000"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105"
                style={{ background: 'var(--color-accent-500)', color: 'var(--color-primary-900)' }}
              >
                지금 바로 전화 상담
                <ArrowRight size={20} />
              </a>
              <a
                href="https://open.kakao.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-200"
              >
                카카오 무료 상담
              </a>
            </div>

            {/* 마이크로 카피 */}
            <div className="flex flex-wrap gap-5">
              {[
                '첫 상담 무료',
                '24시간 내 회신 보장',
                '전국 법원 대응',
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--color-accent-400)' }} />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* 우측 이미지 그리드 */}
          <motion.div
            className="relative hidden lg:grid grid-cols-2 gap-3"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* 법률 사무소 전경 */}
            <div className="col-span-2 rounded-2xl overflow-hidden h-52 relative" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80"
                alt="법률사무소 전경"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,39,68,0.6), transparent)' }} />
              <div className="absolute bottom-4 left-4 text-white text-sm font-medium">법무법인 도현</div>
            </div>

            {/* 변호사 업무 사진 */}
            <div className="rounded-2xl overflow-hidden h-40" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80"
                alt="변호사 업무 모습"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 법정 장면 */}
            <div className="rounded-2xl overflow-hidden h-40 relative" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80"
                alt="법률 상담 장면"
                className="w-full h-full object-cover"
              />
              {/* 플로팅 승소율 카드 */}
              <motion.div
                className="absolute bottom-3 right-3 rounded-xl px-4 py-2 shadow-xl"
                style={{ background: 'var(--color-accent-500)' }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-1.5">
                  <Shield size={15} style={{ color: 'var(--color-primary-900)' }} />
                  <div>
                    <div className="text-xs font-medium leading-none" style={{ color: 'var(--color-primary-800)' }}>승소율</div>
                    <div className="text-base font-bold" style={{ color: 'var(--color-primary-900)' }}>94%</div>
                  </div>
                </div>
              </motion.div>
            </div>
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
