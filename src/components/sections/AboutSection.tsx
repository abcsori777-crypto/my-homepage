import { Award, Users, BookOpen, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import Badge from '../ui/Badge'

const specialties = ['이혼·가사', '형사변호', '상속분쟁', '민사소송', '기업법무']

const careers = [
  { icon: Shield, text: '前 서울중앙지방검찰청 검사 (5년)' },
  { icon: BookOpen, text: '변호사 개업 12년차 (2013~) / 서울대학교 법학전문대학원' },
  { icon: Users, text: '누적 상담 2,500건+ · 수임 800건+' },
  { icon: Award, text: '대한변호사협회 우수 변호사 선정 (2021, 2023)' },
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
            변호사를 소개합니다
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
              <div
                className="w-72 h-80 lg:w-80 lg:h-96 rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&q=80"
                  alt="김도현 변호사"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 변호사 배지 */}
              <div
                className="absolute -bottom-4 -right-4 bg-white rounded-xl px-5 py-3 shadow-lg"
                style={{ boxShadow: 'var(--shadow-lg)' }}
              >
                <div className="text-xs text-neutral-500 mb-1">변호사 등록번호</div>
                <div className="text-sm font-bold" style={{ color: 'var(--color-primary-700)' }}>제 38521호</div>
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
              변호사 제 38521호 · 前 검사
            </div>
            <h3 className="text-3xl font-bold text-neutral-900 mb-5">
              김도현 변호사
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
              "법은 힘 있는 자의 편이 아닙니다. 제대로 된 변호사가 있을 때 비로소 모든 사람에게 공평해집니다. 의뢰인의 억울함을 내 일처럼 여기는 변호사로 남겠습니다."
              <footer className="mt-3 text-sm font-semibold not-italic" style={{ color: 'var(--color-primary-600)' }}>
                — 김도현 변호사
              </footer>
            </blockquote>

            {/* 언론 노출 */}
            <div>
              <div className="text-xs font-medium tracking-widest mb-3" style={{ color: 'var(--color-neutral-400)' }}>
                언론·방송 출연
              </div>
              <div className="flex flex-wrap gap-3">
                {['조선일보', 'YTN', '한국경제', 'JTBC', '법률신문'].map((media) => (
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
