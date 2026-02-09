import { useMemo } from 'react';
import { PentagonChart } from '@/shared/ui/pentagon-chart';
import { CountUp, useCountUp } from '@/shared/ui/count-up';
import { type LearningStatisticsResponseDto } from '@/features/learningRecord/api/learningStatisticsApi';
import { type SimulationScoreResponseDto } from '@/features/simulation/api/simulationApi';

// ============================================
// Types
// ============================================

export interface LearningStatisticsDashboardProps {
  /** Statistics data */
  statistics: LearningStatisticsResponseDto | null;
  /** Simulation scores data */
  simulationScores: SimulationScoreResponseDto | null;
  /** Currently selected date for analysis (null/undefined means "All time") */
  selectedDate?: Date | null;
  /** Default values to use when data is missing */
  defaultValues?: {
    learnedWords?: number;
    completedSimulations?: number;
    scores?: {
      comprehension: number;
      accuracy: number;
      mannerScore: number;
      expression: number;
      clarity: number;
    };
  };
  /** Additional custom cards to render in the grid (e.g. required counts) */
  extraStatCards?: React.ReactNode;
  /** Custom class name for the container */
  className?: string;
  /** Custom class for left column (cards + chart) */
  leftSectionClassName?: string;
  /** Custom class for right column (skills list) */
  rightSectionClassName?: string;
}

interface AbilityInfo {
  key: string;
  title: string;
  description: string;
}

