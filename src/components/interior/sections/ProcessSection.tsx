import { motion } from 'framer-motion'
import { ArrowUpRight, LayoutGrid } from 'lucide-react'
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver'
import { processSteps } from '../data/interiorData'

const easeOut: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

export default function ProcessSection() {
  const { ref, isVisible } = useIntersectionObserver(0.2)

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="bg-white py-24 px-6 lg:px-10">
      <div className="max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeOut }}
          className="text-center mb-14"
        >
          <div className="text-[#C9A84C] text-xs font-bold tracking-[0.12em] uppercase mb-3.5">Our Process</div>
          <h2 className="text-[32px] font-extrabold text-[#1A1A2E]">진행 프로세스</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0, ease: easeOut }}
            whileHover={{ scale: 1.03 }}
            className="relative aspect-[4/3] rounded-xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80"
              alt="상담/기획 현장"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/[0.92] flex items-center justify-center text-[#1A1A2E]">
              <ArrowUpRight size={16} />
            </div>
            <div className="absolute bottom-4 left-4 text-[#4A4A6A] text-xs bg-white/[0.85] px-2.5 py-1.5 rounded-md">
              상담/기획 현장
            </div>
          </motion.div>

          {processSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.15, ease: easeOut }}
              whileHover="hover"
              className="group relative bg-[#F7F7F7] rounded-xl px-8 py-10 text-center flex flex-col items-center justify-center"
            >
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A2E] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowUpRight size={14} />
              </div>
              <div className="w-[52px] h-[52px] rounded-xl bg-[#FFF8E7] text-[#C9A84C] flex items-center justify-center text-2xl mb-[18px] transition-transform duration-300 group-hover:scale-110">
                {step.icon}
              </div>
              <div className="text-lg font-bold text-[#1A1A2E] mb-2">{step.title}</div>
              <div className="text-[13px] leading-[1.6] text-[#9090A0] whitespace-pre-line">{step.desc}</div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45, ease: easeOut }}
            whileHover={{ scale: 1.03 }}
            className="relative aspect-[4/3] rounded-xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=80"
              alt="완공 공간"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/[0.92] flex items-center justify-center text-[#1A1A2E]">
              <LayoutGrid size={16} />
            </div>
            <div className="absolute bottom-4 left-4 text-[#4A4A6A] text-xs bg-white/[0.85] px-2.5 py-1.5 rounded-md">
              완공 공간
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
