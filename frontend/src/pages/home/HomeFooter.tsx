import { Github } from 'lucide-react';
import {
  COMPANY_LINKS,
  LEGAL_LINKS,
  PRIMARY_HOVER_COLOR_STYLE,
  PRODUCT_LINKS,
} from './homePageData';

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-title text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
        {title}
      </h4>
      <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400 font-body">
        {items.map((item) => (
          <li key={item}>
            <span className="text-slate-500 dark:text-slate-500">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeFooter({ onScrollToFeatures }: { onScrollToFeatures: () => void }) {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2 pr-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-title text-xl font-bold text-black dark:text-white tracking-tight">
                PROTALKALL
              </span>
            </div>
            <p className="font-body text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-xs leading-relaxed">
              사회초년생을 위한 AI 기반 비즈니스 언어 학습 플랫폼. 자신감 있는
              직장 생활의 시작.
            </p>
            <div className="flex space-x-4">
              <span className="text-slate-400" aria-hidden="true">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
              <span className="text-slate-400" aria-hidden="true">
                <Github className="w-6 h-6" />
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-title text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              제품
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400 font-body">
              <li>
                <button
                  type="button"
                  onClick={onScrollToFeatures}
                  className="hover:opacity-80 transition-colors"
                  style={PRIMARY_HOVER_COLOR_STYLE}
                >
                  기능
                </button>
              </li>
              {PRODUCT_LINKS.map((item) => (
                <li key={item}>
                  <span className="text-slate-500 dark:text-slate-500">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="회사" items={COMPANY_LINKS} />
          <FooterColumn title="법적 고지" items={LEGAL_LINKS} />
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="font-body text-sm text-slate-500 dark:text-slate-400">
            © 2026 ProTalkAll. All rights reserved.
          </p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0" />
        </div>
      </div>
    </footer>
  );
}
