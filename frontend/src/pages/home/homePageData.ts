import type { CSSProperties } from 'react';
import { BookOpen, Sparkles, Target, type LucideIcon } from 'lucide-react';

export type HoverColorStyle = CSSProperties & {
  '--hover-color': string;
};

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconWrapperClassName?: string;
  iconWrapperStyle?: CSSProperties;
  iconClassName?: string;
  iconStyle?: CSSProperties;
}

export const PRIMARY_HOVER_COLOR_STYLE: HoverColorStyle = {
  '--hover-color': '#3A78E9',
};

export const BUSINESS_TERMS = [
  '지양 · 지향',
  '재가 · 반려',
  '기안 · 품의',
  'R&R · T&M',
  'ASAP · TBD',
  'CC · BCC',
  '얼라인 · 싱크',
  '디벨롭 · 러프',
  '금일 · 익일',
  '사안 · F/U',
  '귀사 · 폐사',
  'FYR · FYI',
];

export const FEATURE_CARDS: FeatureCardProps[] = [
  {
    title: '비즈니스 용어 학습',
    description:
      "'금일', '익일', 'ASAP', 'CC' 등 사회생활에서 자주 쓰이는 어려운 용어들을 플래시카드와 퀴즈로 쉽게 학습하세요.",
    icon: BookOpen,
    iconWrapperStyle: { backgroundColor: '#C9D6FE' },
    iconStyle: { color: '#3A78E9' },
  },
  {
    title: 'AI 메일 교정',
    description:
      '비즈니스 상황에 맞지 않는 표현을 AI가 자동으로 감지하고, 전문적이고 예의 바른 표현으로 교정해 드립니다.',
    icon: Sparkles,
    iconWrapperStyle: { backgroundColor: '#C9D6FE' },
    iconStyle: { color: '#0D3F9C' },
  },
  {
    title: '직무·회사 맞춤 용어',
    description:
      'IT, 마케팅, 금융 등 직무별 전문 용어와 회사 고유의 용어를 등록하고 학습할 수 있어 빠른 업무 적응이 가능합니다.',
    icon: Target,
    iconWrapperClassName: 'bg-green-50 dark:bg-green-900/20',
    iconClassName: 'text-green-600 dark:text-green-400',
  },
];

export const DASHBOARD_BARS = [
  { id: 'jan', height: 35 },
  { id: 'feb', height: 60 },
  { id: 'mar', height: 45 },
  { id: 'apr', height: 75 },
  { id: 'may', height: 50 },
  { id: 'jun', height: 80 },
  { id: 'jul', height: 65 },
  { id: 'aug', height: 85 },
  { id: 'sep', height: 55 },
  { id: 'oct', height: 70 },
  { id: 'nov', height: 90 },
  { id: 'dec', height: 75 },
];

export const PRODUCT_LINKS = ['연동', '요금제', '업데이트 로그'];
export const COMPANY_LINKS = ['소개', '채용', '블로그', '문의하기'];
export const LEGAL_LINKS = ['개인정보처리방침', '이용약관', '보안'];
