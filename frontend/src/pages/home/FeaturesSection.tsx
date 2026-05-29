import { ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';
import {
  DASHBOARD_BARS,
  FEATURE_CARDS,
  type FeatureCardProps,
} from './homePageData';

function FeatureCard({
  title,
  description,
  icon: Icon,
  iconWrapperClassName = '',
  iconWrapperStyle,
  iconClassName,
  iconStyle,
}: FeatureCardProps) {
  return (
    <div className="group bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 text-center">
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto ${iconWrapperClassName}`}
        style={iconWrapperStyle}
      >
        <Icon className={`w-7 h-7 ${iconClassName ?? ''}`} style={iconStyle} />
      </div>
      <h3 className="font-title text-xl font-bold text-slate-900 dark:text-white mb-3">
        {title}
      </h3>
      <p className="font-body text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function LearningGrowthPreview() {
  return (
    <div className="order-2 lg:order-1 relative">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 h-[300px] md:h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900 flex flex-col p-6">
          <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded mb-6" />
          <div className="flex items-end justify-between flex-1 px-4 pb-4 gap-2">
            {DASHBOARD_BARS.map((bar, index) => (
              <div
                key={bar.id}
                className="w-full rounded-t-lg transition-all duration-1000"
                style={{
                  height: `${bar.height}%`,
                  backgroundColor: index === 10 ? '#3A78E9' : '#C9D6FE',
                }}
              />
            ))}
          </div>
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8"
          style={{
            backgroundImage: "url('/image.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur p-4 rounded-xl w-full max-w-sm shadow-lg border border-white/20">
            <div className="flex justify-between items-center mb-2">
              <span className="font-body text-xs font-bold text-slate-800 dark:text-white">
                커뮤니케이션 점수
              </span>
              <span className="font-body text-xs font-bold text-green-600">+12%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
              <div
                className="h-2 rounded-full"
                style={{ width: '85%', backgroundColor: '#3A78E9' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection({ onNavigateToLearningHistory }: { onNavigateToLearningHistory: () => void }) {
  return (
    <section id="features-section" className="py-24 bg-slate-50 dark:bg-slate-800/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-title text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            당신의 직장 적응을 돕는 세 가지 핵심 기능
          </h2>
          <p className="font-body text-lg text-slate-600 dark:text-slate-400">
            어려운 비즈니스 용어 학습부터 AI 메일 교정, 직무별 맞춤 용어까지
            <br />
            사회초년생의 성공적인 직장 생활을 위한 모든 것.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURE_CARDS.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

        <div className="mt-24 grid lg:grid-cols-2 gap-12 items-center">
          <LearningGrowthPreview />

          <div className="order-1 lg:order-2">
            <div
              className="inline-block p-2 rounded-lg mb-4"
              style={{ backgroundColor: '#C9D6FE' }}
            >
              <TrendingUp className="w-6 h-6" style={{ color: '#3A78E9' }} />
            </div>
            <h3 className="font-title text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              나의 학습 성장을 한눈에 확인하세요
            </h3>
            <p className="font-body text-lg text-slate-600 dark:text-slate-400 mb-6 font-medium">
              학습한 용어 수, 퀴즈 정답률 등 나만의 학습 기록을 분석하고
              <br />
              부족한 영역을 집중 학습할 수 있습니다.
            </p>
            <ul className="space-y-4 mb-8">
              {['일일 학습 리포트', '언어매너 능력 분석', '틀린 단어 집중 복습'].map((item) => (
                <li key={item} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="font-body text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onNavigateToLearningHistory}
              className="font-body font-semibold flex items-center hover:underline hover:gap-2 transition-all"
              style={{ color: '#3A78E9' }}
            >
              학습 기록 보기 <ArrowRight className="ml-1 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
