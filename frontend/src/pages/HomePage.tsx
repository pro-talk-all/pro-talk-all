import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { Header } from "@/shared/ui/layout/Header";
import {
  ArrowRight,
  ChevronDown,
  Copy,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Target,
  TrendingUp,
  Github,
} from "lucide-react";

export default function HomePage() {
  const isLoggedIn = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-white dark:bg-slate-900 overflow-x-hidden text-slate-800 dark:text-slate-100"
      style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
    >
      {/* Custom Styles */}
      <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap');
                
                @font-face {
                    font-family: 'NEXON Lv1 Gothic';
                    src: url('https://cdn.jsdelivr.net/gh/fonts-archive/NEXONLv1Gothic/NEXONLv1Gothic-Regular.woff2') format('woff2'),
                         url('https://cdn.jsdelivr.net/gh/fonts-archive/NEXONLv1Gothic/NEXONLv1Gothic-Regular.woff') format('woff');
                    font-weight: 400;
                    font-style: normal;
                }
                @font-face {
                    font-family: 'NEXON Lv1 Gothic';
                    src: url('https://cdn.jsdelivr.net/gh/fonts-archive/NEXONLv1Gothic/NEXONLv1Gothic-Bold.woff2') format('woff2'),
                         url('https://cdn.jsdelivr.net/gh/fonts-archive/NEXONLv1Gothic/NEXONLv1Gothic-Bold.woff') format('woff');
                    font-weight: 700;
                    font-style: normal;
                }
                
                .font-title {
                    font-family: 'NEXON Lv1 Gothic', sans-serif;
                }
                .font-body {
                    font-family: 'Noto Sans KR', sans-serif;
                }
                
                @keyframes blob-move {
                    from { transform: translate(0, 0) scale(1); }
                    to { transform: translate(20px, -20px) scale(1.1); }
                }
                .animate-blob {
                    animation: blob-move 10s infinite alternate;
                }
                
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
                .marquee-container {
                    display: flex;
                    width: max-content;
                }
                .marquee-container:hover .animate-marquee {
                    animation-play-state: paused;
                }
                .animate-marquee {
                    display: flex;
                    flex-shrink: 0;
                    animation: marquee 120s linear infinite;
                }
                
                .text-primary { color: #3A78E9; }
                .text-primary-dark { color: #0D3F9C; }
                .bg-primary { background-color: #3A78E9; }
                .bg-primary-light { background-color: #C9D6FE; }
                .bg-primary-dark { background-color: #0D3F9C; }
                .border-primary { border-color: #3A78E9; }
                .border-primary-light { border-color: #C9D6FE; }
                .shadow-primary { --tw-shadow-color: rgba(58, 120, 233, 0.3); }
                .hover\\:bg-primary-dark:hover { background-color: #0D3F9C; }
                .hover\\:text-primary:hover { color: #3A78E9; }
                .selection\\:bg-primary-light::selection { background-color: #C9D6FE; }
            `}</style>

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div
          className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full blur-[80px] opacity-60 animate-blob z-0"
          style={{ backgroundColor: "#C9D6FE" }}
        ></div>
        <div
          className="absolute bottom-0 left-0 -ml-20 mb-20 w-80 h-80 rounded-full blur-[80px] opacity-60 animate-blob z-0"
          style={{ backgroundColor: "#3A78E9", animationDelay: "2s" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <h1 className="font-title text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6 ">
                사회초년생을 위한{" "}
                <br />
                <span style={{ color: "#3A78E9" }}>비즈니스 언어</span>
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
                {isLoggedIn ? (
                  <button
                    onClick={() => navigate("/app")}
                    className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 rounded-full shadow-lg hover:scale-105"
                    style={{
                      backgroundColor: "#3A78E9",
                      boxShadow: "0 10px 25px -5px rgba(58, 120, 233, 0.3)",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#0D3F9C")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "#3A78E9")
                    }
                  >
                    지금 시작하기
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={() => navigate("/signup")}
                    className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 rounded-full shadow-lg hover:scale-105"
                    style={{
                      backgroundColor: "#3A78E9",
                      boxShadow: "0 10px 25px -5px rgba(58, 120, 233, 0.3)",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#0D3F9C")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = "#3A78E9")
                    }
                  >
                    무료로 시작하기
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                )}
                <button
                  onClick={() => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center px-6 py-4 text-base font-medium text-slate-700 dark:text-slate-200 transition-all duration-200 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  <ChevronDown
                    className="mr-2 w-5 h-5"
                    style={{ color: "#3A78E9" }}
                  />
                  더 알아보기
                </button>
              </div>

            </div>

            <div className="relative lg:h-[600px] flex items-center justify-center mt-12 lg:mt-0">
              <div
                className="absolute inset-0 rounded-[3rem] transform rotate-3 scale-95 opacity-50 blur-xl"
                style={{
                  background: "linear-gradient(135deg, #C9D6FE, #E8F0FE)",
                }}
              ></div>

              <div className="relative w-full max-w-lg">

                {/* Original Input Card */}
                <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-xl p-6 rounded-2xl shadow-xl transform -translate-y-16 -translate-x-4 lg:-translate-x-8 transition hover:-translate-y-18 duration-500 relative z-10 border border-white/50 dark:border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span className="font-body text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        학습 전
                      </span>
                    </div>
                    <span className="font-body text-xs text-slate-400">
                      [긴급] 내일 회의 관련
                    </span>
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
                    <span className="font-body px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 text-xs rounded font-medium">
                      금요일?
                    </span>
                    <span className="font-body px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 text-xs rounded font-medium">
                      FYI?
                    </span>
                    <span className="font-body px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 text-xs rounded font-medium">
                      CC/BCC?
                    </span>
                  </div>
                </div>

                {/* Polished Output Card */}
                <div
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl transform translate-y-8 translate-x-4 lg:translate-x-8 relative z-10 transition hover:translate-y-6 duration-500"
                  style={{
                    boxShadow: "0 25px 50px -12px rgba(58, 120, 233, 0.2)",
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span
                        className="font-body text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "#3A78E9" }}
                      >
                        학습 후
                      </span>
                    </div>
                    <Copy
                      className="w-4 h-4 text-slate-400 cursor-pointer transition-colors"
                      style={
                        { "--hover-color": "#3A78E9" } as React.CSSProperties
                      }
                    />
                  </div>
                  <div
                    className="p-4 rounded-xl border"
                    style={{
                      backgroundColor: "#C9D6FE20",
                      borderColor: "#C9D6FE",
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
                        style={{ backgroundColor: "#C9D6FE", color: "#0D3F9C" }}
                      >
                        5개 용어 학습
                      </span>
                    </div>
                    <button
                      className="font-body text-xs font-semibold hover:underline"
                      style={{ color: "#3A78E9" }}
                    >

                    </button>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section - 사회초년생이 어려워하는 단어들 */}
      <section
        className="py-8 text-white overflow-hidden"
        style={{ backgroundColor: "#0D3F9C" }}
      >
        <p
          className="font-body text-center text-sm font-medium mb-6 uppercase tracking-widest"
          style={{ color: "#C9D6FE" }}
        >
          사회초년생들이 가장 어려워하는 비즈니스 용어
        </p>
        <div className="relative w-full overflow-hidden">
          <div className="marquee-container">
            {/* 첫 번째 세트 */}
            <div className="animate-marquee whitespace-nowrap">
              <span className="font-title font-bold text-lg mx-8 opacity-90">지양 · 지향</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">재가 · 반려</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">기안 · 품의</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">R&R · T&M</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">ASAP · TBD</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">CC · BCC</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">얼라인 · 싱크</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">디벨롭 · 러프</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">금일 · 익일</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">사안 · F/U</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">귀사 · 폐사</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">FYR · FYI</span>
            </div>
            {/* 두 번째 세트 (무한 스크롤을 위한 복제) */}
            <div className="animate-marquee whitespace-nowrap" aria-hidden="true">
              <span className="font-title font-bold text-lg mx-8 opacity-90">지양 · 지향</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">재가 · 반려</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">기안 · 품의</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">R&R · T&M</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">ASAP · TBD</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">CC · BCC</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">얼라인 · 싱크</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">디벨롭 · 러프</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">금일 · 익일</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">사안 · F/U</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">귀사 · 폐사</span>
              <span className="font-title font-bold text-lg mx-8 opacity-90">FYR · FYI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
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
            {/* Feature 1 */}
            <div className="group bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 text-center">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto"
                style={{ backgroundColor: "#C9D6FE" }}
              >
                <BookOpen className="w-7 h-7" style={{ color: "#3A78E9" }} />
              </div>
              <h3 className="font-title text-xl font-bold text-slate-900 dark:text-white mb-3">
                비즈니스 용어 학습
              </h3>
              <p className="font-body text-slate-600 dark:text-slate-400 leading-relaxed">
                '금일', '익일', 'ASAP', 'CC' 등 사회생활에서 자주 쓰이는 어려운
                용어들을 플래시카드와 퀴즈로 쉽게 학습하세요.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 text-center">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto"
                style={{ backgroundColor: "#C9D6FE" }}
              >
                <Sparkles className="w-7 h-7" style={{ color: "#0D3F9C" }} />
              </div>
              <h3 className="font-title text-xl font-bold text-slate-900 dark:text-white mb-3">
                AI 메일 교정
              </h3>
              <p className="font-body text-slate-600 dark:text-slate-400 leading-relaxed">
                비즈니스 상황에 맞지 않는 표현을 AI가 자동으로 감지하고,
                전문적이고 예의 바른 표현으로 교정해 드립니다.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
                <Target className="w-7 h-7 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-title text-xl font-bold text-slate-900 dark:text-white mb-3">
                직무·회사 맞춤 용어
              </h3>
              <p className="font-body text-slate-600 dark:text-slate-400 leading-relaxed">
                IT, 마케팅, 금융 등 직무별 전문 용어와 회사 고유의 용어를
                등록하고 학습할 수 있어 빠른 업무 적응이 가능합니다.
              </p>
            </div>
          </div>

          {/* Analytics Preview */}
          <div className="mt-24 grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 h-[300px] md:h-[400px] flex items-center justify-center">
                {/* Simplified Dashboard Placeholder */}
                <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900 flex flex-col p-6">
                  <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
                  <div className="flex items-end justify-between flex-1 px-4 pb-4 gap-2">
                    {[35, 60, 45, 75, 50, 80, 65, 85, 55, 70, 90, 75].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="w-full rounded-t-lg transition-all duration-1000"
                          style={{
                            height: `${h}%`,
                            backgroundColor: i === 10 ? "#3A78E9" : "#C9D6FE",
                          }}
                        ></div>
                      ),
                    )}
                  </div>
                </div>

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8"
                  style={{
                    backgroundImage: "url('/image.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur p-4 rounded-xl w-full max-w-sm shadow-lg border border-white/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-body text-xs font-bold text-slate-800 dark:text-white">
                        커뮤니케이션 점수
                      </span>
                      <span className="font-body text-xs font-bold text-green-600">
                        +12%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: "85%", backgroundColor: "#3A78E9" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div
                className="inline-block p-2 rounded-lg mb-4"
                style={{ backgroundColor: "#C9D6FE" }}
              >
                <TrendingUp className="w-6 h-6" style={{ color: "#3A78E9" }} />
              </div>
              <h3 className="font-title text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                나의 학습 성장을 한눈에 확인하세요
              </h3>
              <p className="font-body text-lg text-slate-600 dark:text-slate-400 mb-6 font-medium">
                학습한 용어 수, 퀴즈 정답률 등 나만의 학습
                기록을 분석하고
                <br />부족한 영역을 집중 학습할 수 있습니다.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="font-body text-slate-700 dark:text-slate-300">
                    일일 학습 리포트
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="font-body text-slate-700 dark:text-slate-300">
                    언어매너 능력 분석
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="font-body text-slate-700 dark:text-slate-300">
                    틀린 단어 집중 복습
                  </span>
                </li>
              </ul>
              <button
                className="font-body font-semibold flex items-center hover:underline hover:gap-2 transition-all"
                style={{ color: "#3A78E9" }}
              >
                학습 기록 보기 <ArrowRight className="ml-1 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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
                <a
                  href="#"
                  className="text-slate-400 transition-colors"
                  style={{ "--hover-color": "#3A78E9" } as React.CSSProperties}
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-slate-400 transition-colors"
                  style={{ "--hover-color": "#3A78E9" } as React.CSSProperties}
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-title text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                제품
              </h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400 font-body">
                <li>
                  <a
                    href="#"
                    className="hover:opacity-80 transition-colors"
                    style={
                      { "--hover-color": "#3A78E9" } as React.CSSProperties
                    }
                  >
                    기능
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    연동
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    요금제
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    업데이트 로그
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-title text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                회사
              </h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400 font-body">
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    소개
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    채용
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    블로그
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    문의하기
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-title text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                법적 고지
              </h4>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400 font-body">
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    개인정보처리방침
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    이용약관
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-80 transition-colors">
                    보안
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="font-body text-sm text-slate-500 dark:text-slate-400">
              © 2026 ProTalkAll. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
