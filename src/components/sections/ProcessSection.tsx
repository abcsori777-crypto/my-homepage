import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const steps = [
  {
    number: '01',
    title: '무료 상담 신청',
    description: '전화, 카카오톡, 온라인 폼으로 간편하게 신청하세요. 사건 개요를 미리 알려주시면 더 정확한 상담이 가능합니다.',
    duration: '즉시',
  },
  {
    number: '02',
    title: '사건 분석 및 전략 수립',
    description: '상담 내용을 토대로 법적 가능성, 예상 쟁점, 소요 기간을 분석해 맞춤 법률 전략을 수립합니다.',
    duration: '1~2일 이내',
  },
  {
    number: '03',
    title: '수임 계약 체결',
    description: '투명한 비용 구조와 진행 일정을 안내드린 뒤 계약을 체결합니다. 전자 계약도 가능합니다.',
    duration: '1~2일 이내',
  },
  {
    number: '04',
    title: '사건 수행 및 결과 도출',
    description: '서면 작성, 증거 수집, 법원 출석, 상대방 협상까지 모든 절차를 직접 수행합니다. 매 기일 전 경과를 보고합니다.',
    duration: '사건 종결까지',
  },
]

export default function ProcessSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28 bg-white"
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
            PROCESS
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
            4단계로 완성되는<br />법률 서비스
          </h2>
          <p className="text-lg text-neutral-500">
            복잡한 법률 절차, 처음부터 끝까지 함께합니다.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          {/* 연결선 (데스크탑) */}
          <div
            className="hidden lg:block absolute top-12 left-1/4 right-1/4 h-px"
            style={{ background: 'repeating-linear-gradient(to right, var(--color-primary-200) 0, var(--color-primary-200) 6px, transparent 6px, transparent 14px)' }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm mb-5 relative z-10"
                style={{ background: 'var(--color-primary-500)' }}
              >
                {step.number}
              </div>

              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-3"
                style={{ background: 'var(--color-accent-100)', color: 'var(--color-accent-700)' }}
              >
                {step.duration}
              </span>

              <h3 className="text-lg font-semibold text-neutral-800 mb-3">{step.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-500">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 text-primary-900"
            style={{ background: 'var(--color-accent-500)' }}
          >
            지금 무료 상담 신청하기
          </a>
          <p className="mt-3 text-sm text-neutral-400">첫 상담 무료 · 의무 계약 없음 · 비밀 보장</p>
        </motion.div>
      </div>
    </section>
  )
}
