import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver'
import { useCountUp } from '../../../hooks/useCountUp'
import { brandChecklist } from '../data/interiorData'

export default function BrandSection() {
  const { ref, isVisible } = useIntersectionObserver(0.2)
  const projects = useCountUp(200, 1600, isVisible)
  const satisfaction = useCountUp(98, 1600, isVisible)
  const years = useCountUp(10, 1600, isVisible)

  return (
    <section id="brand" ref={ref as React.RefObject<HTMLElement>} className="bg-[#F7F7F7] py-24 px-6 lg:px-10">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-stretch lg:items-center gap-8 lg:gap-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex-none lg:w-[40%] aspect-[16/10] lg:aspect-[4/5] rounded-2xl overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
            alt="스페이스웍스 인테리어 시공 사례"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[#C9A84C] text-xs font-bold tracking-[0.12em] uppercase mb-4"
          >
            Why Choose Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -16 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-3xl lg:text-4xl font-extrabold text-[#1A1A2E] leading-[1.3] mb-5"
          >
            가장 합리적인 방법으로
            <br />
            완성된 공간을
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-[15px] leading-[1.8] text-[#4A4A6A] max-w-[460px] mb-9"
          >
            계획부터 시공, 사후관리까지 하나의 팀이 책임집니다.
            <br />
            불필요한 비용 없이 예산 안에서 최선의 결과를 만듭니다.
          </motion.p>

          <div className="flex flex-col gap-[22px] mb-8">
            {brandChecklist.map((row, i) => (
              <motion.div
                key={row.title}
                initial={{ opacity: 0, x: -16 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex gap-3.5 items-start"
              >
                <div className="w-6 h-6 rounded-full bg-[#FFF8E7] text-[#C9A84C] flex items-center justify-center flex-none mt-0.5">
                  <Check size={13} />
                </div>
                <div>
                  <div className="text-[15px] font-bold text-[#1A1A2E] mb-0.5">{row.title}</div>
                  <div className="text-sm text-[#9090A0]">{row.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex gap-7 mb-8"
          >
            <div>
              <div className="text-[26px] font-extrabold text-[#1A2E4A]">{projects}+</div>
              <div className="text-xs text-[#9090A0] mt-0.5">완공 프로젝트</div>
            </div>
            <div>
              <div className="text-[26px] font-extrabold text-[#1A2E4A]">{satisfaction}%</div>
              <div className="text-xs text-[#9090A0] mt-0.5">고객 만족도</div>
            </div>
            <div>
              <div className="text-[26px] font-extrabold text-[#1A2E4A]">{years}년</div>
              <div className="text-xs text-[#9090A0] mt-0.5">업계 경력</div>
            </div>
          </motion.div>

          <button className="inline-flex items-center justify-center rounded-full bg-[#1A2E4A] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#2A4A6E]">
            포트폴리오 보기
          </button>
        </div>
      </div>
    </section>
  )
}
