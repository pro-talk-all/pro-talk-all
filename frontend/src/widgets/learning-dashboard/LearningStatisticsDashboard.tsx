import { useMemo, type ReactNode } from 'react';
import { PentagonChart } from '@/shared/ui/pentagon-chart';
import { CountUp } from '@/shared/ui/count-up';
import { useCountUp } from '@/shared/hooks/use-count-up';
import { cn } from '@/shared/lib/class-name';
import {
  getLearningAbilityScores,
  getLearningActivityCounts,
  type AbilityScores,
  type LearningSimulationScoreData,
  type LearningStatisticsData,
} from '@/features/learningRecord';
import { AbilityScoreList, StatCardSmall } from './LearningStatisticsDashboardParts';
import { ABILITY_CHART_LABELS } from './learningDashboardModel';

export { StatCardSmall } from './LearningStatisticsDashboardParts';

interface LearningStatisticsDashboardDefaults {
  learnedWords?: number;
  completedSimulations?: number;
  scores?: AbilityScores;
}

export interface LearningStatisticsDashboardProps {
  statistics: LearningStatisticsData | null;
  simulationScores: LearningSimulationScoreData | null;
  selectedDate?: Date | null;
  defaultValues?: LearningStatisticsDashboardDefaults;
  extraStatCards?: ReactNode;
  className?: string;
  leftSectionClassName?: string;
  rightSectionClassName?: string;
}

export function LearningStatisticsDashboard({
  statistics,
  simulationScores,
  selectedDate,
  defaultValues,
  extraStatCards,
  className,
  leftSectionClassName = 'lg:w-[50%]',
  rightSectionClassName = 'lg:w-[50%]',
}: LearningStatisticsDashboardProps) {
  const displayedActivity = getLearningActivityCounts({
    statistics,
    selectedDate,
    fallback: defaultValues,
  });

  const targetScores = useMemo(() => {
    return getLearningAbilityScores({
      statistics,
      simulationScores,
      selectedDate,
      fallback: defaultValues?.scores,
    });
  }, [statistics, simulationScores, selectedDate, defaultValues]);

  const animComprehension = useCountUp(targetScores.comprehension);
  const animAccuracy = useCountUp(targetScores.accuracy);
  const animMannerScore = useCountUp(targetScores.mannerScore);
  const animExpression = useCountUp(targetScores.expression);
  const animClarity = useCountUp(targetScores.clarity);

  const animatedScores: AbilityScores = {
    comprehension: animComprehension,
    accuracy: animAccuracy,
    mannerScore: animMannerScore,
    expression: animExpression,
    clarity: animClarity,
  };

  return (
    <div className={cn('flex flex-col lg:flex-row gap-6 w-full', className)}>
      <div className={cn('flex flex-col gap-6 w-full', leftSectionClassName)}>
        <div className="grid grid-cols-2 gap-6">
          <StatCardSmall title="맞춘 단어" value={<CountUp end={displayedActivity.learnedWords} suffix="개" />} />
          <StatCardSmall title="완료한 시뮬레이션" value={<CountUp end={displayedActivity.completedSimulations} suffix="개" />} />
          {extraStatCards}
        </div>

        <div className="bg-white rounded-xl shadow-sm flex items-center justify-center flex-grow min-h-[300px] p-4 border border-gray-100">
          <PentagonChart
            data={[
              animComprehension,
              animAccuracy,
              animMannerScore,
              animExpression,
              animClarity,
            ]}
            labels={ABILITY_CHART_LABELS}
          />
        </div>
      </div>

      <div className={cn(
        'bg-white rounded-xl shadow-sm px-6 py-6 overflow-y-auto border border-gray-100 w-full min-h-[300px]',
        rightSectionClassName
      )}>
        <AbilityScoreList scores={animatedScores} />
      </div>
    </div>
  );
}
