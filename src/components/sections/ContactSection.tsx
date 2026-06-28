import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, Clock, CheckCircle, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'

const schema = z.object({
  name: z.string().min(2, '이름을 2자 이상 입력해주세요'),
  phone: z.string().regex(/^01[016789][0-9]{7,8}$/, '올바른 연락처를 입력해주세요 (예: 01012345678)'),
  caseType: z.string().min(1, '사건 유형을 선택해주세요'),
  message: z.string().optional(),
  privacy: z.literal(true, { error: '개인정보 처리에 동의해주세요' }),
})

type FormData = z.infer<typeof schema>

const formatPhone = (value: string) => {
  const nums = value.replace(/\D/g, '').slice(0, 11)
  if (nums.length <= 3) return nums
  if (nums.length <= 7) return `${nums.slice(0, 3)}-${nums.slice(3)}`
  return `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7)}`
}

export default function ContactSection() {
  const { ref, isVisible } = useIntersectionObserver()
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const phoneVal = watch('phone', '')

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 lg:py-28"
      style={{ background: 'var(--bg-hero)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-widest mb-4 border border-white/30 text-white/70">
            CONTACT
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">
            지금 바로 무료 상담을 신청하세요
          </h2>
          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
            24시간 내 김도현 변호사가 직접 연락드립니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 좌: 폼 */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8"
            style={{ boxShadow: 'var(--shadow-lg)' }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <CheckCircle size={56} style={{ color: 'var(--color-primary-500)' }} className="mb-5" />
                <h3 className="text-2xl font-bold text-neutral-800 mb-3">상담 신청 완료!</h3>
                <p className="text-neutral-500 leading-relaxed">
                  소중한 문의 감사드립니다.<br />
                  <strong>24시간 이내</strong>에 김도현 변호사가 직접 연락드리겠습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* 응답 시간 배지 */}
                <div className="flex items-center gap-2 p-3 rounded-lg mb-2"
                  style={{ background: 'var(--color-accent-50)', border: '1px solid var(--color-accent-100)' }}>
                  <Clock size={15} style={{ color: 'var(--color-accent-600)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--color-accent-700)' }}>평균 응답 시간 2시간 이내</span>
                </div>

                <h3 className="text-xl font-bold text-neutral-800">무료 법률 상담 신청</h3>

                {/* 이름 */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    이름 <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    {...register('name')}
                    placeholder="홍길동"
                    className="w-full px-4 py-3 rounded-lg border text-neutral-800 placeholder-neutral-400 focus:outline-none transition-colors"
                    style={{
                      borderColor: errors.name ? 'var(--color-error)' : 'rgba(0,0,0,0.12)',
                      background: '#fafafa',
                    }}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary-500)'; e.target.style.background = '#fff' }}
                    onBlur={(e) => { e.target.style.borderColor = errors.name ? 'var(--color-error)' : 'rgba(0,0,0,0.12)' }}
                  />
                  {errors.name && <p className="mt-1 text-xs" style={{ color: 'var(--color-error)' }}>{errors.name.message}</p>}
                </div>

                {/* 연락처 */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    연락처 <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    value={formatPhone(phoneVal)}
                    onChange={(e) => setValue('phone', e.target.value.replace(/\D/g, ''), { shouldValidate: true })}
                    placeholder="010-0000-0000"
                    inputMode="numeric"
                    className="w-full px-4 py-3 rounded-lg border text-neutral-800 placeholder-neutral-400 focus:outline-none transition-colors"
                    style={{
                      borderColor: errors.phone ? 'var(--color-error)' : 'rgba(0,0,0,0.12)',
                      background: '#fafafa',
                    }}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary-500)'; e.target.style.background = '#fff' }}
                    onBlur={(e) => { e.target.style.borderColor = errors.phone ? 'var(--color-error)' : 'rgba(0,0,0,0.12)' }}
                  />
                  {errors.phone && <p className="mt-1 text-xs" style={{ color: 'var(--color-error)' }}>{errors.phone.message}</p>}
                </div>

                {/* 사건 유형 */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    사건 유형 <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <select
                    {...register('caseType')}
                    className="w-full px-4 py-3 rounded-lg border text-neutral-800 focus:outline-none transition-colors appearance-none"
                    style={{
                      borderColor: errors.caseType ? 'var(--color-error)' : 'rgba(0,0,0,0.12)',
                      background: '#fafafa',
                    }}
                  >
                    <option value="">사건 유형을 선택해주세요</option>
                    <option>이혼 · 재산분할 · 양육권</option>
                    <option>형사 · 고소 · 고발</option>
                    <option>상속 · 유류분</option>
                    <option>민사 · 손해배상</option>
                    <option>부동산 · 임대차 · 전세사기</option>
                    <option>기업 법무 · 계약 분쟁</option>
                    <option>기타</option>
                  </select>
                  {errors.caseType && <p className="mt-1 text-xs" style={{ color: 'var(--color-error)' }}>{errors.caseType.message}</p>}
                </div>

                {/* 내용 */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    사건 내용 <span className="text-neutral-400">(선택)</span>
                  </label>
                  <textarea
                    {...register('message')}
                    rows={3}
                    placeholder="어떤 법률 문제로 고민 중이신가요? 간략히 적어주세요. 비밀이 보장됩니다."
                    className="w-full px-4 py-3 rounded-lg border text-neutral-800 placeholder-neutral-400 focus:outline-none transition-colors resize-none"
                    style={{ borderColor: 'rgba(0,0,0,0.12)', background: '#fafafa', fontSize: 14 }}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary-500)'; e.target.style.background = '#fff' }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(0,0,0,0.12)' }}
                  />
                </div>

                {/* 개인정보 동의 */}
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('privacy')}
                      className="mt-0.5 w-4 h-4 rounded accent-primary-500"
                    />
                    <span className="text-sm text-neutral-600">
                      <a href="/privacy" className="underline hover:text-primary-600" rel="noopener noreferrer">개인정보처리방침</a>에 동의합니다. 수집된 정보는 법률 상담 목적으로만 사용됩니다.
                    </span>
                  </label>
                  {errors.privacy && <p className="mt-1 text-xs" style={{ color: 'var(--color-error)' }}>{errors.privacy.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 disabled:opacity-60"
                  style={{ background: 'var(--color-accent-500)', color: 'var(--color-primary-900)' }}
                >
                  {isSubmitting ? '전송 중...' : '무료 상담 신청하기'}
                </button>
                <p className="text-center text-xs text-neutral-400">비밀 보장 · 의무 계약 없음 · 24시간 내 회신</p>
              </form>
            )}
          </motion.div>

          {/* 우: 연락처 정보 */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* 신청해야 하는 이유 */}
            <div className="rounded-xl p-6" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <h4 className="text-white font-semibold mb-4">지금 상담해야 하는 이유</h4>
              <ul className="space-y-3">
                {[
                  '증거는 시간이 지날수록 사라집니다',
                  '상대방이 먼저 변호사를 선임하면 불리해집니다',
                  '첫 상담은 완전 무료, 의무 계약 없습니다',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    <span style={{ color: 'var(--color-accent-400)', marginTop: 2 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {[
              {
                icon: Phone,
                title: '전화 상담',
                content: '02-555-0000',
                sub: '평일 09:00 — 18:00',
                href: 'tel:02-555-0000',
              },
              {
                icon: Mail,
                title: '이메일 문의',
                content: 'law@dohyunlaw.com',
                sub: '24시간 접수, 1영업일 내 회신',
                href: 'mailto:law@dohyunlaw.com',
              },
              {
                icon: MapPin,
                title: '사무소 위치',
                content: '서울 강남구 테헤란로 123',
                sub: '도현빌딩 7층 (강남역 2번 출구 도보 5분)',
              },
              {
                icon: Clock,
                title: '업무 시간',
                content: '평일 09:00 — 18:00',
                sub: '토·일·공휴일 휴무 / 카카오 24시간',
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 rounded-xl p-5" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255,255,255,0.1)' }}
                >
                  <item.icon size={18} style={{ color: 'var(--color-accent-400)' }} />
                </div>
                <div>
                  <div className="text-xs font-medium mb-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.title}</div>
                  {item.href ? (
                    <a href={item.href} className="text-base font-semibold text-white hover:text-accent-400 transition-colors">
                      {item.content}
                    </a>
                  ) : (
                    <div className="text-base font-semibold text-white">{item.content}</div>
                  )}
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{item.sub}</div>
                </div>
              </div>
            ))}

            {/* 카카오 채널 버튼 */}
            <a
              href="https://open.kakao.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-lg transition-all hover:opacity-90"
              style={{ background: '#FEE500', color: '#111827' }}
            >
              <MessageCircle size={22} />
              카카오로 무료 상담 시작하기
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
