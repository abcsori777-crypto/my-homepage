import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, Clock, CheckCircle, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const schema = z.object({
  name: z.string().min(2, '이름을 2자 이상 입력해주세요'),
  phone: z.string().regex(/^01[016789][0-9]{7,8}$/, '올바른 연락처를 입력해주세요'),
  industry: z.string().min(1, '업종을 선택해주세요'),
  message: z.string().optional(),
  privacy: z.literal(true, { error: '개인정보 처리에 동의해주세요' }),
})
type FormData = z.infer<typeof schema>

const formatPhone = (v: string) => {
  const n = v.replace(/\D/g, '').slice(0, 11)
  if (n.length <= 3) return n
  if (n.length <= 7) return `${n.slice(0,3)}-${n.slice(3)}`
  return `${n.slice(0,3)}-${n.slice(3,7)}-${n.slice(7)}`
}

const inputStyle = { background: '#111111', border: '1px solid rgba(255,255,255,0.08)', color: '#E8E8E8' }

export default function ContactSection() {
  const { ref, isVisible } = useIntersectionObserver()
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const phoneVal = watch('phone', '')

  const onSubmit = async () => { await new Promise(r => setTimeout(r, 800)); setSubmitted(true) }

  return (
    <section id="contact" ref={ref as React.RefObject<HTMLElement>} className="py-24 lg:py-32" style={{ background: '#0A0A0A', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div className="mb-14" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: 'var(--color-gold-500)' }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--color-gold-500)' }}>Contact</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">프라이빗 상담 신청</h2>
          <p style={{ color: 'rgba(255,255,255,0.35)' }}>24시간 내 담당 세무사가 직접 연락드립니다.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 폼 */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
            className="p-8" style={{ background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.06)' }}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle size={48} className="mb-5" style={{ color: 'var(--color-gold-500)' }} />
                <h3 className="text-xl font-bold text-white mb-3">상담 신청 완료</h3>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>24시간 이내 담당 세무사가 직접 연락드리겠습니다.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {[
                  { label: '이름', placeholder: '홍길동', field: 'name', required: true },
                ].map(({ label, placeholder, field, required }) => (
                  <div key={field}>
                    <label className="block text-xs font-medium tracking-wide mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {label} {required && <span style={{ color: 'var(--color-gold-500)' }}>*</span>}
                    </label>
                    <input {...register(field as 'name')} placeholder={placeholder} className="w-full px-4 py-3 focus:outline-none transition-colors" style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'var(--color-gold-500)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
                    {errors[field as 'name'] && <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>{errors[field as 'name']?.message}</p>}
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-medium tracking-wide mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    연락처 <span style={{ color: 'var(--color-gold-500)' }}>*</span>
                  </label>
                  <input value={formatPhone(phoneVal)} onChange={e => setValue('phone', e.target.value.replace(/\D/g,''), { shouldValidate: true })}
                    placeholder="010-0000-0000" inputMode="numeric" className="w-full px-4 py-3 focus:outline-none transition-colors" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--color-gold-500)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
                  {errors.phone && <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wide mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    업종 <span style={{ color: 'var(--color-gold-500)' }}>*</span>
                  </label>
                  <select {...register('industry')} className="w-full px-4 py-3 focus:outline-none appearance-none" style={inputStyle}>
                    <option value="">업종 선택</option>
                    {['음식점 / 카페','IT / 스타트업','부동산 / 임대','병원 / 의원','도소매 / 유통','제조업','프리랜서','기타'].map(o => <option key={o}>{o}</option>)}
                  </select>
                  {errors.industry && <p className="mt-1 text-xs" style={{ color: '#ef4444' }}>{errors.industry.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-wide mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>문의 내용 (선택)</label>
                  <textarea {...register('message')} rows={3} className="w-full px-4 py-3 focus:outline-none resize-none" style={{ ...inputStyle, fontSize: 14 }}
                    onFocus={e => e.target.style.borderColor = 'var(--color-gold-500)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input type="checkbox" {...register('privacy')} className="mt-0.5 w-4 h-4" style={{ accentColor: 'var(--color-gold-500)' }} />
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    <a href="/privacy" className="underline">개인정보처리방침</a>에 동의합니다.
                  </span>
                </label>
                {errors.privacy && <p className="text-xs" style={{ color: '#ef4444' }}>{errors.privacy.message}</p>}

                <button type="submit" disabled={isSubmitting} className="w-full py-4 font-semibold text-black transition-all duration-200 disabled:opacity-50"
                  style={{ background: 'var(--color-gold-500)' }}>
                  {isSubmitting ? '전송 중...' : '상담 신청하기'}
                </button>
                <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>24시간 이내 회신</p>
              </form>
            )}
          </motion.div>

          {/* 연락처 */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }} className="flex flex-col gap-5">
            {[
              { icon: Phone, title: '전화 상담', content: '031-000-0000', sub: '평일 09:00 — 18:00', href: 'tel:031-000-0000' },
              { icon: Mail, title: '이메일', content: 'tax@example.com', sub: '24시간 접수', href: 'mailto:tax@example.com' },
              { icon: MapPin, title: '사무소', content: '경기도 성남시 분당구 판교로 000', sub: '○○빌딩 N층' },
              { icon: Clock, title: '업무 시간', content: '평일 09:00 — 18:00', sub: '토·일·공휴일 휴무' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5" style={{ background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="w-9 h-9 flex items-center justify-center shrink-0" style={{ border: '1px solid rgba(201,168,76,0.2)' }}>
                  <item.icon size={16} style={{ color: 'var(--color-gold-500)' }} />
                </div>
                <div>
                  <div className="text-xs tracking-wide mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.title}</div>
                  {item.href
                    ? <a href={item.href} className="text-sm font-medium text-white hover:text-gold-400 transition-colors">{item.content}</a>
                    : <div className="text-sm font-medium text-white">{item.content}</div>}
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>{item.sub}</div>
                </div>
              </div>
            ))}

            <a href="https://pf.kakao.com/" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 py-4 font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: '#FEE500' }}>
              <MessageCircle size={20} />
              카카오 채널 채팅 상담
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
