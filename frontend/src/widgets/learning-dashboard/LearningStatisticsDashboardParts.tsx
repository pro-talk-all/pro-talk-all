import type { ReactNode } from 'react';
import { CircularScore } from '@/shared/ui/circular-score';
import type { AbilityScores } from '@/features/learningRecord';
import { ABILITY_INFO_LIST } from './learningDashboardModel';

export function StatCardSmall({ title, value }: { title: string; value: ReactNode }) {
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
      <CircularScore
        score={score}
        displayValue={Math.round(score)}
        size={64}
        strokeWidth={4.5}
        radius={28.3}
        textClassName="text-lg font-bold text-text-light"
      />
      <div className="flex-grow pt-1">
        <h3 className="text-lg font-bold text-primary mb-1">{title}</h3>
        <p className="text-xs text-gray-500 leading-relaxed font-medium">{description}</p>
      </div>
    </div>
  );
}

export function AbilityScoreList({ scores }: { scores: AbilityScores }) {
  return (
    <div className="space-y-4">
      {ABILITY_INFO_LIST.map((ability) => (
        <AbilityItem
          key={ability.key}
          score={scores[ability.key]}
          title={ability.title}
          description={ability.description}
        />
      ))}
    </div>
  );
}
