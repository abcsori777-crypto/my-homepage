import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'divorce',
    icon: '⚖️',
    title: '이혼 · 가사소송',
    description: '이혼 소송, 재산분할, 위자료, 양육권·친권 분쟁을 전담합니다. 복잡한 가사 문제를 신속하고 유리하게 해결합니다.',
    tags: ['이혼소송', '재산분할', '양육권'],
  },
  {
    id: 'criminal',
    icon: '🔏',
    title: '형사 사건',
    description: '고소·고발 대리부터 피의자·피고인 변호까지. 수사 초기 단계부터 개입해 최선의 결과를 이끌어냅니다.',
    tags: ['형사변호', '고소대리', '불기소'],
  },
  {
    id: 'inheritance',
    icon: '📜',
    title: '상속 · 유언',
    description: '상속재산 분할, 유류분 반환 청구, 유언장 작성 및 검인을 지원합니다. 가족 간 분쟁을 원만하게 해결합니다.',
    tags: ['상속분쟁', '유류분', '유언장'],
  },
  {
    id: 'civil',
    icon: '📋',
    title: '민사 소송',
    description: '계약 분쟁, 손해배상, 부동산 관련 소송을 대리합니다. 증거 수집부터 판결 집행까지 전 과정을 함께합니다.',
    tags: ['계약분쟁', '손해배상', '부동산'],
  },
  {
    id: 'corporate',
    icon: '🏢',
    title: '기업 법무',
    description: '계약서 검토·작성, 주주간 분쟁, 노무 이슈, 기업 리스크 관리까지 법인의 일상적인 법률 문제를 해결합니다.',
    tags: ['기업자문', '계약검토', '노무'],
  },
  {
    id: 'real-estate',
    icon: '🏠',
    title: '부동산 · 임대차',
    description: '전세 사기, 임대차 분쟁, 명도소송, 부동산 거래 법률 검토를 담당합니다. 소중한 내 집을 법으로 지킵니다.',
    tags: ['전세사기', '명도소송', '임대차'],
  },
]
