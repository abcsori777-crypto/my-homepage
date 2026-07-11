export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1A2E4A] pt-[72px] px-6 lg:px-10">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white">
              <rect x="4" y="9" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="9" y="3" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
              <rect x="10" y="14" width="4" height="7" fill="currentColor" />
            </svg>
            <span className="text-base font-bold text-white">스페이스웍스 인테리어</span>
          </div>
          <p className="text-[13px] leading-[1.7] text-white/[0.55] mb-5 max-w-[260px]">
            가장 합리적인 방법으로
            <br />
            완성된 공간을 만듭니다.
          </p>
          <div className="flex gap-2.5">
            {['f', 'in', '◎'].map((s) => (
              <div
                key={s}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-[13px]"
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[13px] font-bold text-white mb-[18px]">서비스</div>
          <div className="flex flex-col gap-3">
            {['오피스 설계/시공', '공간 컨설팅', '리노베이션'].map((item) => (
              <a key={item} href="#service" className="text-[13px] text-white/60 hover:text-[#E8C96A] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[13px] font-bold text-white mb-[18px]">빠른 링크</div>
          <div className="flex flex-col gap-3">
            <a href="#portfolio" className="text-[13px] text-white/60 hover:text-[#E8C96A] transition-colors">
              포트폴리오
            </a>
            <a href="#brand" className="text-[13px] text-white/60 hover:text-[#E8C96A] transition-colors">
              회사소개
            </a>
            <a href="#contact" className="text-[13px] text-white/60 hover:text-[#E8C96A] transition-colors">
              오시는길
            </a>
          </div>
        </div>

        <div>
          <div className="text-[13px] font-bold text-white mb-[18px]">연락처</div>
          <div className="flex flex-col gap-3 text-[13px] text-white/60">
            <div>02-1234-5678</div>
            <div>hello@spaceworks.co.kr</div>
            <div className="leading-[1.6]">
              서울특별시 강남구
              <br />
              테헤란로 123, 5층
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto mt-14 border-t border-white/10 py-6 flex flex-col sm:flex-row justify-between flex-wrap gap-2">
        <span className="text-xs text-white/40">사업자등록번호 123-45-67890 · 대표 홍길동</span>
        <span className="text-xs text-white/40">© 2026 SPACEWORKS Interior. All rights reserved.</span>
      </div>
    </footer>
  )
}
