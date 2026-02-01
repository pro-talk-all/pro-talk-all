
interface CircularScoreProps {
  score: number;
}

export function CircularScore({ score }: CircularScoreProps) {
  // SVG 원형 프로그레스를 위한 계산
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-10 h-10">
      <svg className="w-full h-full transform -rotate-90">
        {/* 배경 원 */}
        <circle
          className="text-blue-100"
          cx="20"
          cy="20"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="3"
        />
        {/* 프로그레스 원 */}
        <circle
          className="text-primary"
          cx="20"
          cy="20"
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-text-light">
        {score}
      </span>
    </div>
  );
}
