import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Ruler, Building2 } from 'lucide-react'
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver'
import { portfolioItems } from '../data/interiorData'

export default function PortfolioSection() {
  const { ref, isVisible } = useIntersectionObserver(0.2)
  const [activeDot, setActiveDot] = useState(0)

  return (
    <section
      id="portfolio"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-white py-24 px-6 lg:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex justify-center mb-5">
          <div className="w-10 border-t border-dashed border-[#C9C9D4]" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center font-extrabold text-3xl lg:text-4xl text-[#1A1A2E] mb-3.5"
        >
          최근 완공 프로젝트
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-center text-[15px] leading-[1.7] text-[#9090A0] mb-14"
        >
          전국 다양한 업종의 사무공간을 설계하고 시공했습니다.
          <br />
          전문 컨설팅과 사후관리로 안심하고 맡기실 수 있습니다.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-9">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: 0.35 + i * 0.15 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group bg-white rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_10px_36px_rgba(0,0,0,0.14)] transition-shadow"
            >
              <div className="aspect-video overflow-hidden rounded-t-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-[350ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="px-5 pt-[18px] pb-5">
                <div className="flex items-center gap-3.5 text-xs text-[#9090A0] mb-2.5 flex-wrap">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {item.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Ruler size={12} /> {item.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Building2 size={12} /> {item.industry}
                  </span>
                </div>
                <div className="text-lg font-bold text-[#1A1A2E] mb-1.5">{item.title}</div>
                <div className="text-sm font-semibold text-[#C9A84C]">{item.date}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          {portfolioItems.map((item, i) => (
            <button
              key={item.title}
              aria-label={`${i + 1}번째 프로젝트`}
              onClick={() => setActiveDot(i)}
              className="h-2 rounded-full transition-[width] duration-300 ease-out min-h-0"
              style={{
                width: activeDot === i ? '24px' : '8px',
                background: activeDot === i ? '#1A1A2E' : '#D9D9D9',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
