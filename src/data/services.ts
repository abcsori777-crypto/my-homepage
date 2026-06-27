import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'bookkeeping',
    icon: '📒',
    title: '기장 대리',
    description: '월별 장부 작성, 부가세 신고, 원천세 신고를 전담합니다. 사업에 집중하실 수 있도록 세금 업무 전체를 대신합니다.',
    tags: ['개인사업자', '법인'],
  },
  {
    id: 'tax-return',
    icon: '📋',
    title: '세무 신고',
    description: '법인세·종합소득세 정확한 신고를 대리합니다. 공제 항목을 최대로 활용하여 합법적인 절세를 실현합니다.',
    tags: ['법인', '개인사업자'],
  },
  {
    id: 'consulting',
    icon: '💡',
    title: '절세 컨설팅',
    description: '사업 구조, 지출 최적화, 투자 계획에 맞는 합법적인 절세 전략을 수립합니다. 선제적 세무 설계가 핵심입니다.',
    tags: ['법인', '고소득자'],
  },
  {
    id: 'tax-audit',
    icon: '🔍',
    title: '세무 조사 대리',
    description: '국세청 세무 조사 통보를 받으셨나요? 15년 국세청 실무 경험을 바탕으로 최적의 대응 전략을 제공합니다.',
    tags: ['법인', '개인사업자'],
  },
  {
    id: 'payroll',
    icon: '👥',
    title: '급여 / 4대보험',
    description: '급여 명세서 작성, 4대보험 신고·납부, 연말정산을 완전 관리합니다. 기장 서비스와 묶어 더 효율적으로.',
    tags: ['법인', '개인사업자'],
  },
  {
    id: 'startup',
    icon: '🏢',
    title: '창업 / 법인 설립',
    description: '개인사업자 개업부터 법인 전환, 법인 설립까지 원스톱으로 지원합니다. 절세 효과가 높은 구조를 설계합니다.',
    tags: ['창업자', '개인사업자'],
  },
]
