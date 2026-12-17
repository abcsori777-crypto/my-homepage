# 프로젝트 스킬 (홈페이지 제작용)

Claude Code가 이 저장소에서 작업할 때 자동으로 불러 쓰는 스킬 5개. 원본을 수정하지 않고 그대로 복사했다.

| 스킬 | 역할 | 언제 쓰이나 | 출처 (커밋) | 라이선스 |
|---|---|---|---|---|
| frontend-design | 디자인 | 새 화면을 만들거나 디자인을 바꿀 때. 템플릿처럼 보이지 않는 방향 잡기 | anthropics/skills `c82f95b` | Apache-2.0 (LICENSE.txt) |
| web-design-guidelines | 디자인 검수 | "UI 검토", "접근성 확인" 요청 시. 포커스, 폼, 이미지, 모션 규칙 점검 | vercel-labs/agent-skills `18e8440` | MIT |
| react-best-practices | 프론트 품질 | React/Next.js 코드 작성·리뷰 시. 번들 크기, 렌더링, 데이터 요청 최적화 | vercel-labs/agent-skills `18e8440` | MIT |
| supabase | 백엔드 | Supabase 인증, DB, 스토리지, Edge Function 작업 시. 보안 체크리스트 포함 | supabase/agent-skills `c9be0e9` | MIT (LICENSE) |
| supabase-postgres-best-practices | 백엔드 DB | 테이블·RLS·인덱스·마이그레이션 작성 시 | supabase/agent-skills `c9be0e9` | MIT (LICENSE) |

## 우선순위

스킬 지침과 대표 규칙이 부딪히면 대표 규칙이 이긴다.

- 브랜드 톤 네이비/골드, Pretendard. frontend-design이 "흔한 조합"이라고 해도 클라이언트 브리프가 정했으면 브리프를 따른다 (스킬 본문도 같은 원칙).
- 한글: `word-break: keep-all; overflow-wrap: break-word`.
- `prefers-reduced-motion` 항상 처리.
- 확인 안 된 경력·후기·수치는 쓰지 않고 `[대괄호]`로 남긴다.
- web-design-guidelines의 "Title Case", 곡선 따옴표 규칙은 영문 기준이라 한국어 문구에는 적용하지 않는다.

## 업데이트

원본 저장소에서 같은 폴더를 다시 복사하고, 위 표의 커밋 값을 바꾼다. 복사 전에 바뀐 내용을 읽고 확인한다.
