import type { PricingPlan } from '../types'

export const pricingPlans: PricingPlan[] = [
  {
    id: 'consult',
    name: '법률 상담',
    subtitle: '단발 자문·검토',
    price: '무료',
    priceNote: '첫 상담 30~60분',
    features: [
      '사건 개요 파악 및 법적 분석',
      '소송 가능성·승산 솔직 평가',
      '예상 절차 및 기간 안내',
      '수임 비용 견적 제공',
      '법률구조공단 지원 여부 확인',
      '다음 단계 행동 지침 제시',
    ],
    target: '법률 문제를 처음 마주한 분',
  },
  {
    id: 'representation',
    name: '소송 대리',
    subtitle: '1심 기준',
    price: '착수금 + 성공보수',
    priceNote: '사건 난이도에 따라 협의',
    features: [
      '소장·답변서 등 서면 작성',
      '증거 수집 및 법원 제출',
      '기일 전 전략 회의 (매 기일)',
      '상대방 서면 분석 및 반박',
      '화해·조정 대응',
      '판결 후 집행·항소 안내',
    ],
    recommended: true,
    target: '소송이 필요한 모든 분',
  },
  {
    id: 'corporate-retainer',
    name: '기업 고문',
    subtitle: '월 정기 자문',
    price: '월 50만원~',
    priceNote: '기업 규모에 따라 조정',
    features: [
      '계약서 검토·수정 무제한',
      '법률 자문 전화·이메일 무제한',
      '분쟁 예방 법무 컨설팅',
      '임직원 노무 이슈 대응',
      '연 2회 법률 리스크 진단',
      '소송 발생 시 우선 수임·할인',
    ],
    target: '법무팀 없는 스타트업·중소기업',
  },
]
