import type { AbilityKey } from '@/features/learningRecord';

export interface AbilityInfo {
  key: AbilityKey;
  title: string;
  description: string;
}

export const ABILITY_INFO_LIST: AbilityInfo[] = [
  {
    key: 'comprehension',
    title: '이해력',
    description: '말이나 글의 내용을 제대로 이해하고 맥락까지 파악하는 능력이에요.',
  },
  {
    key: 'accuracy',
    title: '정확도',
    description: '문법적 오류없이, 상황에 맞는 적절한 어휘를 선택하는 능력이에요.',
  },
  {
    key: 'mannerScore',
    title: '공적 매너',
    description: '공식적인 상황에 어울리는 말투와 표현을 사용하고, 상대방에게 불편함을 주지 않는 언어적 태도에요.',
  },
  {
    key: 'expression',
    title: '표현력',
    description: '유사한 의미를 여러 어휘와 문장 구조로 풍부하게 표현하는 능력이에요.',
  },
  {
    key: 'clarity',
    title: '명확도',
    description: '듣거나 읽는 사람이 추가 설명 없이도 쉽게 이해하도록 전달하는 능력이에요.',
  },
];

export const ABILITY_CHART_LABELS = ABILITY_INFO_LIST.map((ability) => ability.title);
