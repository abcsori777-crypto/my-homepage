import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const steps = [
  {
    number: '01',
    title: '무료 상담 신청',
    description: '전화, 온라인 폼, 카카오톡으로 간단히 신청하세요. 사업 현황을 미리 말씀해 주시면 더 정확한 상담이 가능합니다.',
    duration: '즉시',
  },
  {
    number: '02',
    title: '맞춤 제안서 발송',
    description: '세무 현황을 파악한 뒤 최적화된 서비스 플랜과 정확한 요금을 제안합니다. 숨겨진 비용은 없습니다.',
    duration: '1영업일 이내',
  },
  {
    number: '03',
    title: '계약 체결',
    description: '제안서 검토 후 계약서를 작성합니다. 전자 계약도 가능하며, 언제든 해지 가능한 자유로운 계약입니다.',
    duration: '1~2일 이내',
  },
  {
    number: '04',
    title: '전담 세무사 배정',
    description: '계약 즉시 전담 세무사가 배정됩니다. 카카오톡·이메일로 편리하게 소통하며 모든 세무 업무를 처리합니다.',
    duration: '즉시 시작',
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
            4단계로 완성되는<br />세무 서비스
          </h2>
          <p className="text-lg text-neutral-500">
            복잡한 절차 없이 빠르게 시작합니다.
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
              {/* 번호 원 */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm mb-5 relative z-10"
                style={{ background: 'var(--color-primary-500)' }}
              >
                {step.number}
              </div>

              {/* 기간 배지 */}
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-3"
                style={{ background: 'var(--color-accent-100)', color: 'var(--color-accent-700)' }}
              >
                {step.duration}
              </span>

              {/* 제목 */}
              <h3 className="text-lg font-semibold text-neutral-800 mb-3">{step.title}</h3>

              {/* 설명 */}
              <p className="text-sm leading-relaxed text-neutral-500">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* 하단 CTA */}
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
            지금 바로 시작하기
          </a>
          <p className="mt-3 text-sm text-neutral-400">신용카드 불필요 · 의무 계약 없음</p>
        </motion.div>
      </div>
    </section>
  )
}
