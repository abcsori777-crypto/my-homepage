import { Award, Users, BookOpen, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import Badge from '../ui/Badge'

const specialties = ['법인세', '세무 조사', '스타트업 세무', '절세 컨설팅', '가업 승계']

const careers = [
  { icon: Shield, text: '前 국세청 성남 세무서 근무 (7년)' },
  { icon: BookOpen, text: '세무사 개업 15년차 (2010~)' },
  { icon: Users, text: '누적 관리 고객사 1,200개 이상' },
  { icon: Award, text: '한국세무사회 우수 세무사 표창 (2022)' },
]

export default function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28"
      style={{ background: 'var(--bg-subtle)' }}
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
            ABOUT
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight">
            세무사를 소개합니다
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 좌: 이미지 */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -24 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {/* 사진 placeholder */}
              <div
                className="w-72 h-80 lg:w-80 lg:h-96 rounded-2xl flex items-center justify-center"
                style={{ background: 'var(--color-primary-100)' }}
              >
                <div className="text-center">
                  <div className="text-7xl mb-4">👨‍💼</div>
                  <div className="text-sm font-medium" style={{ color: 'var(--color-primary-500)' }}>
                    [세무사 사진 교체 필요]
                  </div>
                </div>
              </div>
              {/* 자격증 배지 */}
              <div
                className="absolute -bottom-4 -right-4 bg-white rounded-xl px-5 py-3 shadow-lg"
                style={{ boxShadow: 'var(--shadow-lg)' }}
              >
                <div className="text-xs text-neutral-500 mb-1">세무사 등록번호</div>
                <div className="text-sm font-bold" style={{ color: 'var(--color-primary-700)' }}>제 00000호</div>
              </div>
            </div>
          </motion.div>

          {/* 우: 텍스트 */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="mb-2 text-sm font-medium" style={{ color: 'var(--color-primary-500)' }}>
              세무사 제 00000호
            </div>
            <h3 className="text-3xl font-bold text-neutral-900 mb-5">
              홍길동 세무사
            </h3>

            {/* 전문 분야 태그 */}
            <div className="flex flex-wrap gap-2 mb-7">
              {specialties.map((s) => (
                <Badge key={s} variant="primary">{s}</Badge>
              ))}
            </div>

            {/* 약력 */}
            <ul className="space-y-4 mb-8">
              {careers.map((c, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'var(--color-primary-50)' }}
                  >
                    <c.icon size={16} style={{ color: 'var(--color-primary-500)' }} />
                  </div>
                  <span className="text-neutral-700 text-sm">{c.text}</span>
                </li>
              ))}
            </ul>

            {/* 대표 메시지 */}
            <blockquote
              className="rounded-xl p-6 italic text-base leading-relaxed mb-8"
              style={{ background: 'var(--color-primary-50)', borderLeft: '3px solid var(--color-primary-500)', color: 'var(--color-primary-800)' }}
            >
              "세금은 피할 수 없지만, 줄일 수는 있습니다. 고객분들의 소중한 이익을 지키는 일에 15년을 바쳐왔습니다. 작은 신뢰에서 시작해 긴 인연으로 이어지는 세무사가 되겠습니다."
              <footer className="mt-3 text-sm font-semibold not-italic" style={{ color: 'var(--color-primary-600)' }}>
                — 홍길동 세무사
              </footer>
            </blockquote>

            {/* 언론 노출 */}
            <div>
              <div className="text-xs font-medium tracking-widest mb-3" style={{ color: 'var(--color-neutral-400)' }}>
                언론·방송 출연
              </div>
              <div className="flex flex-wrap gap-3">
                {['조선일보', 'KBS', '매일경제', '연합뉴스TV', '머니투데이'].map((media) => (
                  <span
                    key={media}
                    className="px-4 py-1.5 rounded-full text-sm font-semibold border"
                    style={{
                      borderColor: 'var(--color-neutral-300)',
                      color: 'var(--color-neutral-500)',
                      opacity: 0.7,
                    }}
                  >
                    {media}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
