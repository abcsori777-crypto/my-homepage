import type { PricingPlan } from '../types'

export const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: '기본',
    subtitle: '개인사업자 기장',
    price: '월 15만원~',
    priceNote: '매출 규모에 따라 조정',
    features: [
      '부가가치세 신고 (분기/반기)',
      '원천세 신고 (월)',
      '종합소득세 신고 (연)',
      '월별 장부 작성',
      '세금 납부 일정 안내',
      '카카오톡 상담 지원',
    ],
    target: '연매출 1~5억 소규모 사업자',
  },
  {
    id: 'standard',
    name: '추천',
    subtitle: '법인 기장',
    price: '월 30만원~',
    priceNote: '매출·직원 수에 따라 조정',
    features: [
      '기본 플랜 전체 포함',
      '법인세 신고 (연)',
      '세무 조정 계산서 작성',
      '경영 분석 리포트 (분기)',
      '급여 명세 관리',
      '절세 포인트 선제 안내',
    ],
    recommended: true,
    target: '설립 1~5년 중소법인',
  },
  {
    id: 'premium',
    name: '프리미엄',
    subtitle: '세무 컨설팅',
    price: '별도 협의',
    priceNote: '상담 후 맞춤 견적 제공',
    features: [
      '추천 플랜 전체 포함',
      '절세 전략 수립 (연간)',
      '세무 조사 대리',
      '가업 승계 컨설팅',
      'M&A 세무 자문',
      '전담 세무사 배정',
    ],
    target: '연매출 20억+ / 복잡한 세무 이슈',
  },
]
