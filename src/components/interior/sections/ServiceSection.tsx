import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver'
import { serviceItems } from '../data/interiorData'

export default function ServiceSection() {
  const { ref, isVisible } = useIntersectionObserver(0.2)

  return (
    <section id="service" ref={ref as React.RefObject<HTMLElement>} className="bg-[#F7F7F7] py-24 px-6 lg:px-10">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-9 lg:gap-14 items-start">
        <div className="flex-none lg:w-[28%]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#C9A84C] text-xs font-bold tracking-[0.12em] uppercase mb-3.5"
          >
            Premium Service
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[30px] font-extrabold text-[#1A1A2E] leading-[1.3] mb-[18px]"
          >
            대표 서비스
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm leading-[1.7] text-[#4A4A6A] mb-7"
          >
            기획부터 시공까지 이어지는 원스톱 서비스로
            <br />
            공간의 완성도를 높입니다.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#C9A84C] px-[26px] py-[13px] text-sm font-semibold text-[#C9A84C] transition-colors hover:bg-[#C9A84C] hover:text-white"
          >
            전체 보기
          </motion.button>
        </div>

        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceItems.map((svc, i) => (
            <motion.div
              key={svc.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              whileHover="hover"
              className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.1)] transition-shadow"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.name}
                  className="w-full h-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
                />
                <span className="absolute top-2.5 right-2.5 rounded-full bg-[#C9A84C] px-2.5 py-1 text-[10px] font-bold text-white">
                  BEST
                </span>
                <div className="absolute inset-0 flex items-end justify-center pb-[18px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(13,27,46,0.55), rgba(13,27,46,0) 60%)' }}
                >
                  <button className="pointer-events-auto rounded-full bg-[#C9A84C] px-[22px] py-[11px] text-[13px] font-semibold text-white">
                    상담 신청
                  </button>
                </div>
              </div>
              <div className="px-4 pt-4 pb-5">
                <div className="text-base font-bold text-[#1A1A2E] mb-1.5">{svc.name}</div>
                <div className="flex items-center gap-1 text-xs text-[#9090A0] mb-2">
                  <Star size={12} className="fill-[#C9A84C] text-[#C9A84C]" />
                  {svc.rating}
                  <span className="mx-1">|</span>
                  {svc.count}건 완료
                </div>
                <div className="text-[15px] font-bold text-[#1A2E4A]">{svc.price}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
