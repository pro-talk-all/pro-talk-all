import { ArrowRight, ChevronDown, Copy } from 'lucide-react';
import { PRIMARY_HOVER_COLOR_STYLE } from './homePageData';

interface HeroSectionProps {
  isLoggedIn: boolean;
  onStart: () => void;
  onScrollToFeatures: () => void;
}

function HeroCtaButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 rounded-full shadow-lg hover:scale-105 bg-primary hover:bg-primary-dark"
      style={{ boxShadow: '0 10px 25px -5px rgba(58, 120, 233, 0.3)' }}
    >
      {label}
      <ArrowRight className="ml-2 w-5 h-5" />
    </button>
  );
}

function HeroPreview() {
  return (
    <div className="relative lg:h-[600px] flex items-center justify-center mt-12 lg:mt-0">
      <div
        className="absolute inset-0 rounded-[3rem] transform rotate-3 scale-95 opacity-50 blur-xl"
        style={{ background: 'linear-gradient(135deg, #C9D6FE, #E8F0FE)' }}
      />

      <div className="relative w-full max-w-lg">
        <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-xl p-6 rounded-2xl shadow-xl transform -translate-y-16 -translate-x-4 lg:-translate-x-8 transition hover:-translate-y-18 duration-500 relative z-10 border border-white/50 dark:border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-body text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                학습 전
              </span>
            </div>
            <span className="font-body text-xs text-slate-400">[긴급] 내일 회의 관련</span>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
            <p className="font-body text-slate-800 dark:text-slate-200 font-medium text-sm leading-relaxed">
              어제 말씀드린 건 내일 오전까지 <span className="text-red-500 font-bold">품의</span> 올려주시고<br />
              이해관계자분들 <span className="text-red-500 font-bold">FYI</span> 부탁드립니다.<br /><br />
              메일 보내실 때 박 대리님은 <span className="text-red-500 font-bold">CC</span>해주시고,<br />
              최 과장님은 <span className="text-red-500 font-bold">BCC</span> 하는 것 잊지 마세요.<br /><br />
              컨펌 받으시면 <span className="text-red-500 font-bold">금일</span>내로 회신 주세요.<br />
            </p>
          </div>
          <div className="mt-4 flex gap-2 flex-wrap">
            {['금요일?', 'FYI?', 'CC/BCC?'].map((label) => (
              <span
                key={label}
                className="font-body px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 text-xs rounded font-medium"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div
          className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl transform translate-y-8 translate-x-4 lg:translate-x-8 relative z-10 transition hover:translate-y-6 duration-500"
          style={{ boxShadow: '0 25px 50px -12px rgba(58, 120, 233, 0.2)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span
                className="font-body text-xs font-semibold uppercase tracking-wider"
                style={{ color: '#3A78E9' }}
              >
                학습 후
              </span>
            </div>
            <Copy
              className="w-4 h-4 text-slate-400 cursor-pointer transition-colors"
              style={PRIMARY_HOVER_COLOR_STYLE}
            />
          </div>
          <div
            className="p-4 rounded-xl border"
            style={{
              backgroundColor: '#C9D6FE20',
              borderColor: '#C9D6FE',
            }}
          >
            <p className="font-body text-slate-800 dark:text-slate-100 font-medium text-sm leading-relaxed">
              <span className="text-green-600 font-bold">품의</span> = 결재 요청서 제출<br />
              <span className="text-green-600 font-bold">FYI</span> = 참고용 정보 공유 (For Your Information)<br />
              <span className="text-green-600 font-bold">CC</span> = 참조 (메일 수신자 공개)<br />
              <span className="text-green-600 font-bold">BCC</span> = 숨은 참조 (메일 수신자 비공개)<br />
              <span className="text-green-600 font-bold">금일</span> = 오늘<br />
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="font-body px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded font-medium">
                완벽 이해
              </span>
              <span
                className="font-body px-2 py-1 text-xs rounded font-medium"
                style={{ backgroundColor: '#C9D6FE', color: '#0D3F9C' }}
              >
                5개 용어 학습
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ isLoggedIn, onStart, onScrollToFeatures }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-20 pb-24 lg:pt-28 lg:pb-32">
      <div
        className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full blur-[80px] opacity-60 animate-blob z-0"
        style={{ backgroundColor: '#C9D6FE' }}
      />
      <div
        className="absolute bottom-0 left-0 -ml-20 mb-20 w-80 h-80 rounded-full blur-[80px] opacity-60 animate-blob z-0"
        style={{ backgroundColor: '#3A78E9', animationDelay: '2s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="font-title text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6">
              사회초년생을 위한{' '}
              <br />
              <span style={{ color: '#3A78E9' }}>비즈니스 언어</span>
              <br />
              완전 정복
            </h1>
            <p className="font-body text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-lg">
              '금일', 'TBD' 같은 어려운 직장 용어가 낯설으신가요?
              <br />
              AI기반 메일 교정과 단어장 학습으로 자신감 있는 비즈니스
              <br />
              커뮤니케이션을 시작하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <HeroCtaButton
                label={isLoggedIn ? '지금 시작하기' : '무료로 시작하기'}
                onClick={onStart}
              />
              <button
                type="button"
                onClick={onScrollToFeatures}
                className="inline-flex items-center justify-center px-6 py-4 text-base font-medium text-slate-700 dark:text-slate-200 transition-all duration-200 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              >
                <ChevronDown className="mr-2 w-5 h-5" style={{ color: '#3A78E9' }} />
                더 알아보기
              </button>
            </div>
          </div>

          <HeroPreview />
        </div>
      </div>
    </section>
  );
}
