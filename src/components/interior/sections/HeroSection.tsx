import { ArrowRight, Search } from 'lucide-react'
import { categories } from '../data/interiorData'

export default function HeroSection() {
  return (
    <>
      <div className="relative h-screen min-h-[720px] overflow-hidden bg-[#1A1A2E]">
        {/* 배경 이미지 */}
        <div
          className="absolute inset-0 bg-cover bg-center motion-safe:[animation:interiorKenBurns_8s_linear_both]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,27,46,0.88) 0%, rgba(13,27,46,0.55) 45%, rgba(13,27,46,0.18) 100%)',
          }}
        />

        {/* 헤드라인 & 검색 */}
        <div className="absolute inset-y-0 left-0 flex items-center px-6 lg:px-10 max-w-xl">
          <div className="pt-5">
            <h1
              className="font-semibold text-white leading-[1.25] text-3xl lg:text-[56px] mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="block motion-safe:animate-fade-up [animation-delay:0.15s]">당신의 공간을</span>
              <span className="relative inline-block motion-safe:animate-fade-up [animation-delay:0.3s]">
                새롭게 설계합니다
                <svg
                  width="220"
                  height="14"
                  viewBox="0 0 220 14"
                  className="absolute left-0 -bottom-2 w-full"
                >
                  <path
                    d="M0,8 Q55,0 110,8 T220,8"
                    stroke="#C9A84C"
                    fill="none"
                    strokeWidth="2.5"
                    strokeDasharray="230"
                    strokeDashoffset="230"
                    className="motion-safe:[animation:interiorDrawPath_0.8s_ease-in-out_0.65s_both]"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-[15px] leading-[1.8] text-white/[0.82] max-w-[440px] mb-8 motion-safe:animate-fade-up [animation-delay:0.45s]">
              스페이스웍스는 사무공간 인테리어를 위한 최적의 파트너입니다.
              <br />
              기획부터 시공까지, 전국 수백 건의 프로젝트 경험을 바탕으로
              <br />
              당신의 비즈니스에 맞는 공간을 제안합니다.
            </p>

            <div className="flex items-center bg-white/[0.96] rounded-full py-1.5 pl-[22px] pr-1.5 max-w-[440px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] motion-safe:animate-fade-up [animation-delay:0.6s]">
              <input
                type="text"
                placeholder="원하는 공간 유형을 입력하세요..."
                className="flex-1 border-none outline-none bg-transparent text-sm text-[#1A1A2E] placeholder:text-[#1A1A2E]/40 min-h-0"
              />
              <button
                className="w-10 h-10 rounded-full bg-[#1A2E4A] text-white flex items-center justify-center flex-none hover:bg-[#2A4A6E] transition-colors min-h-0"
                aria-label="검색"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* 스크롤 유도 */}
        <div className="absolute left-1/2 bottom-[132px] -translate-x-1/2 text-white/70 text-2xl motion-safe:[animation:interiorBounceY_1.5s_ease-in-out_infinite]">
          ⌄
        </div>

        {/* 카테고리 슬라이더 */}
        <div className="absolute left-0 right-0 bottom-0 bg-black/[0.45] backdrop-blur-[2px] motion-safe:animate-fade-up [animation-delay:0.9s]">
          <div className="max-w-[1280px] mx-auto flex items-center justify-center gap-10 lg:gap-[72px] py-5 px-6 lg:px-10">
            {categories.map((cat, i) => (
              <div
                key={cat.name}
                className={`flex-col items-center gap-2 cursor-pointer ${
                  i < 2 ? 'flex' : 'hidden sm:flex'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-full overflow-hidden border-2"
                  style={{
                    background:
                      'repeating-linear-gradient(45deg,#5a5a7a,#5a5a7a 6px,#6a6a8a 6px,#6a6a8a 12px)',
                    borderColor: i === 0 ? '#C9A84C' : 'transparent',
                  }}
                />
                <div className="text-center">
                  <div
                    className={
                      i === 0
                        ? 'text-[13px] font-bold text-[#E8C96A] border-b-2 border-[#C9A84C] pb-0.5'
                        : 'text-[13px] font-semibold text-white'
                    }
                  >
                    {cat.name}
                  </div>
                  <div className="text-[11px] text-white/[0.55] mt-0.5">{cat.count}개 프로젝트</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 필터 바 (히어로에 겹침) */}
      <div className="relative z-10 max-w-[1280px] mx-auto -mt-12 px-6 lg:px-10">
        <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] grid grid-cols-2 lg:flex items-center gap-y-5 lg:gap-y-0 p-6 lg:py-5 lg:px-8 motion-safe:animate-fade-up [animation-delay:1.2s]">
          <div className="flex-1 pr-0 lg:pr-7">
            <div className="text-[13px] text-[#9090A0] flex items-center gap-1 mb-1.5">
              업종 선택 <span className="text-[10px]">▾</span>
            </div>
            <div className="text-base font-bold text-[#1A1A2E]">IT/스타트업</div>
          </div>
          <div className="hidden lg:block w-px h-10 bg-[#E0E0E0]" />

          <div className="flex-1 lg:px-7">
            <div className="text-[13px] text-[#9090A0] flex items-center gap-1 mb-1.5">
              규모(평수) <span className="text-[10px]">▾</span>
            </div>
            <div className="text-base font-bold text-[#1A1A2E]">50평 이하</div>
          </div>
          <div className="hidden lg:block w-px h-10 bg-[#E0E0E0]" />

          <div className="flex-1 lg:px-7">
            <div className="text-[13px] text-[#9090A0] flex items-center gap-1 mb-1.5">
              예산 <span className="text-[10px]">▾</span>
            </div>
            <div className="text-base font-bold text-[#1A1A2E]">1억 미만</div>
          </div>

          <button className="col-span-2 lg:ml-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#1A2E4A] px-7 py-[15px] text-sm font-semibold text-white transition-transform hover:bg-[#2A4A6E] hover:scale-[1.03]">
            <Search size={15} /> 상담 신청
          </button>
        </div>
      </div>
    </>
  )
}