const ABILITY_INFO_LIST: AbilityInfo[] = [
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

// ============================================
// Sub-components
// ============================================

function CircularScoreLarge({ score }: { score: number }) {
  return (
    <div className="flex-shrink-0 w-16 h-16 relative flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        <path
          className="text-gray-200"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          className="text-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={`${score}, 100`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <span className="absolute text-lg font-bold text-text-light">{Math.round(score)}</span>
    </div>
  );
}

export function StatCardSmall({ title, value }: { title: string; value: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col justify-between h-36 border border-gray-100">
      <span className="text-sm text-gray-400 font-medium">{title}</span>
      <div className="text-3xl font-bold text-text-light">{value}</div>
    </div>
  );
}

function AbilityItem({ score, title, description }: { score: number; title: string; description: string }) {
  return (
    <div className="flex items-start gap-6 p-4 hover:bg-gray-50 rounded-lg transition-colors">
      <CircularScoreLarge score={score} />
      <div className="flex-grow pt-1">
        <h3 className="text-lg font-bold text-primary mb-1">{title}</h3>
        <p className="text-xs text-gray-500 leading-relaxed font-medium">{description}</p>
      </div>
    </div>
  );
}

// ============================================
// Main Component
// ============================================

export function LearningStatisticsDashboard({
  statistics,
  simulationScores,
  selectedDate,
  defaultValues,
  extraStatCards,
  className = '',
  leftSectionClassName = 'lg:w-[50%]',
  rightSectionClassName = 'lg:w-[50%]',
}: LearningStatisticsDashboardProps) {

  // Robust Date Comparison
  const isSameDate = (dateStr: string, targetDate: Date) => {
    if (!dateStr) return false;
    // Handle YYYY-MM-DD
    if (dateStr.length === 10 && dateStr.includes('-')) {
      const [y, m, d] = dateStr.split('-').map(Number);
      return y === targetDate.getFullYear() && (m - 1) === targetDate.getMonth() && d === targetDate.getDate();
    }
    // Handle ISO/Time
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.getFullYear() === targetDate.getFullYear() &&
             d.getMonth() === targetDate.getMonth() &&
             d.getDate() === targetDate.getDate();
    }
    return false;
  };

  // 1. Calculate Displayed Values (Words & Sims)
  let displayedLearnedWords = defaultValues?.learnedWords ?? 0;
  let displayedCompletedSimulations = defaultValues?.completedSimulations ?? 0;

  if (selectedDate) {
    // Daily View
    if (statistics?.studiedLogs) {
      const log = statistics.studiedLogs.find(l => isSameDate(l.date, selectedDate));
      if (log) {
        displayedLearnedWords = log.correctVocabCount;
        displayedCompletedSimulations = log.simulationCount;
      } else {
        // If no log for this date, it means 0 activity
        displayedLearnedWords = 0;
        displayedCompletedSimulations = 0;
      }
    } else {
        // Stats not loaded yet or empty
        displayedLearnedWords = 0;
        displayedCompletedSimulations = 0;
    }
  } else {
    // Overall View
    displayedLearnedWords = statistics?.totalVocabCount ?? defaultValues?.learnedWords ?? 0;
    displayedCompletedSimulations = statistics?.totalSimulCount ?? defaultValues?.completedSimulations ?? 0;
  }

  // 2. Calculate Target Scores (Memoized)
  const targetScores = useMemo(() => {
    // Default zero scores
    const zeroScores = {
      comprehension: 0,
      accuracy: 0,
      mannerScore: 0,
      expression: 0,
      clarity: 0,
    };

    // If "Overall" view (no date selected)
    if (!selectedDate) {
      if (statistics) {
        return {
          comprehension: statistics.scoreComprehension,
          accuracy: statistics.scoreAccuracy,
          mannerScore: statistics.scoreEtiquette,
          expression: statistics.scoreExpression,
          clarity: statistics.scoreClarity,
        };
      }
      return defaultValues?.scores ?? zeroScores;
    }

    // Daily View
    if (simulationScores?.evaluationDto) {
      const dailyEvaluations = simulationScores.evaluationDto.filter((evalItem) =>
        evalItem.createdAt && isSameDate(evalItem.createdAt, selectedDate)
      );

      if (dailyEvaluations.length > 0) {
        const sum = dailyEvaluations.reduce((acc, curr) => ({
          scoreComprehension: acc.scoreComprehension + curr.scoreComprehension,
          scoreAccuracy: acc.scoreAccuracy + curr.scoreAccuracy,
          scoreEtiquette: acc.scoreEtiquette + curr.scoreEtiquette,
          scoreExpression: acc.scoreExpression + curr.scoreExpression,
          scoreClarity: acc.scoreClarity + curr.scoreClarity,
        }), {
          scoreComprehension: 0,
          scoreAccuracy: 0,
          scoreEtiquette: 0,
          scoreExpression: 0,
          scoreClarity: 0,
        });

        const count = dailyEvaluations.length;
        return {
          comprehension: Math.round(sum.scoreComprehension / count),
          accuracy: Math.round(sum.scoreAccuracy / count),
          mannerScore: Math.round(sum.scoreEtiquette / count),
          expression: Math.round(sum.scoreExpression / count),
          clarity: Math.round(sum.scoreClarity / count),
        };
      }
    }

    // No daily data
    return zeroScores;

  }, [statistics, simulationScores, selectedDate, defaultValues]);

  // 3. Animations
  const animComprehension = useCountUp(targetScores.comprehension);
  const animAccuracy = useCountUp(targetScores.accuracy);
  const animMannerScore = useCountUp(targetScores.mannerScore);
  const animExpression = useCountUp(targetScores.expression);
  const animClarity = useCountUp(targetScores.clarity);

  const animatedScores = {
    comprehension: animComprehension,
    accuracy: animAccuracy,
    mannerScore: animMannerScore,
    expression: animExpression,
    clarity: animClarity,
  };

  return (
    <div className={`flex flex-col lg:flex-row gap-6 w-full ${className}`}>

      {/* Left Section: Cards + Chart */}
      <div className={`flex flex-col gap-6 w-full ${leftSectionClassName}`}>
        {/* Cards Grid */}
        <div className="grid grid-cols-2 gap-6">
          <StatCardSmall title="맞춘 단어" value={<CountUp end={displayedLearnedWords} suffix="개" />} />
          <StatCardSmall title="완료한 시뮬레이션" value={<CountUp end={displayedCompletedSimulations} suffix="개" />} />
          {extraStatCards}
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl shadow-sm flex items-center justify-center flex-grow min-h-[300px] p-4 border border-gray-100">
          <PentagonChart
            data={[
              animComprehension,
              animAccuracy,
              animMannerScore,
              animExpression,
              animClarity
            ]}
            labels={['이해력', '정확도', '공적 매너', '표현력', '명확도']}
          />
        </div>
      </div>

      {/* Right Section: Ability List */}
      <div className={`bg-white rounded-xl shadow-sm px-6 py-6 overflow-y-auto border border-gray-100 w-full ${rightSectionClassName} min-h-[300px]`}>
        <div className="space-y-4">
          {ABILITY_INFO_LIST.map((ability) => (
            <AbilityItem
              key={ability.key}
              score={(animatedScores as any)[ability.key]}
              title={ability.title}
              description={ability.description}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
